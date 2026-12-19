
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
  previewMode: false,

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

  message: "Thanks to you guys we can feel the Christmas spirit, even online. Sit back, relax, and enjoy some wine. Santa will hopefully deliver on time!",

  statusText: 'Gifts awaiting delivery',

  // ========================================
  // HO HO HO RECORD CLUB
  // ========================================

  autoplay: false,

  volume: 0.35,

  loopPlaylist: true,

  playlist: [

    {
      title: 'Cozy Christmas Jazz',
      file: 'assets/Anotha One.mp3'
    },
{
      title: 'Wrap it Up',
      file: 'assets/Ready Up.mp3'
    },
    {
      title: 'Christmas Classic',
      file: 'assets/Christmas Classic.mp3'
    },
    {
      title: 'Holiday Plans',
      file: 'assets/Holiday Plans.mp3'
    },
{
      title: 'Tropical Christmas',
      file: 'assets/Tropical Christmas.mp3'
    },
    {
      title: 'Christmas Lo-fi',
      file: 'assets/Not my City.mp3'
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

  // ========================================
  // GEN — HELLO KITTY
  // ========================================

  gen: [

    [
      ['Gen', 'What are you silly billies up to?']
    ],

    [
      ['Gen', "I have absolutely no idea what's happening on my screen."],
      ['Alli', 'I think the game is having a moment.'],
      ['Gen', 'Christmas smishmas.']
    ],

    [
      ['Gen', 'Maple is literally the most innocent creature in this room.'],
      ['Maple', '*Suspiciously chewing something.*'],
      ['Gen', 'Wait... is that a nugget?'],
      ['Lilli', 'ALPHA WILL REMEMBER THIS.']
    ],

    [
      ['Gen', 'What if we just pretend we won?'],
      ['Alli', 'Works for me.']
    ],

    [
      ['Gen', 'Oh my lanta, we actually won!'],
      ['Alli', 'NEVER DOUBTED US.']
    ],

    [
      ['Gen', "Look at us being festive and responsible. Who would've thought?"]
    ],

    [
      ['Gen', 'Maria, can your cards tell us if we win the next game?'],
      ['Maria', 'The future is uncertain.'],
      ['Gen', 'Well, that was helpful.']
    ],

    [
      ['Gen', 'Look at us, a bunch of silly billies spending Christmas together.'],
      ['Alli', 'Bestie, this is actually so cute.'],
      ['Don', 'ChatGPT thinks we are in a commited relationship now. Liyah... help.']
    ]

  ],

  // ========================================
  // ALLI — KUROMI
  // ========================================

  alli: [

    [
      ['Alli', "That wasn't bad. That was ASS."],
      ['Gen', 'This game is ridiculous.'],
      ['Alli', 'Queue us up again.']
    ],

    [
      ['Alli', "Bestie, this game's matchmaking is criminal."]
    ],

    [
      ['Alli', "Matcha, please. I'm in a ranked game."],
      ['Matcha', '*Sits directly on the Switch.*'],
      ['Alli', 'Well. There goes that.']
    ],

    [
      ['Alli', 'One more game. For real this time.'],
      ['Gen', 'You said that three games ago.'],
      ['Alli', 'Okay, but THIS time.']
    ],

    [
      ['Alli', 'BESTIE, WE WON!'],
      ['Gen', 'CHRISTMAS MIRACLE!'],
      ['Alli', 'Never doubted us.']
    ],

    [
      ['Alli', 'Bestie, look at Matcha.'],
      ['Matcha', '*Existing peacefully.*'],
      ['Alli', 'No thoughts. Just vibes.']
    ],

    [
      ['Alli', 'Livy, how many blind boxes have you opened?'],
      ['Livy', 'Not enough.'],
      ['Alli', 'Understandable.']
    ],

    [
      ['Alli', 'Honestly, this cabin is a vibe.'],
      ['Alli', 'Merry Christmas, besties. ♡']
    ]

  ]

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
