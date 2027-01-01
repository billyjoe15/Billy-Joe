#!/bin/sh
# Runs the game script against a fake Roblox and checks the rules. Needs `luau` on PATH.
cd "$(dirname "$0")" && tmp=$(mktemp -d) && trap 'rm -rf "$tmp"' EXIT
cat test_mock.luau PaperObby.server.luau test_checks.luau > "$tmp/run.luau" && luau "$tmp/run.luau"
