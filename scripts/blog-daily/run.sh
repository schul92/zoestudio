#!/bin/zsh
# Twice-daily zoelumos.com blog: Claude writes one bilingual post per run in a separate clone, the runner type-checks it, renders the 3D
# cover (text card if that fails), commits to main, waits for the live page, then pings IndexNow. launchd: com.zoelumos.zoelumos-daily-blog.
# Log: ~/Library/Logs/zoelumos-daily-blog.log. Nothing is pushed when any check fails.
set -u
export PATH=$HOME/.local/bin:/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin
W=$HOME/workspace/zoelumos-blogbot; LOG=$HOME/Library/Logs/zoelumos-daily-blog.log; LOCK=$HOME/.cache/zoelumos-daily-blog.lock
TC=$HOME/.cache/zl-blog-tsc; SITE=https://www.zoelumos.com
log() { print -r -- "$(TZ=America/New_York date '+%Y-%m-%d %H:%M') $*" >> $LOG; }
mkdir -p $HOME/.cache
if ! mkdir $LOCK 2>/dev/null; then [[ -n $(find $LOCK -maxdepth 0 -mmin +120 2>/dev/null) ]] && rmdir $LOCK && mkdir $LOCK || exit 0; fi
trap 'rmdir $LOCK 2>/dev/null' EXIT
TODAY=$(TZ=America/New_York date +%F)
MAX=2; N=0 # posts per New York day; the file holds "<date> <count>"
read -r LASTDAY LASTN < $HOME/.cache/zoelumos-daily-blog.last 2>/dev/null && [[ $LASTDAY == $TODAY ]] && N=${LASTN:-1}
(( N >= MAX )) && exit 0

[[ -d $W/.git ]] || git clone -q https://github.com/schul92/zoestudio.git $W || { log "clone failed"; exit 1; }
cd $W && git fetch -q origin main && git checkout -q main && git reset -q --hard origin/main || { log "git sync failed"; exit 1; }
log "start"
OUT=$(claude -p "$(cat scripts/blog-daily/prompt.md)" --permission-mode acceptEdits \
  --allowedTools "Read" "Edit" "Write" "Glob" "Grep" "WebSearch" "WebFetch" "Bash(TZ=America/New_York date*)" \
  --output-format text 2>>$LOG | tail -5)
LINE=$(print -r -- $OUT | grep '^PUBLISHED ' | tail -1)
SLUG=$(print -r -- $LINE | sed -E 's/^PUBLISHED ([a-z0-9-]+).*/\1/')
[[ -z $SLUG || $SLUG == PUBLISHED* ]] && { log "no post written: ${OUT:0:300}"; git reset -q --hard; exit 1; }
TITLE=${LINE#*| }
# checks: the slug is new and present everywhere, every file changed is expected, the data files type-check
CHANGED=$(git status --porcelain | awk '{print $2}' | sort | tr '\n' ' ')
EXPECT="public/llms-full.txt public/llms.txt scripts/blog-daily/topics.md scripts/blog/covers/covers.json src/data/blogClusters.ts src/data/blogContent.ts "
[[ $CHANGED == $EXPECT ]] || { log "unexpected files changed: $CHANGED"; git reset -q --hard; git clean -qfd; exit 1; }
[[ $(grep -c "slug: \"$SLUG\"\|slug: '$SLUG'" src/data/blogContent.ts) == 1 ]] || { log "slug $SLUG missing or duplicated"; git reset -q --hard; exit 1; }
mkdir -p $TC && cp src/data/blogContent.ts src/data/blogClusters.ts $TC/ && (cd $TC && npx -y -p typescript@5.6.3 tsc --noEmit --target es2020 --skipLibCheck --strict blogContent.ts blogClusters.ts > tsc.out 2>&1) \
  || { log "type check failed: $(head -c 400 $TC/tsc.out)"; git reset -q --hard; exit 1; }
# 3D cover from scripts/blog/covers/covers.json; the page falls back to a .png text card when there is no .jpg
python3 -c 'import json,sys; m,s,a=json.load(open("scripts/blog/covers/covers.json"))[sys.argv[1]]' $SLUG 2>>$LOG \
  && blender -b -P scripts/blog/covers/cover.py -- $PWD/public/blog $SLUG > $TC/cover.out 2>&1
if ! file public/blog/$SLUG.jpg 2>/dev/null | grep -q JPEG; then
log "3D cover failed, using a text card: $(grep -a -m1 Error $TC/cover.out 2>/dev/null)"
git checkout -q -- scripts/blog/covers/covers.json; rm -f public/blog/$SLUG.jpg
curl -s -o public/blog/$SLUG.png "$SITE/api/og?title=$(python3 -c 'import sys,urllib.parse;print(urllib.parse.quote(sys.argv[1][:60]))' "$TITLE")&subtitle=Zoe+Lumos+%C2%B7+Korean+Web+%26+SEO"
file public/blog/$SLUG.png | grep -q PNG || { log "title card failed"; git reset -q --hard; exit 1; }
fi
git add -A && git -c commit.gpgsign=false commit -q -m "blog(daily): $TITLE

Written and checked by the daily blog runner (scripts/blog-daily).

Co-Authored-By: Claude <noreply@anthropic.com>" && { git push -q origin main || { git pull -q --rebase origin main && git push -q origin main; }; } || { log "push failed"; exit 1; }
print -r -- "$TODAY $((N + 1))" > $HOME/.cache/zoelumos-daily-blog.last
log "pushed $SLUG ($TITLE)"
for i in {1..40}; do c=$(curl -s -o /dev/null -w '%{http_code}' $SITE/ko/blog/$SLUG); [[ $c == 200 ]] && break; sleep 20; done
log "live /ko/blog/$SLUG -> $c"
KEY=$(ls public | grep -E '^[a-f0-9]{32}\.txt$' | head -1 | sed 's/.txt//')
r=$(curl -s -o /dev/null -w '%{http_code}' -X POST https://api.indexnow.org/indexnow -H 'content-type: application/json' \
  -d "{\"host\":\"www.zoelumos.com\",\"key\":\"$KEY\",\"urlList\":[\"$SITE/blog/$SLUG\",\"$SITE/ko/blog/$SLUG\",\"$SITE/blog\",\"$SITE/llms.txt\"]}")
log "indexnow $r · done"
