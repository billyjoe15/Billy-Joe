
-- Checks, run after the game script in the same file.
assert(baseplate.gone, "baseplate left in place")
assert(#checkpoints == #STAGES + 1)
RunService.Heartbeat:Fire()

-- Every gap must be clearable with the default jump (gravity 196.2), with 0.5 stud to spare.
local G = 196.2
local function reach(rise)
	local v = math.sqrt(2 * G * JUMP_HEIGHT)
	return WALK_SPEED * (v + math.sqrt(v * v - 2 * G * rise)) / G
end
local walkable = {}
for _, p in parts do
	if p.Color ~= RED then
		table.insert(walkable, p)
	end
end
table.sort(walkable, function(a, b) return a.Position.Z < b.Position.Z end)
for i = 2, #walkable do
	local a, b = walkable[i - 1], walkable[i]
	local dz = (b.Position.Z - b.Size.Z / 2) - (a.Position.Z + a.Size.Z / 2)
	local dx = math.max(0, math.abs(b.Position.X - a.Position.X) - (a.Size.X + b.Size.X) / 2)
	local gap = math.sqrt(dx * dx + dz * dz)
	assert(dz > 0, "platforms overlap")
	assert(gap + 0.5 <= reach(b.Position.Y - a.Position.Y), `gap {i} is too wide: {gap}`)
end

local stage, win = stages[fakePlayer], wins[fakePlayer]
assert(stage.Value == 1 and fakePlayer.loads == 1 and fakePlayer.RespawnLocation == checkpoints[1])
checkpoints[3].Touched:Fire(hit)
assert(stage.Value == 1, "skipped a checkpoint")
humanoid.Health = 0
checkpoints[2].Touched:Fire(hit)
assert(stage.Value == 1, "dead player scored")
humanoid.Health = 100
checkpoints[2].Touched:Fire(hit)
assert(stage.Value == 2 and fakePlayer.RespawnLocation == checkpoints[2])

spinners[1].part.Touched:Fire(hit)
assert(humanoid.Health == 0, "kill part did not kill")
humanoid.Health = 100

local v = makePart("Part", Vector3.new(6, 1, 6), Vector3.new(0, 0, 0), GOLD)
addVanishing(v)
v.Touched:Fire(hit)
advance(0.6)
assert(not v.CanCollide, "did not vanish")
advance(2)
assert(v.CanCollide and v.Transparency == 0, "did not come back")

for i = 3, #checkpoints do
	checkpoints[i].Touched:Fire(hit)
	checkpoints[i].Touched:Fire(hit)
end
assert(win.Value == 1 and stage.Value == 1 and fakePlayer.RespawnLocation == checkpoints[1], "win did not reset")
services.Players.PlayerRemoving:Fire(fakePlayer)
assert(not stages[fakePlayer])
print(`ok: {#checkpoints} checkpoints, {#walkable} platforms, course length {z}`)
