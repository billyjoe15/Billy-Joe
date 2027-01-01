-- Paper Obby: paste into a Script in ServerScriptService. Builds the whole course on start.
local Players = game:GetService("Players")
local RunService = game:GetService("RunService")
local StarterPlayer = game:GetService("StarterPlayer")

-- Edit this list to change the course: jumps, lava, vanish, spinner.
local STAGES = { "jumps", "lava", "vanish", "spinner", "jumps", "lava", "vanish", "spinner", "jumps" }

local WALK_SPEED = 16
local JUMP_HEIGHT = 7.2
local RISE = 2
local ZIGZAG = 4
local PAPER = {
	Color3.fromRGB(255, 205, 178),
	Color3.fromRGB(181, 226, 200),
	Color3.fromRGB(178, 212, 255),
	Color3.fromRGB(255, 236, 170),
}
local RED = Color3.fromRGB(226, 72, 61)
local GOLD = Color3.fromRGB(255, 200, 40)

StarterPlayer.CharacterUseJumpPower = false
StarterPlayer.CharacterJumpHeight = JUMP_HEIGHT
StarterPlayer.CharacterWalkSpeed = WALK_SPEED

-- The Baseplate template's floor and spawn would let players skip the course.
for _, name in { "Baseplate", "SpawnLocation" } do
	local old = workspace:FindFirstChild(name)
	if old then
		old:Destroy()
	end
end

local course = Instance.new("Folder")
course.Name = "PaperObby"
course.Parent = workspace

local function makePart(class: string, size: Vector3, position: Vector3, color: Color3): any
	local part = Instance.new(class) :: any
	part.Anchored = true
	part.Size = size
	part.Position = position
	part.Color = color
	part.Material = Enum.Material.Cardboard
	part.TopSurface = Enum.SurfaceType.Smooth
	part.Parent = course
	return part
end

-- Calls back only for living players, so a dead body cannot win or trigger anything.
local function onPlayerTouch(part: BasePart, callback: (Player, Humanoid) -> ())
	part.Touched:Connect(function(hit)
		local character = hit:FindFirstAncestorOfClass("Model")
		local player = character and Players:GetPlayerFromCharacter(character)
		local humanoid = character and character:FindFirstChildOfClass("Humanoid")
		if player and humanoid and humanoid.Health > 0 then
			callback(player, humanoid)
		end
	end)
end

local function makeKillPart(size: Vector3, position: Vector3): BasePart
	local part = makePart("Part", size, position, RED)
	onPlayerTouch(part, function(_, humanoid)
		humanoid.Health = 0
	end)
	return part
end

local checkpoints = {}
local spinners = {}
local y, z = 20, 0 -- top of the course so far: platform height, and its far edge

local function addPlatform(gap: number, rise: number, x: number, width: number, length: number, color: Color3): BasePart
	y += rise
	local part = makePart("Part", Vector3.new(width, 1, length), Vector3.new(x, y, z + gap + length / 2), color)
	z += gap + length
	return part
end

local function addCheckpoint(gap: number, color: Color3)
	local pad = makePart("SpawnLocation", Vector3.new(12, 1, 12), Vector3.new(0, y, z + gap + 6), color)
	pad.Duration = 0
	z += gap + 12
	table.insert(checkpoints, pad)
end

local function addVanishing(part: BasePart)
	local busy = false
	onPlayerTouch(part, function()
		if busy then
			return
		end
		busy = true
		part.Transparency = 0.5
		task.wait(0.6)
		part.Transparency = 1
		part.CanCollide = false
		task.wait(2)
		part.Transparency = 0
		part.CanCollide = true
		busy = false
	end)
end

local builders = {
	jumps = function(gap: number, color: Color3)
		for i = 1, 5 do
			addPlatform(gap, RISE, if i % 2 == 0 then ZIGZAG else -ZIGZAG, 6, 6, color)
		end
	end,
	lava = function(gap: number, color: Color3)
		local floor = addPlatform(gap, 0, 0, 10, 48, color)
		for i = -1, 1 do
			makeKillPart(Vector3.new(10, 0.4, 4), floor.Position + Vector3.new(0, 0.7, i * 14))
		end
	end,
	vanish = function(gap: number, color: Color3)
		for _ = 1, 5 do
			addVanishing(addPlatform(gap, 0, 0, 6, 6, color))
		end
	end,
	spinner = function(gap: number, color: Color3)
		for i = 1, 2 do
			local floor = addPlatform(gap, 0, 0, 20, 20, color)
			local bar = makeKillPart(Vector3.new(20, 1, 1), floor.Position + Vector3.new(0, 1.5, 0))
			table.insert(spinners, { part = bar, origin = bar.CFrame, speed = if i == 1 then 1.5 else -1.5 })
		end
	end,
}

addCheckpoint(0, PAPER[1])
for i, kind in STAGES do
	local gap = math.min(4 + i / 3, 7) -- 7 is the widest gap the default jump clears comfortably
	builders[kind](gap, PAPER[i % #PAPER + 1])
	addCheckpoint(gap, if i == #STAGES then GOLD else Color3.new(1, 1, 1))
end
makeKillPart(Vector3.new(400, 1, z + 400), Vector3.new(0, 0, z / 2)).Name = "LavaFloor"

RunService.Heartbeat:Connect(function()
	for _, spinner in spinners do
		spinner.part.CFrame = spinner.origin * CFrame.Angles(0, os.clock() * spinner.speed, 0)
	end
end)

local stages: { [Player]: IntValue } = {}
local wins: { [Player]: IntValue } = {}

for index, pad in checkpoints do
	onPlayerTouch(pad, function(player)
		local stage = stages[player]
		if not stage or stage.Value ~= index - 1 then
			return -- must be reached in order
		end
		if index == #checkpoints then
			wins[player].Value += 1
			stage.Value = 1
			player.RespawnLocation = checkpoints[1]
			player:LoadCharacterAsync()
		else
			stage.Value = index
			player.RespawnLocation = pad
		end
	end)
end

-- shortcut: progress lasts one visit, add DataStoreService when the game is published and people return
local function onJoin(player: Player)
	if stages[player] then
		return
	end
	local stats = Instance.new("Folder")
	stats.Name = "leaderstats"
	local stage = Instance.new("IntValue")
	stage.Name = "Stage"
	stage.Value = 1
	stage.Parent = stats
	local win = Instance.new("IntValue")
	win.Name = "Wins"
	win.Parent = stats
	stats.Parent = player
	stages[player], wins[player] = stage, win

	-- Roblox may already have spawned them on a random checkpoint, so respawn at the start.
	player.RespawnLocation = checkpoints[1]
	player:LoadCharacterAsync()
end

Players.PlayerAdded:Connect(onJoin)
Players.PlayerRemoving:Connect(function(player)
	stages[player], wins[player] = nil, nil
end)
for _, player in Players:GetPlayers() do
	task.spawn(onJoin, player)
end
