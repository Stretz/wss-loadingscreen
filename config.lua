Config = {}

-- Enable/disable sections (set to false to hide)
Config.BrandingEnabled   = false
Config.VideoEnabled      = true
Config.MusicEnabled      = true
Config.TipEnabled        = true
Config.RulesEnabled      = true
Config.ChangelogsEnabled = true
Config.KeybindsEnabled   = true
Config.StaffEnabled      = true
Config.SocialEnabled     = true

-- Social links (when SocialEnabled). Leave empty to hide that icon.
Config.social            = {
  instagram = '',   -- e.g. 'https://instagram.com/yourserver'
  tiktok    = '',   -- e.g. 'https://tiktok.com/@yourserver'
  x         = '',   -- e.g. 'https://x.com/yourserver' (Twitter/X)
  tebex     = '',   -- e.g. 'https://yourserver.tebex.io'
  discord   = '',   -- e.g. 'https://discord.gg/yourserver'
  youtube   = '',   -- e.g. 'https://youtube.com/@yourserver'
}

-- Theme colours (CSS variables). Edit to change the loading screen look.
-- Use hex (#rrggbb) or rgba(r,g,b,a). gradientAccent is a full CSS linear-gradient() value.
Config.colors         = {
  bgDark        = '#0f0a14',
  bgPanel       = 'rgba(26, 14, 42, 0.94)',
  bgCard        = 'rgba(45, 25, 70, 0.95)',
  border        = 'rgba(167, 139, 250, 0.4)',
  accent        = '#a78bfa',
  accentDim     = 'rgba(167, 139, 250, 0.65)',
  accentHover   = 'rgba(167, 139, 250, 0.15)',
  text          = '#ede9fe',
  textMuted     = '#a5a0b8',
  success       = '#4ade80',
  error         = '#f87171',
  gradientAccent = 'linear-gradient(135deg, #ede9fe 0%, #59dbff 30%, #9359ff 60%, #59dbff 100%)',
}

-- Branding (when BrandingEnabled)
Config.serverName     = 'WSS-DEVELOPMENTS'
Config.tagline        = 'LOADING'
Config.communityName  = 'WSS DEVELOPMENTS'
Config.slogan         = 'Forge Your Legacy in Los Santos'

-- Video: leave empty for no video, or set path/URL (use ./ for paths relative to loading screen)
-- Local: './videos/background.mp4'  |  YouTube: 'https://www.youtube.com/watch?v=VIDEO_ID'
Config.videoSource    = './videos/video.webm'
Config.videoType     = 'local'   -- 'auto' | 'local' | 'youtube'
Config.videoMuted    = true

-- Music (use ./ for paths relative to loading screen)
Config.musicTracks   = {
  { name = 'wonder', src = './music/wonder.mp3' },
  { name = 'Track 2', src = '' },
}
Config.musicVolume   = 0.6

-- Tip shown under the loading panel
Config.tip           = 'Type `help` to discover available commands and start your adventure!'

-- Links: use '#' to show in-app panel, or a full URL to open in new tab
Config.links         = {
  rules     = '#',
  changelogs = '#',
  keybinds  = '#',
}

-- In-app server rules (when links.rules is '#')
Config.rules         = {
  'Be respectful to all players and staff.',
  'No cheating, exploiting, or use of unauthorized mods.',
  'Follow roleplay guidelines and stay in character when appropriate.',
  'Do not advertise other servers or spam in chat.',
  'Listen to staff and follow their instructions.',
}

-- In-app changelogs (when links.changelogs is '#'). Newest first.
Config.changelogs    = {
  {
    version = '1.0.0',
    date    = '2025',
    items   = { 'Initial release.', 'Loading screen with video and music.' },
  },
}

-- Staff section (when StaffEnabled). Slider with photo per person.
-- Each entry: { name = 'Display Name', role = 'Role', photo = './images/staff/name.png' }
-- photo is optional; leave empty or omit for a placeholder. Put images in ui/public/images/staff/ then build.
Config.staff         = {
  { name = 'Admin', role = 'Owner', photo = './images/staff/admin.png' },
  { name = 'Moderator', role = 'Staff', photo = './images/staff/moderator.png' },
}

-- In-app keybinds (when links.keybinds is '#')
Config.keybinds      = {
  { action = 'Open Inventory',    key = 'F1', description = 'Opens the inventory to manage your items and equipment.' },
  { action = 'Access Phone',     key = 'F2', description = 'Open your in-game phone.' },
  { action = 'Toggle Radial Menu', key = 'F3', description = 'Open the quick action radial menu.' },
  { action = 'Interact',         key = 'E',  description = 'Interact with the environment and NPCs.' },
  { action = 'Open Main Menu',   key = 'M',  description = 'Open the main pause menu.' },
}

-- Keyboard keys for the keybinds panel. Each key: enabled = in use (bound), info = e.g. 'Keybind for Open Inventory'.
-- Keys not listed default to enabled = false, info = ''.
Config.keys = {
  ['Escape']   = { enabled = false, info = '' },
  ['F1']       = { enabled = true,  info = 'Keybind for Open Inventory' },
  ['F2']       = { enabled = true,  info = 'Keybind for Access Phone' },
  ['F3']       = { enabled = true,  info = 'Keybind for Toggle Radial Menu' },
  ['F4']       = { enabled = false, info = '' },
  ['F5']       = { enabled = false, info = '' },
  ['F6']       = { enabled = false, info = '' },
  ['F7']       = { enabled = false, info = '' },
  ['F8']       = { enabled = false, info = '' },
  ['F9']       = { enabled = false, info = '' },
  ['F10']      = { enabled = false, info = '' },
  ['F11']      = { enabled = false, info = '' },
  ['F12']      = { enabled = false, info = '' },
  ['`']        = { enabled = false, info = '' },
  ['1']         = { enabled = false, info = '' },
  ['2']         = { enabled = false, info = '' },
  ['3']         = { enabled = false, info = '' },
  ['4']         = { enabled = false, info = '' },
  ['5']         = { enabled = false, info = '' },
  ['6']         = { enabled = false, info = '' },
  ['7']         = { enabled = false, info = '' },
  ['8']         = { enabled = false, info = '' },
  ['9']         = { enabled = false, info = '' },
  ['0']         = { enabled = true,  info = 'Keybind for Example' },
  ['-']         = { enabled = false, info = '' },
  ['=']         = { enabled = false, info = '' },
  ['Backspace'] = { enabled = false, info = '' },
  ['Tab']       = { enabled = false, info = '' },
  ['Q']         = { enabled = false, info = '' },
  ['W']         = { enabled = false, info = '' },
  ['E']         = { enabled = true,  info = 'Keybind for Interact' },
  ['R']         = { enabled = false, info = '' },
  ['T']         = { enabled = false, info = '' },
  ['Y']         = { enabled = false, info = '' },
  ['U']         = { enabled = false, info = '' },
  ['I']         = { enabled = false, info = '' },
  ['O']         = { enabled = false, info = '' },
  ['P']         = { enabled = false, info = '' },
  ['[']         = { enabled = false, info = '' },
  [']']         = { enabled = false, info = '' },
  ['\\']        = { enabled = false, info = '' },
  ['CapsLock']  = { enabled = false, info = '' },
  ['A']         = { enabled = false, info = '' },
  ['S']         = { enabled = false, info = '' },
  ['D']         = { enabled = false, info = '' },
  ['F']         = { enabled = false, info = '' },
  ['G']         = { enabled = true,  info = '' },
  ['H']         = { enabled = false, info = '' },
  ['J']         = { enabled = true,  info = '' },
  ['K']         = { enabled = false, info = '' },
  ['L']         = { enabled = true,  info = '' },
  [';']         = { enabled = false, info = '' },
  ["'"]         = { enabled = false, info = '' },
  ['Enter']     = { enabled = false, info = '' },
  ['ShiftLeft'] = { enabled = false, info = '' },
  ['Z']         = { enabled = true,  info = '' },
  ['X']         = { enabled = true,  info = '' },
  ['C']         = { enabled = false, info = '' },
  ['V']         = { enabled = false, info = '' },
  ['B']         = { enabled = true,  info = '' },
  ['N']         = { enabled = false, info = '' },
  ['M']         = { enabled = true,  info = 'Keybind for Open Main Menu' },
  [',']         = { enabled = false, info = '' },
  ['.']         = { enabled = false, info = '' },
  ['/']         = { enabled = false, info = '' },
  ['Up']        = { enabled = false, info = '' },
  ['ShiftRight'] = { enabled = false, info = '' },
  ['CtrlLeft']  = { enabled = false, info = '' },
  ['Win']       = { enabled = false, info = '' },
  ['AltLeft']   = { enabled = true,  info = '' },
  ['Space']     = { enabled = false, info = '' },
  ['AltRight']  = { enabled = false, info = '' },
  ['CtrlRight'] = { enabled = false, info = '' },
  ['Insert']      = { enabled = false, info = '' },
  ['Home']        = { enabled = false, info = '' },
  ['PageUp']      = { enabled = false, info = '' },
  ['Delete']      = { enabled = false, info = '' },
  ['End']         = { enabled = false, info = '' },
  ['PageDown']    = { enabled = false, info = '' },
  ['Left']        = { enabled = true,  info = '' },
  ['Down']        = { enabled = true,  info = '' },
  ['Right']       = { enabled = true,  info = '' },
  ['NumLock']       = { enabled = false, info = '' },
  ['NumpadDivide']  = { enabled = false, info = '' },
  ['NumpadMultiply'] = { enabled = false, info = '' },
  ['NumpadSubtract'] = { enabled = false, info = '' },
  ['Numpad7']       = { enabled = false, info = '' },
  ['Numpad8']       = { enabled = false, info = '' },
  ['Numpad9']       = { enabled = false, info = '' },
  ['NumpadAdd']     = { enabled = false, info = '' },
  ['Numpad4']       = { enabled = false, info = '' },
  ['Numpad5']       = { enabled = false, info = '' },
  ['Numpad6']       = { enabled = false, info = '' },
  ['Numpad1']       = { enabled = false, info = '' },
  ['Numpad2']       = { enabled = false, info = '' },
  ['Numpad3']       = { enabled = false, info = '' },
  ['NumpadEnter']   = { enabled = false, info = '' },
  ['Numpad0']       = { enabled = false, info = '' },
  ['NumpadDecimal'] = { enabled = false, info = '' },
}
