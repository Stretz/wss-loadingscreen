-- Only close the loading screen when the player has spawned.
local spawned = false

AddEventHandler("playerSpawned", function()
	if not spawned then
		ShutdownLoadingScreenNui()
		spawned = true
	end
end)
