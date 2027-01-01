#!/bin/zsh
# Improves one existing blog post per run. Mode "search": the post Google shows most without clicks (Search Console).
# Mode "geo": the oldest post for buyers that still has no sources, so AI assistants have something to cite.
# launchd: com.zoelumos.zoelumos-daily-improve (search) and com.zoelumos.zoelumos-daily-geo (geo). Log: ~/Library/Logs/zoelumos-daily-blog.log.
# Nothing is pushed when any check fails. Search data stays in ~/.cache and never enters the repo.
set -u
export PATH=$HOME/.local/bin:/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin
MODE=${1:-search}
W=$HOME/workspace/zoelumos-blogbot; LOG=$HOME/Library/Logs/zoelumos-daily-blog.log; LOCK=$HOME/.cache/zoelumos-daily-blog.lock
TC=$HOME/.cache/zl-blog-tsc; VZ=$HOME/.cache/zoelumos-vz; DONE=$HOME/.cache/zoelumos-improved.tsv; SITE=https://www.zoelumos.com
log() { print -r -- "$(TZ=America/New_York date '+%Y-%m-%d %H:%M') improve/$MODE: $*" >> $LOG; }
fail() { log "$*"; git reset -q --hard; git clean -qfd; exit 1; }
mkdir -p $HOME/.cache; touch $DONE
if ! mkdir $LOCK 2>/dev/null; then [[ -n $(find $LOCK -maxdepth 0 -mmin +120 2>/dev/null) ]] && rmdir $LOCK && mkdir $LOCK || { log "another run is active"; exit 0; }; fi
trap 'rmdir $LOCK 2>/dev/null' EXIT
cd $W && git fetch -q origin main && git checkout -q main && git reset -q --hard origin/main || { log "git sync failed"; exit 1; }
CAND='[]'
[[ $MODE == search ]] && { CAND=$(cd $VZ && vercel env run -e production -- node $W/scripts/blog-daily/gsc-candidates.mjs 2>/dev/null | grep '^\[' | tail -1); [[ -z $CAND ]] && { log "no search data, using geo mode"; CAND='[]'; }; }
PICK=$(print -r -- "$CAND" | python3 scripts/blog-daily/pick-improve.py $DONE) || fail "no post to improve"
SLUG=$(print -r -- "$PICK" | head -1); log "start $SLUG"
OUT=$(claude -p "$(cat scripts/blog-daily/improve-prompt.md)

Slug: $PICK" --permission-mode acceptEdits \
  --allowedTools "Read" "Edit" "Glob" "Grep" "WebSearch" "WebFetch" "Bash(TZ=America/New_York date*)" \
  --output-format text 2>>$LOG | tail -5)
TODAY=$(TZ=America/New_York date +%F)
if print -r -- $OUT | grep -q "^SKIP $SLUG"; then print -r -- "$SLUG"$'\t'"$TODAY" >> $DONE; fail "$(print -r -- $OUT | grep '^SKIP' | tail -1)"; fi
LINE=$(print -r -- $OUT | grep "^IMPROVED $SLUG" | tail -1); [[ -z $LINE ]] && fail "no result: ${OUT:0:300}"
for f in $(git status --porcelain | awk '{print $2}'); do [[ $f == (src/data/blogContent.ts|public/llms.txt|public/llms-full.txt) ]] || fail "unexpected file changed: $f"; done
CHECK=$(python3 scripts/blog-daily/check-improve.py $SLUG 2>&1) || fail "check failed: $(print -r -- $CHECK | tail -1)"
mkdir -p $TC && cp src/data/blogContent.ts src/data/blogClusters.ts $TC/ && (cd $TC && npx -y -p typescript@5.6.3 tsc --noEmit --target es2020 --skipLibCheck --strict blogContent.ts blogClusters.ts > tsc.out 2>&1) \
  || fail "type check failed: $(head -c 400 $TC/tsc.out)"
git add -A && git -c commit.gpgsign=false commit -q -m "blog(improve): ${LINE#*| }

Checked and committed by the daily improvement runner (scripts/blog-daily/improve.sh).

Co-Authored-By: Claude <noreply@anthropic.com>" && { git push -q origin main || { git pull -q --rebase origin main && git push -q origin main; }; } || { log "push failed"; exit 1; }
print -r -- "$SLUG"$'\t'"$TODAY" >> $DONE
log "pushed $SLUG ($CHECK)"
sleep 150 # the deploy takes about two minutes; IndexNow should see the new text
KEY=$(ls public | grep -E '^[a-f0-9]{32}\.txt$' | head -1 | sed 's/.txt//')
r=$(curl -s -o /dev/null -w '%{http_code}' -X POST https://api.indexnow.org/indexnow -H 'content-type: application/json' \
  -d "{\"host\":\"www.zoelumos.com\",\"key\":\"$KEY\",\"urlList\":[\"$SITE/blog/$SLUG\",\"$SITE/ko/blog/$SLUG\"]}")
log "indexnow $r · live $(curl -s -o /dev/null -w '%{http_code}' $SITE/ko/blog/$SLUG) · done"
