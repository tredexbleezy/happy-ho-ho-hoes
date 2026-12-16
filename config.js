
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

// ======================================
// GRAND FINALE CELEBRATION
// ======================================

finalCelebration: {

  enabled: true,

  // Custom PNG or GIF
  graphic: '',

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

  message: "Five gifts, five smiles, and a whole lot of Christmas magic. Thank you for spreading the love!",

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
