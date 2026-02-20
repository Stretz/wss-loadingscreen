fx_version 'cerulean'
game 'gta5'

name 'wss-loadingscreen'
description 'WSS DEVELOPMENTS Loading Screen'
author 'WSS DEVELOPMENTS'
version '1.0.0'

-- Load config first, then server script that sends it to the loading screen
server_scripts {
  'config.lua',
  'server.lua',
}

client_scripts {
  'client.lua',
}

-- Point to your built files. Run: cd ui && npm run build
loadscreen 'ui/dist/index.html'
loadscreen_cursor 'yes'
-- Manual shutdown: loading screen only closes when client.lua calls ShutdownLoadingScreenNui() (on playerSpawned)
loadscreen_manual_shutdown 'yes'

files {
  'config.lua',
  'ui/dist/index.html',
  'ui/dist/assets/**/*',
  'ui/dist/images/**/*',
  'ui/dist/videos/**/*',
  'ui/dist/music/**/*',
}
