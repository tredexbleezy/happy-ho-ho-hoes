
// ========================================
// HAPPY HO HO HOES
// WEBSITE CONFIGURATION
// ========================================

const CONFIG = {

  // ======================================
  // SUPABASE CONNECTION
  // ======================================

  supabaseUrl: 'https://rlvttvgolmxjmrofcdek.supabase.co',

  supabaseKey: 'sb_publishable_qZ2hkzJcEE8Z3vwGBJS2DA_RFQQlMA2',

  // ======================================
  // GIFT EXCHANGE SETTINGS
  // ======================================

  participantCount: 6,
  giftLimit: 50,
  currency: 'USD',

  // ======================================
  // WEBSITE TEXT
  // ======================================

  title: 'Happy Ho Ho Hoes',

  subtitle: 'A little from everyone, a gift for everyone!',

  headerIcons: '🎀 🎄 🐰',

  // ======================================
  // CUSTOM GRAPHICS
  // Leave blank to use default graphics.
  // ======================================

  graphics: {

    // Main header illustration or logo
    header: '',

    // Repeating website background
    background: 'assets/sanriobackgroundpattern.jpg',

    // Background image size
    backgroundSize: '899px',

    // Background inside the header banner
    bannerBackground: 'assets/snoopysnow.gif',

    // Default image for gifts without photos
    giftPlaceholder: '',

    // Character that moves along progress bar
    progressCharacter: 'assets/ghostface.png',

    // Icon inside the Throne contribution button
    contributeIcon: '',

    // Icon inside the completed button
    completedIcon: '',

    // Icon inside the incomplete button
    pendingIcon: '',

    // Illustration at the bottom of the website
    footer: '',

    // Floating decorative graphics
    floating: []

  },

  // ======================================
  // CUSTOM COLOR PALETTE
  // Leave blank to use style.css defaults.
  // ======================================

  colors: {
    pink: '',
    lightPink: '',
    darkPink: '',
    mint: '',
    darkMint: '',
    cream: '',
    text: '',
    muted: '',
    border: ''
  },

// ========================================
// WAITING UNTIL CHRISTMAS
// CABIN CUSTOMIZATION
// ========================================

cabin: {

  enabled: true,

  // Allow cabin access before group completion.
  // Set to false after testing.
  previewMode: true,

  showLockedEntrance: true,

  // Show clickable areas for positioning.
  debugHotspots: false,

  // ========================================
  // GRAPHICS AND ASSETS
  // ========================================

  entranceGraphic: 'assets/waitingcabin.png',

  interiorGraphic: 'assets/christmascabin.png',

  sleighGraphic: 'assets/santasleigh.png',

  fireplaceAudio: 'assets/fireplace.mp3',

  // Entrance button position
  entranceX: 48,
  entranceY: 73,

  // Santa lap duration in seconds
  sleighSpeed: 35,

  snowfall: true,

  // ========================================
  // ROOF MESSAGES
  // ========================================

  title: 'All the Hoes are Happy!',

  message: "Thank you for making each other's Christmas a little more magical. Our work here is done. Santa will take it from here.",

  statusText: 'Gifts awaiting delivery',

  // ========================================
  // HO HO HO RECORD CLUB
  // ========================================

  autoplay: true,

  volume: 0.35,

  loopPlaylist: true,

  playlist: [

    {
      title: 'Cozy Christmas Jazz',
      file: ''
    },

    {
      title: 'Friend Group Anthem',
      file: ''
    },

    {
      title: 'Christmas Lo-fi',
      file: ''
    }

  ],

  // ========================================
  // SECRET PIRATE TOKEN
  // ========================================

  pirateReward: {

    enabled: true,

    notificationVideo: 'assets/pirate-notification.webm',

    tokenGraphic: 'assets/piratetoken.png',

    // Video size and position
    videoWidth: 80,
    videoX: 50,
    videoY: 45,

    // Original video audio volume
    videoVolume: 0.8,

    // Remove remaining green background
    chromaKey: true,
    greenThreshold: 35,

    // Replace Christmas tree star
    replaceTreeStar: true,

    rememberDiscovery: true,

    // Token position and size
    topperX: 54.5,
    topperY: 5,
    topperSize: 6

  },

  // ========================================
  // MARIA'S TAROT FORTUNES
  // ========================================

  fortunes: [

    'The cards foresee a financially irresponsible January.',

    'A mysterious package approaches.',

    'Someone will purchase another blind box.',

    'The Nugget of Swords warns against stealing fries.',

    'Your next great fortune is free shipping.',

    'The cards say you need to log off.'

  ],

  // ========================================
  // LIVY'S BLIND BOX COLLECTION
  // ========================================

  collectibles: [

    'A tiny strawberry bunny!',

    'A sleepy little ghost!',

    'A miniature Christmas tree!',

    'A rare golden pudding!',

    'A duplicate. Emotional damage.',

    'SECRET EDITION UNLOCKED!'

  ],

  // ========================================
  // OPTIONAL CUSTOM DIALOGUE
  // ========================================

  dialogue: {

    // Leave empty to use our built-in
    // inside jokes and conversations.

  },

  // ========================================
  // OPTIONAL HOTSPOT POSITION OVERRIDES
  // ========================================

  hotspots: {

    // Leave empty for the default positions.

  }

},

// ======================================
// GRAND FINALE CELEBRATION
// ======================================

finalCelebration: {

  enabled: true,

  // Custom PNG or GIF
  graphic: 'assets/Gen.png',

  // Default graphic
  fallbackGraphic: '🎅🎀🎁',

  // Christmas music
  music: 'assets/wannarock.mp3',

  volume: 0.4,

  loopMusic: false,

  // Snowfall settings
  snowflakeCount: 150,

  snowflakeSymbols: ['❄', '❅', '❆'],

  snowflakeColors: [
    '#ffffff',
    '#e0f2ff',
    '#fce0eb',
    '#d5eee2'
  ],

  // Celebration messages

  heading: '✦ ACHIEVEMENT UNLOCKED ✦',

  title: "You're officially a Happy Ho!",

  message: "Appreciate you for making this a folly jolly Christmas for your fellow jellos!",

  buttonText: 'Merry Christmas! ♡'

},

  // ======================================
  // DEFAULT SYMBOLS
  // ======================================

  symbols: {
    gift: '🎁',
    contribute: '🎀',
    completed: '✓',
    pending: '♡'
  }

};
