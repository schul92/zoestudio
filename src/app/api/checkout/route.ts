import type Stripe from 'stripe'
import { stripe, fmtUSD, cardFeeOf, isPayMethod, cardFeeProduct } from '@/lib/billing/stripe'
import { resolvePaySegment } from '@/lib/billing/resolve'
import { spentPriceIds } from '@/lib/billing/spent'
import { SITE_URL } from '@/lib/siteUrl'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

/**
 * POST /api/checkout   [PUBLIC — but only usable with a valid /pay link]
 *
 * Creates an EMBEDDED Checkout session from a short pay code (or a legacy signed
 * token). The customer and price come ONLY from the resolved link — never from
 * the request body — so a client cannot alter the amount or bill someone else.
 *
 * The Price decides the mode: a Price with `recurring` opens a subscription,
 * one without opens a single payment. One link shape, both products.
 */

type Body = { token?: unknown; method?: unknown }

/**
 * ACH is far cheaper than cards — 0.8% capped at $5 versus 2.9% + 30c, which on
 * a $500/mo retainer is $78/yr instead of $208/yr.
 *
 * This array does NOT control the display order. Stripe: "If multiple payment
 * methods are passed, Checkout will dynamically reorder them to prioritize the
 * most relevant payment methods based on the customer's location and other
 * characteristics." There is no ordering knob for embedded Checkout, so the
 * /pay page nudges toward the bank option in copy above the form instead.
 *
 * (Link is disabled account-side — it is card-backed and was burying the bank
 * option behind a full-width wallet button.)
 */
const PAYMENT_METHOD_TYPES = ['us_bank_account', 'card'] as const

const PAYMENT_METHOD_OPTIONS = {
  us_bank_account: {
    // Financial Connections: the client picks their bank and is verified in
    // seconds, instead of waiting 1-2 days for micro-deposits.
    verification_method: 'instant',
  },
} as const

/** Korean clients (Price metadata zl_region=kr) have no US bank account, so they get cards only, in Korean. */
const KR_PAYMENT_METHOD_TYPES = ['card'] as const

export async function POST(req: Request) {
  let body: Body
  try {
    body = (await req.json()) as Body
  } catch {
    return Response.json({ error: 'invalid_or_expired' }, { status: 400 })
  }

  const token = typeof body.token === 'string' ? body.token : ''
  const payload = await resolvePaySegment(token)
  if (!payload) return Response.json({ error: 'invalid_or_expired' }, { status: 400 })

  const s = stripe()
  const [price, spent] = await Promise.all([
    s.prices.retrieve(payload.priceId),
    // A link is single-use. Refuse a second checkout rather than charge twice —
    // this holds even when the webhook that burns the link never fired.
    spentPriceIds(payload.customerId),
  ])

  if (spent.has(payload.priceId)) {
    return Response.json({ error: 'already_paid' }, { status: 409 })
  }

  const kr = price.metadata.zl_region === 'kr'

  // A link with a card fee (zl_card_fee) opens Checkout for one method, chosen on the /pay page: bank at the Price's
  // amount, or card with the fee as a second, labelled line ("Card processing fee") on its own Product, so Checkout,
  // invoices and receipts all show it as the fee. The link's Price stays the first line either way. No method sent
  // means bank.
  const fee = kr ? 0 : cardFeeOf(price.metadata)
  const method = fee ? (isPayMethod(body.method) ? body.method : 'bank') : null
  const feeLine: Stripe.Checkout.SessionCreateParams.LineItem[] =
    method === 'card'
      ? [
          {
            price_data: {
              currency: price.currency,
              product: (await cardFeeProduct()).id,
              unit_amount: fee,
              ...(price.recurring
                ? { recurring: { interval: price.recurring.interval, interval_count: price.recurring.interval_count } }
                : {}),
            },
            quantity: 1,
          },
        ]
      : []
  const unit = (price.unit_amount ?? 0) + (method === 'card' ? fee : 0)
  const methodTypes = kr
    ? KR_PAYMENT_METHOD_TYPES
    : method === 'card'
      ? (['card'] as const)
      : method === 'bank'
        ? (['us_bank_account'] as const)
        : PAYMENT_METHOD_TYPES

  const common = {
    // Clover-era API: the embedded UI mode is 'embedded_page'.
    ui_mode: 'embedded_page',
    customer: payload.customerId,
    line_items: [{ price: payload.priceId, quantity: 1 }, ...feeLine],
    payment_method_types: [...methodTypes],
    ...(kr ? { locale: 'ko' as const } : method === 'card' ? {} : { payment_method_options: PAYMENT_METHOD_OPTIONS }),
    // Korean clients see the amount in USD only: Adaptive Pricing would offer a KRW price at Stripe's rate.
    ...(kr ? { adaptive_pricing: { enabled: false } } : {}),
    return_url: `${SITE_URL}/pay/${token}?done={CHECKOUT_SESSION_ID}`,
    // zl_price on the session lets the webhook burn the pay link the moment
    // this checkout completes, and lets spentPriceIds() see one-time payments.
    metadata: { zl_price: payload.priceId },
  } satisfies Partial<Stripe.Checkout.SessionCreateParams>

  // zl_anchor (unix seconds) pins renewals to a fixed date, e.g. a client billed
  // from their go-live day: the first period is charged now as a one-time line,
  // and the subscription trials until the anchor, then bills on it every period.
  // (Checkout rejects proration_behavior 'none' alongside one-time prices, so
  // billing_cycle_anchor can't be used here.)
  //
  // zl_anchor_day=last renews on the last day of every month (17:00 UTC, noon Eastern). The first charge covers the
  // days until then at the daily rate of that month, rounded to the dollar, so starting mid-month costs no one a
  // part-month. Stripe bills a 31st anchor on the last day of shorter months (Feb 28, Apr 30) and returns to the 31st
  // after. Checkout wants trial_end at least 48 hours out, so inside that window the first charge runs to the next
  // month's last day.
  const nowSec = Math.floor(Date.now() / 1000)
  const lastDay = Boolean(price.recurring) && price.metadata.zl_anchor_day === 'last'
  const monthEnd = (ahead: number) => {
    const d = new Date(nowSec * 1000)
    return Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1 + ahead, 0, 17) / 1000
  }
  let anchor = Number(price.metadata.zl_anchor ?? 0)
  if (lastDay) {
    anchor = monthEnd(0)
    if (anchor - nowSec < 49 * 3600) anchor = monthEnd(1)
  }
  // zl_first_at (unix seconds) = sign up now, pay later: Checkout saves the card or bank account, nothing is charged
  // today, and the first full charge runs at that moment, then renews as usual (on the last day with zl_anchor_day).
  // Checkout wants trial_end at least 48 hours out, so a client who pays closer to the date than that (or after it)
  // is charged the full amount at once and renews from the next anchor instead.
  const firstAt = price.recurring ? Number(price.metadata.zl_first_at ?? 0) : 0
  const deferred = firstAt - nowSec >= 49 * 3600
  const late = firstAt > 0 && !deferred
  if (deferred) anchor = firstAt
  const anchored = price.recurring && anchor > nowSec
  const amount = fmtUSD(unit)
  const anchorDate = new Date(anchor * 1000)
  const anchorEn = anchorDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'America/Chicago' })
  const anchorDay = anchorDate.toLocaleDateString('en-US', { day: 'numeric', timeZone: 'America/Chicago' })
  const monthDays = anchorDate.getUTCDate()
  const prorate = lastDay && !late
  const firstUnit = prorate ? Math.max(100, Math.round((unit * (anchor - nowSec)) / (monthDays * 86400) / 100) * 100) : unit
  const first = fmtUSD(firstUnit)
  const firstLabel = prorate ? `First period, until ${anchorEn} (by the day)` : `First month (until ${anchorEn})`
  const anchorKo = anchorDate.toLocaleDateString('ko-KR', { month: 'long', day: 'numeric', timeZone: 'America/Chicago' })
  const every = lastDay ? { ko: '매월 말일', en: 'on the last day of every month' } : { ko: `매월 ${anchorDay}일`, en: 'every month' }
  const anchorMessage = deferred
    ? `오늘은 결제되지 않습니다. ${anchorKo}에 첫 결제 ${amount}, 이후 ${every.ko} ${amount} 자동 결제. · Nothing is charged today. The first ${amount} is charged on ${anchorEn}, then ${amount} ${every.en}.`
    : late
      ? `오늘 첫 달 ${amount} 결제 (${anchorKo}까지), 이후 ${every.ko} ${amount} 자동 결제. · Today: ${amount} for the first month, through ${anchorEn}. Then ${amount} ${every.en}.`
      : prorate
    ? `오늘 ${first} (${anchorKo}까지 날짜만큼), 이후 매월 말일 ${amount} 자동 결제 (첫 자동 결제 ${anchorKo}). · Today: ${first} for the days through ${anchorEn}. Then ${amount} on the last day of every month, starting ${anchorEn}.`
    : `오늘 첫 달 ${amount} 결제, 이후 매월 ${anchorDay}일 ${amount} 자동 결제 (첫 자동 결제 ${anchorEn}). · Today: ${amount} for the first month. Then ${amount} every month starting ${anchorEn}.`

  const session = price.recurring
    ? await s.checkout.sessions.create({
        ...common,
        ...(anchored && deferred
          ? { custom_text: { submit: { message: anchorMessage } } }
          : anchored
          ? {
              line_items: [
                ...common.line_items,
                {
                  price_data: {
                    currency: price.currency,
                    product_data: { name: firstLabel },
                    unit_amount: firstUnit,
                  },
                  quantity: 1,
                },
              ],
              // Stripe labels a trial checkout "Try … / Pay and start trial";
              // spell out what is actually charged so it doesn't read as free.
              custom_text: {
                submit: { message: anchorMessage },
              },
            }
          : {}),
        mode: 'subscription',
        subscription_data: {
          metadata: { zl_price: payload.priceId },
          ...(anchored ? { trial_end: anchor } : {}),
        },
        saved_payment_method_options: { payment_method_save: 'enabled' },
      })
    : await s.checkout.sessions.create({
        ...common,
        mode: 'payment',
        // No card is stored for a one-off: there is nothing to charge again.
        payment_intent_data: { metadata: { zl_price: payload.priceId } },
        // A one-time payment should produce a receipt the client can keep.
        invoice_creation: { enabled: true },
      })

  return Response.json({ clientSecret: session.client_secret })
}
