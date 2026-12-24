# Korean dental website study

Produces `public/research/korean-dental-websites-<year>.{csv,json}` for `/korean-dental-website-study-2026`.

1. Source: HIRA "전국 병의원 및 약국 현황" (clinics with a homepage field). Build a JSON list of clinics and addresses.
2. `audit.py` requests each home page once (needs a Python with OpenSSL: `/opt/homebrew/bin/python3.12 -W ignore`), writes `raw.json`.
3. `stats.py` removes bot-check, parked, non-dental and duplicate pages, writes `clean.json`, prints every figure.
4. `agg.py` writes the public totals.

Run steps 2 to 4 in a scratch folder. `raw.json` and `clean.json` name clinics: never commit or publish them.
