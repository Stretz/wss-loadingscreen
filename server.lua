-- Sends Config to the loading screen so it can display your config.lua settings.
AddEventHandler('playerConnecting', function(_, setKickReason, deferrals)
  deferrals.handover(Config or {})
end)
