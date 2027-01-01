# Paper Obby

A Roblox obstacle course in one script: 9 stages of jumps, red kill strips, vanishing tiles and spinning bars, with checkpoints and a Stage / Wins leaderboard.

## Play it

1. In Roblox Studio, open a new **Baseplate** place.
2. In the Explorer, hover over **ServerScriptService**, click **+** and choose **Script**.
3. Replace everything in the script with the contents of `PaperObby.server.luau`.
4. Press **Play** (F5). The course appears when the game runs, not while editing.

To share it: **File > Publish to Roblox**, then set who can play.

## Change it

Edit the `STAGES` list at the top of the script. Colors, jump height and speed are just below it.

## Test

`./test.sh` (needs [`luau`](https://github.com/luau-lang/luau/releases) on your PATH) checks the rules and that every gap can be jumped, using a fake Roblox.
