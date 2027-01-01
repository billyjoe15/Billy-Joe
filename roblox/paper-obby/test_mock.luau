-- Just enough fake Roblox to run PaperObby.server.luau outside Studio.
local task
local function signal()
	local s = { handlers = {} }
	function s:Connect(f)
		table.insert(self.handlers, f)
	end
	function s:Fire(...)
		for _, f in self.handlers do
			task.spawn(f, ...)
		end
	end
	return s
end
local V = {}
V.__index = V
V.__add = function(a, b)
	return setmetatable({ X = a.X + b.X, Y = a.Y + b.Y, Z = a.Z + b.Z }, V)
end
local Vector3 = { new = function(x, y, z)
	return setmetatable({ X = x, Y = y, Z = z }, V)
end }
local Color3 = { new = function(...) return { ... } end, fromRGB = function(...) return { ... } end }
local CFrame = { Angles = function() return 0 end }
local Enum = { Material = { Cardboard = 1 }, SurfaceType = { Smooth = 1 } }
local parts = {}
local Instance = { new = function(class)
	local o = { ClassName = class, CanCollide = true, Transparency = 0, Value = 0, Touched = signal(),
		CFrame = setmetatable({}, { __mul = function(a) return a end }) }
	if class == "Part" or class == "SpawnLocation" then
		table.insert(parts, o)
	end
	return o
end }
local now, queue = 0, {}
task = {
	spawn = function(f, ...)
		local co = coroutine.create(f)
		assert(coroutine.resume(co, ...))
	end,
	wait = function(t)
		table.insert(queue, { at = now + t, co = coroutine.running() })
		coroutine.yield()
	end,
}
local function advance(t)
	now += t
	local due = queue
	queue = {}
	for _, q in due do
		if q.at <= now then
			assert(coroutine.resume(q.co))
		else
			table.insert(queue, q)
		end
	end
end
local baseplate = { Destroy = function(self) self.gone = true end }
local workspace = { FindFirstChild = function(_, name) return if name == "Baseplate" then baseplate else nil end }
local fakePlayer = { loads = 0 }
local humanoid = { Health = 100 }
local character = { FindFirstChildOfClass = function() return humanoid end }
local hit = { FindFirstAncestorOfClass = function() return character end }
function fakePlayer:LoadCharacterAsync()
	self.loads += 1
	humanoid.Health = 100
end
local services = {
	Players = { PlayerAdded = signal(), PlayerRemoving = signal(),
		GetPlayers = function() return { fakePlayer } end,
		GetPlayerFromCharacter = function(_, c) return if c == character then fakePlayer else nil end },
	RunService = { Heartbeat = signal() },
	StarterPlayer = {},
}
local game = { GetService = function(_, name) return services[name] end }
