#!/usr/bin/env bash
# Tests and exports the Godot games into public/game-builds/<id>/index.pck (and updates its size in play.html).
#   GODOT=/path/to/godot-4.7.2 bash scripts/games/build.sh [pathway-lab] [med-term-scramble] [golden-hour]
# Works on Linux with no screen and needs no export templates: the engine file (index.wasm) does not change.
set -euo pipefail
cd "$(dirname "$0")/../.."
: "${GODOT:?set GODOT to the Godot 4.7.2 program}"
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
build() {
  local id=$1 out="public/game-builds/$1"
  cp -r "games/$id" "$work/$id"   # a copy, so Godot's import cache stays out of the project
  timeout 60 "$GODOT" --headless --path "$work/$id" --import >"$work/$id.log" 2>&1
  : >"$work/$id.test"
  for t in "$work/$id"/tests/*.tscn; do   # logic, physics...: each prints "... DONE, failures: n" and ends with 1 when something failed
    timeout 100 "$GODOT" --headless --path "$work/$id" "res://tests/$(basename "$t")" >>"$work/$id.test" 2>&1 || { grep -E "FAIL|ERROR|DONE" -A2 "$work/$id.test" | head -40; return 1; }
  done
  if grep -E "SCRIPT ERROR|Parse Error" -A3 "$work/$id.log" "$work/$id.test"; then return 1; fi
  "$GODOT" --headless --path "$work/$id" --export-pack Web "$work/$id.pck" >"$work/$id.export" 2>&1
  cp "$work/$id.pck" "$out/index.pck"
  sed -i -E "s/\"index\.pck\":[0-9]+/\"index.pck\":$(stat -c %s "$out/index.pck")/" "$out/play.html"
  echo "$id: $(grep DONE "$work/$id.test" | paste -sd ' '), $(stat -c %s "$out/index.pck") bytes"
}
for id in "${@:-}"; do [ -n "$id" ] && build "$id"; done
[ $# -gt 0 ] || { build pathway-lab; build med-term-scramble; build golden-hour; }
