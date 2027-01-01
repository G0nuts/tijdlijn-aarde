#!/usr/bin/env sh
set -eu

if command -v python3 >/dev/null 2>&1; then
  python3 -c '
import json
import re
import sys

try:
    payload = json.load(sys.stdin)
except Exception:
    print("{}")
    sys.exit(0)

args = payload.get("toolCall", {}).get("args", {}) or {}
cmd = args.get("CommandLine") or args.get("commandLine") or ""
if not isinstance(cmd, str) or not cmd.strip():
    print("{}")
    sys.exit(0)

# Strip enkel- en dubbel-aangehaalde tekenreeksen zodat bijv. commit-berichten met "git push" geen valse melding geven
cmd_no_quotes = re.sub(r"\x27(?:\\.|[^\x27])*\x27|\"(?:\\.|[^\"])*\"", " ", cmd)

if re.search(r"(^|[;&|\n]\s*)git(?:\s+-[A-Za-z](?:\s+\S+)?|\s+--[^\s;&|\n]+)*\s+push(?:\s|$)", cmd_no_quotes):
    is_main = bool(re.search(r"\bmain\b", cmd_no_quotes))
    if is_main:
        reason = "Live-push beveiliging: pushen naar main werkt direct https://tijdlijn-aarde.vercel.app/ en GitHub Pages bij. Gebruik bij voorkeur een preview-branch + Pull Request (Vercel Preview), of bevestig bewust deze live push."
    else:
        reason = "Review-check: bevestig dat deze branch naar GitHub gepusht mag worden (voor een Vercel Preview / Pull Request)."
    print(json.dumps({"decision": "force_ask", "reason": reason}, ensure_ascii=False))
else:
    print("{}")
'
else
  input_data=$(cat)
  if printf '%s' "$input_data" | grep -Eq 'git[[:space:]]+push'; then
    printf '%s\n' '{"decision":"force_ask","reason":"Review-check: bevestig deze git push naar GitHub."}'
  else
    printf '%s\n' '{}'
  fi
fi
