
/* ========================================
   WAITING UNTIL CHRISTMAS
   CABIN ENGINE
   ======================================== */

const ChristmasCabin = (() => {

  let settings;
  let gifts = [];
  let participantId;
  let world;
  let scene;
  let entrance;
  let music;
  let fireplace;
  let rewardVideo;
  let rewardActive = false;
  let discovered = false;
  let previousOverflow = '';
  let dialogueQueue = [];
  let dialogueTimer;
  let trackIndex = 0;
  let shuffle = false;
  let foodRemaining = 4;
  let counts = {};

  const $ = id =>
    document.getElementById('cabin-' + id);

  const random = items =>
    items[Math.floor(Math.random() * items.length)];

  const escape = value =>
    String(value ?? '').replace(/[&<>"']/g, c => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    })[c]);

  function asset(value) {
    if (!value) return '';

    try {
      const url = new URL(value, location.href);
      return url.protocol === 'https:'
        ? url.href : '';
    } catch {
      return '';
    }
  }

  function reducedMotion() {
    return window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
  }

  function nextCount(key) {
    const n = counts[key] || 0;
    counts[key] = n + 1;
    return n;
  }

  /* ========================================
     HOTSPOT POSITIONS
     ======================================== */

  const defaultHotspots = [

    // PARTICIPANTS

    { key: 'gen', id: 3, label: 'Gen',
      x: 20, y: 43, w: 12, h: 25 },

    { key: 'alli', id: 1, label: 'Alli',
      x: 31, y: 42, w: 11, h: 25 },

    { key: 'don', id: 2, label: 'Don',
      x: 83, y: 54, w: 15, h: 27 },

    { key: 'lilli', id: 4, label: 'Lilli',
      x: 24, y: 81, w: 18, h: 24 },

    { key: 'maria', id: 5, label: 'Maria',
      x: 66, y: 76, w: 14, h: 27 },

    { key: 'livy', id: 6, label: 'Livy',
      x: 65, y: 39, w: 13, h: 25 },

    // PETS

    { key: 'maple', label: 'Maple',
      x: 26, y: 56, w: 12, h: 8 },

    { key: 'matcha', label: 'Matcha',
      x: 40, y: 44, w: 8, h: 15 },

    // INTERACTIVE OBJECTS

    { key: 'food', label: 'Nuggets and fries',
      x: 48, y: 72, w: 12, h: 8 },

    { key: 'record', label: 'Record player',
      x: 7, y: 77, w: 13, h: 23 },

    { key: 'globe', label: 'Snow globe',
      x: 86, y: 19, w: 6, h: 9 },

    { key: 'star', label: 'Christmas tree topper',
      x: 54.5, y: 5, w: 6, h: 10 },

    { key: 'fire', label: 'Fireplace',
      x: 91, y: 46, w: 8, h: 14 },

    { key: 'window', label: 'Snowy window',
      x: 29, y: 17, w: 24, h: 23 },

    { key: 'tarot', label: 'Tarot cards',
      x: 62, y: 92, w: 13, h: 8 },

    { key: 'box', label: 'Blind boxes',
      x: 66, y: 54, w: 17, h: 10 },

    { key: 'stockings', label: 'Stockings',
      x: 89, y: 30, w: 19, h: 12 },

    { key: 'pirate', label: 'Christmas present',
      x: 91, y: 82, w: 10, h: 18 },

    { key: 'cocoa', label: 'Hot cocoa',
      x: 40.5, y: 69, w: 6, h: 9 },

    { key: 'lantern', label: 'Lantern',
      x: 48, y: 62, w: 6, h: 15 }

  ];

  /* ========================================
     GROUP COMPLETION
     ======================================== */

  function groupProgress(data) {

    const list = data?.gifts || [];
    const contributors = Math.max(0, list.length - 1);

    const total = list.length * contributors;

    const completed = list.reduce((sum, gift) => {

      return sum + Math.max(
        0,
        Math.min(
          contributors,
          Number(gift.groupCompleted) || 0
        )
      );

    }, 0);

    return {
      completed,
      total,
      unlocked: total > 0 && completed === total
    };
  }

  /* ========================================
     DASHBOARD ENTRANCE
     ======================================== */

  function update(data) {

    settings = CONFIG.cabin;

    if (!settings?.enabled || !data) return;

    gifts = data.gifts || [];

    participantId = gifts.find(
      gift => gift.isOwn
    )?.id;

    const progress = groupProgress(data);

    const unlocked =
      progress.unlocked || settings.previewMode;

    if (!entrance) {

      const banner = document.querySelector('.banner');

      if (!banner) return;

      entrance = document.createElement('section');

      entrance.className = 'cabin-entrance';

      entrance.innerHTML = `
        <img class="cabin-entrance-image"
             alt="Waiting Until Christmas">

        <div class="cabin-snow-layer"></div>

        <button class="cabin-enter-button"
                type="button">
          CLICK TO ENTER
        </button>

        <div class="cabin-lock-status"></div>
      `;

      banner.insertAdjacentElement(
        'afterend', entrance
      );

      const image = entrance.querySelector('img');

      image.src = asset(settings.entranceGraphic);

      image.onerror = () => {
        image.style.minHeight = '180px';
        image.alt = 'Waiting Until Christmas';
      };

      entrance.querySelector('button')
        .addEventListener('click', open);

      snowfall(
        entrance.querySelector('.cabin-snow-layer'),
        24,
        650
      );
    }

    const button = entrance.querySelector('button');

    const status = entrance.querySelector(
      '.cabin-lock-status'
    );

    button.disabled = !unlocked;

    button.textContent = unlocked
      ? 'CLICK TO ENTER'
      : 'UNLOCKING SOON';

    button.style.left =
      (settings.entranceX ?? 48) + '%';

    button.style.top =
      (settings.entranceY ?? 73) + '%';

    status.hidden = unlocked;

    status.textContent =
      progress.completed + '/' +
      progress.total + ' contributions complete';

    entrance.hidden =
      !unlocked && settings.showLockedEntrance === false;
  }

  /* ========================================
     CREATE THE CABIN
     ======================================== */

  function open() {

    if (world) return;

    if (!settings?.enabled) return;

    const progress = groupProgress({ gifts });

    if (!progress.unlocked && !settings.previewMode) {
      return;
    }

    // Dismiss individual celebration if present.

    document.querySelector(
      '#finaleOverlay .finale-close'
    )?.click();

    counts = {};
    foodRemaining = 4;
    dialogueQueue = [];

    previousOverflow = document.body.style.overflow;

    document.body.style.overflow = 'hidden';

    world = document.createElement('section');

    world.className = 'cabin-world';

    world.setAttribute('role', 'dialog');
    world.setAttribute('aria-modal', 'true');
    world.setAttribute(
      'aria-label', 'Waiting Until Christmas'
    );

    world.innerHTML = `

      <div class="cabin-content">

        <div class="cabin-sky">

          <div class="cabin-moon"></div>

          <button class="cabin-sleigh"
                  id="cabin-santa"
                  aria-label="Catch Santa">
          </button>

        </div>

        <div class="cabin-house">

          <div class="cabin-roof">

            <div class="cabin-roof-year">
              ✦ CHRISTMAS 2026 ✦
            </div>

            <h2 class="cabin-roof-title">
              ${escape(settings.title)}
            </h2>

            <p class="cabin-roof-message">
              ${escape(settings.message)}
            </p>

            <div class="cabin-delivery-status">
              ${escape(settings.statusText)}
              <span class="cabin-dot">.</span><span
                class="cabin-dot">.</span><span
                class="cabin-dot">.</span>
            </div>

          </div>

          <div class="cabin-scene" id="cabin-scene">

            <img class="cabin-interior-image"
                 id="cabin-interior"
                 alt="Our Christmas cabin">

            <div class="cabin-gift-tooltip"
                 id="cabin-tooltip"
                 hidden></div>

            <div class="cabin-dialogue"
                 id="cabin-dialogue"
                 aria-live="polite"
                 hidden>

              <div class="cabin-speaker"
                   id="cabin-speaker"></div>

              <div class="cabin-dialogue-text"
                   id="cabin-line"></div>

              <button class="cabin-dialogue-next"
                      id="cabin-next-dialogue">
                Continue ▸
              </button>

            </div>

            <div class="cabin-reward-overlay"
                 id="cabin-reward"
                 hidden></div>

          </div>

        </div>

        <div class="cabin-footer">

          Together, even while we're apart. ♡

          <br>

          Six friends · Six gifts · One magical Christmas

          <br>

          <button class="cabin-back-button"
                  id="cabin-back">
            ← Back to gift exchange
          </button>

          <button class="cabin-back-button"
                  id="cabin-open-music">
            ♫ Record Club
          </button>

        </div>

      </div>

      <div class="cabin-music-panel"
           id="cabin-music-panel"
           hidden>

        <div class="cabin-music-heading">
          THE HO HO HO RECORD CLUB
        </div>

        <div class="cabin-vinyl"
             id="cabin-vinyl"></div>

        <div class="cabin-now-playing"
             id="cabin-now-playing"></div>

        <div class="cabin-music-controls">

          <button class="cabin-control"
                  id="cabin-previous">◀◀</button>

          <button class="cabin-control"
                  id="cabin-play">▶</button>

          <button class="cabin-control"
                  id="cabin-next">▶▶</button>

          <button class="cabin-control"
                  id="cabin-shuffle">Shuffle off</button>

        </div>

        <input type="range"
               class="cabin-volume"
               id="cabin-volume"
               aria-label="Music volume"
               min="0"
               max="100">

        <div id="cabin-tracks"></div>

        <button class="cabin-control"
                id="cabin-close-music">
          Close ♡
        </button>

      </div>

    `;

    document.body.appendChild(world);

    scene = $('scene');

    $('interior').src = asset(
      settings.interiorGraphic
    );

    $('interior').onerror = () => {

      $('interior').style.minHeight = '250px';

      $('interior').alt =
        'Cabin artwork could not load. Check config.js.';

    };

    if (settings.debugHotspots) {
      scene.classList.add('cabin-debug');
    }

    createSky();
    createHotspots();
    createAmbiance();
    setupMusic();

    discovered = loadDiscovery();

    if (discovered) showTopper();

    $('back').onclick = close;

    $('open-music').onclick = toggleMusicPanel;

    $('next-dialogue').onclick = advanceDialogue;

    $('santa').onclick = () => {

      say('Santa', random([
        "Ho ho ho! I'm working on it!",
        "Please stop refreshing the tracking page.",
        "The reindeer are doing their best.",
        "Six deliveries coming right up!"
      ]));

    };

    document.addEventListener(
      'keydown', handleKey
    );

    $('back').focus({ preventScroll: true });
  }

  function handleKey(event) {

    if (event.key !== 'Escape') return;

    if (rewardActive) {
      finishReward();
    } else if (!$('music-panel').hidden) {
      $('music-panel').hidden = true;
    } else {
      close();
    }
  }

  function close() {

    if (!world) return;

    clearTimeout(dialogueTimer);
 closeCharacterCard();
    if (rewardActive) finishReward(false);

    if (music) music.pause();

    if (fireplace) fireplace.pause();

    if (rewardVideo) rewardVideo.pause();

    world.remove();

    world = null;
    scene = null;
    music = null;
    fireplace = null;
    rewardVideo = null;

    document.body.style.overflow = previousOverflow;

    document.removeEventListener(
      'keydown', handleKey
    );

    entrance?.querySelector('button')?.focus();
  }

  /* ========================================
     SKY, SNOW AND AMBIANCE
     ======================================== */

  function createSky() {

    const sky = world.querySelector('.cabin-sky');

    const santa = $('santa');

    santa.style.setProperty(
      '--sleigh-speed',
      (settings.sleighSpeed || 35) + 's'
    );

    const source = asset(settings.sleighGraphic);

    if (source) {

      const image = document.createElement('img');

      image.src = source;
      image.alt = "Santa's sleigh";

      image.onerror = () => {
        santa.textContent = '🦌🦌🛷🎅';
      };

      santa.appendChild(image);

    } else {

      santa.innerHTML =
        '<span class="cabin-sleigh-graphic">' +
        '🦌🦌🛷🎅</span>';

    }

    for (let i = 0; i < 40; i++) {

      const star = document.createElement('span');

      star.className = 'cabin-sky-star';
      star.textContent = '✦';

      star.style.left = Math.random() * 100 + '%';
      star.style.top = Math.random() * 100 + '%';

      star.style.fontSize =
        5 + Math.random() * 9 + 'px';

      star.style.animationDelay =
        -Math.random() * 4 + 's';

      sky.appendChild(star);
    }
  }

  function snowfall(layer, count, distance) {

    if (!layer || reducedMotion()) return;

    for (let i = 0; i < count; i++) {

      const flake = document.createElement('span');

      flake.className = 'cabin-snowflake';

      flake.textContent = i % 3 ? '·' : '❄';

      flake.style.left =
        Math.random() * 100 + '%';

      flake.style.fontSize =
        6 + Math.random() * 10 + 'px';

      flake.style.opacity =
        0.3 + Math.random() * 0.6;

      flake.style.animationDuration =
        5 + Math.random() * 8 + 's';

      flake.style.animationDelay =
        -Math.random() * 13 + 's';

      flake.style.setProperty(
        '--snow-distance', distance + 'px'
      );

      layer.appendChild(flake);
    }
  }

  function createAmbiance() {

    if (settings.snowfall !== false) {

      const layer = document.createElement('div');

      layer.className = 'cabin-snow-layer';

      layer.style.left = '17%';
      layer.style.top = '5%';
      layer.style.width = '24%';
      layer.style.height = '25%';

      scene.appendChild(layer);

      snowfall(layer, 18, 220);
    }

    const glow = document.createElement('div');

    glow.className = 'cabin-ambient-glow';

    glow.style.left = '91%';
    glow.style.top = '46%';
    glow.style.width = '24%';
    glow.style.height = '40%';

    scene.appendChild(glow);

    const lights = [
      [20, 4], [30, 3], [40, 5],
      [54, 5], [49, 24], [56, 32],
      [48, 40], [60, 20], [75, 13],
      [85, 9], [95, 13]
    ];

    lights.forEach(([x, y], i) => {

      const light = document.createElement('span');

      light.className = 'cabin-light';

      light.style.left = x + '%';
      light.style.top = y + '%';

      light.style.animationDelay =
        i * 0.3 + 's';

      scene.appendChild(light);

    });
  }

  /* ========================================
     INTERACTIVE HOTSPOTS
     ======================================== */

  function createHotspots() {

    defaultHotspots.forEach(original => {

      const spot = {
        ...original,
        ...(settings.hotspots?.[original.key] || {})
      };

      const button = document.createElement('button');

      button.className = 'cabin-hotspot';

      button.id = 'cabin-spot-' + spot.key;

      button.type = 'button';

      button.setAttribute(
        'aria-label', spot.label
      );

      button.style.left = spot.x + '%';
      button.style.top = spot.y + '%';
      button.style.width = spot.w + '%';
      button.style.height = spot.h + '%';

     

button.addEventListener('click', () => {

  hideGift();

  if (rewardActive) return;

  if (spot.id) {

    openCharacterCard(spot, button);

  } else {

    closeCharacterCard();

    interact(spot.key, button);

  }

});

      scene.appendChild(button);

    });
  }

  function showGift(spot) {

    const gift = gifts.find(
      item => Number(item.id) === spot.id
    );

    if (!gift) return;

    const tip = $('tooltip');

    const image = asset(gift.image);

    tip.innerHTML = `

      <div class="cabin-gift-name">
        ${escape(gift.name)}
      </div>

      ${image
        ? `<img src="${escape(image)}" alt="">`
        : ''}

      <div class="cabin-gift-description">
        ${escape(gift.gift)}
      </div>

      <div style="font-size:11px;margin-top:6px">
        Merry Christmas! ♡
      </div>

    `;

    tip.style.left =
      Math.max(25, Math.min(75, spot.x)) + '%';

    tip.style.top =
      Math.max(3, spot.y - 25) + '%';

    tip.style.transform = 'translateX(-50%)';

    tip.hidden = false;

    const photo = tip.querySelector('img');

    if (photo) {
      photo.onerror = () => photo.remove();
    }
  }

  function hideGift() {

    if ($('tooltip')) $('tooltip').hidden = true;

  }

  /* ========================================
     DIALOGUE AND PARTICLES
     ======================================== */

  function say(speaker, line) {

    if (!world) return;

    clearTimeout(dialogueTimer);
  if (updateCharacterDialogue(speaker, line)) {
    return;
  }
    $('speaker').textContent = speaker;
    $('line').textContent = line;

    $('dialogue').hidden = false;

    $('next-dialogue').textContent =
      dialogueQueue.length ? 'Continue ▸' : 'Close ♡';

    if (!dialogueQueue.length) {

      dialogueTimer = setTimeout(() => {

        if ($('dialogue')) {
          $('dialogue').hidden = true;
        }

      }, 5500);

    }
  }

  function sequence(lines) {

    dialogueQueue = lines.slice();

    advanceDialogue();
  }

  function advanceDialogue() {

    if (!dialogueQueue.length) {

      $('dialogue').hidden = true;

      return;
    }

    const [speaker, line] = dialogueQueue.shift();

    say(speaker, line);
  }

  function burst(target, symbol, count = 8) {

    if (!scene || !target || reducedMotion()) return;

    const r = target.getBoundingClientRect();
    const s = scene.getBoundingClientRect();

    for (let i = 0; i < count; i++) {

      const particle = document.createElement('span');

      particle.className = 'cabin-particle';

      particle.textContent = symbol;

      particle.style.left =
        r.left - s.left + r.width / 2 + 'px';

      particle.style.top =
        r.top - s.top + r.height / 2 + 'px';

      particle.style.setProperty(
        '--particle-x',
        (Math.random() - 0.5) * 180 + 'px'
      );

      scene.appendChild(particle);

      setTimeout(() => particle.remove(), 1600);

    }
  }

  function shake(target) {

    if (!target) return;

    target.classList.remove('cabin-shake');

    void target.offsetWidth;

    target.classList.add('cabin-shake');
  }

  /* ========================================
     INSIDE JOKES
     ======================================== */

  function fortune() {

    return random(settings.fortunes || [

      'The cards foresee a financially irresponsible January.',

      'A mysterious package approaches.',

      'Someone will purchase another blind box.',

      'The Nugget of Swords warns against stealing fries.',

      'Your next great fortune is free shipping.',

      'The cards say you need to log off.'

    ]);
  }

  function blindBox() {

    return random(settings.collectibles || [

      'A tiny strawberry bunny!',

      'A sleepy little ghost!',

      'A miniature Christmas tree!',

      'A rare golden pudding!',

      'A duplicate. Emotional damage.',

      'SECRET EDITION UNLOCKED!'

    ]);
  }

  function gaming(n) {

    const conversations = [

      [
        ['Alli', "That wasn't bad. That was ASS."],
        ['Gen', 'Oh my lanta. What even was that game?!'],
        ['Alli', 'One more round?']
      ],

      [
        ['Gen', "Oh my lanta, we're teleporting."],
        ['Alli', 'This game is held together by duct tape.'],
        ['Gen', '*Starts another match anyway.*']
      ],

      [
        ['Gen', 'WAIT, WE WON?!'],
        ['Alli', 'NEVER DOUBTED US.'],
        ['Gen', 'OH MY LANTA!']
      ]

    ];

    sequence(conversations[n % conversations.length]);

    if (n % 3 === 2) {

      burst($('spot-gen'), '✨', 12);
      burst($('spot-alli'), '✨', 12);

    } else {

      burst($('spot-gen'), '!', 4);
      burst($('spot-alli'), '💢', 4);

    }
  }

  function interact(key, target) {

    dialogueQueue = [];

    const n = nextCount(key);

    // Optional custom dialogue overrides.

    const custom = settings.dialogue?.[key];

    if (custom?.length) {

      const entry = custom[n % custom.length];

      if (Array.isArray(entry[0])) {
        sequence(entry);
      } else {
        say(entry[0], entry[1]);
      }

      burst(target, '♡', 5);

      return;
    }

    switch (key) {

      case 'gen':
      case 'alli':

        gaming(n);

        break;

      case 'don':

        say('Don', random([
          'This is fine. ☕',
          'Who put that song on?',
          'I am simply here for the vibes.',
          'I made a peaceful Christmas cabin. Somehow.'
        ]));

        burst(target, '☕', 5);

        break;

      case 'lilli':

if (foodRemaining === 0) {

  foodRemaining = 4;

  updateFoodVisual();

  sequence([
    ['Lilli', 'Fine. I ordered more nuggets.'],
    ['Lilli', 'THESE ARE MINE.'],
    ['Maple', '*Approaches suspiciously.*']
  ]);

  burst(target, '🍟', 12);

  break;

}

        say('Lilli', foodRemaining === 0
          ? 'ALPHA IS NOT HAPPY.'
          : random([
              'Nuggets. Fries. Peace.',
              'The perfect Christmas dinner.',
              'You can look. You cannot touch.'
            ])
        );

        burst(target, '🍟', 5);

        break;

      case 'maria':
      case 'tarot':

        say('Maria', fortune());

        burst(target, '✦', 12);

        break;

      case 'livy':
      case 'box':

        if (n % 3 === 2) {

          sequence([
            ['Livy', 'Maria, will I get the secret edition?'],
            ['Maria', 'The cards say... another duplicate.'],
            ['Livy', 'JUST ONE MORE.']
          ]);

        } else {

          say('Livy', blindBox());

        }

        burst(target, '🎁', 9);

        break;

      case 'food':

        if (foodRemaining > 0) foodRemaining--;
updateFoodVisual();
        if (foodRemaining === 0) {

          sequence([
            ['The table', 'There are no nuggets left.'],
            ['Lilli', '...'],
            ['ALPHA', 'WHO TOOK MY NUGGETS?!']
          ]);

          burst($('spot-lilli'), '💢', 8);

        } else {

          say('The table', [
            '',
            "You're testing Alpha.",
            'Another nugget disappears.',
            'You stole a nugget.'
          ][foodRemaining]);

        }

        burst(target, '🍗', 5);

        break;

      case 'maple':

        burst(target, '♥', 8);

        if (n % 3 === 2 && foodRemaining > 0) {

          foodRemaining--;
  updateFoodVisual();
          sequence([
            ['Maple', '*Steals a nugget.*'],
            ['Gen', 'Oh my lanta, MAPLE.'],
            ['Lilli', 'ALPHA WILL REMEMBER THIS.']
          ]);

        } else {

          say('Maple', '*Happy dachshund noises.*');

        }

        break;

      case 'matcha':

        burst(target, '♡', 8);

        if (n % 2 === 1) {

          sequence([
            ['Matcha', '*Interrupts the game.*'],
            ['Alli', 'WE WERE WINNING!'],
            ['Gen', 'Christmas smishmas!'],
            ['Matcha', '*No regrets.*']
          ]);

          burst($('spot-alli'), '💢', 5);

        } else {

          say('Matcha', 'Prrrr. ♡');

        }

        break;

      case 'record':

  toggleMusicPanel();

  if (
    nextCount('recordStarted') === 0 &&
    music &&
    music.paused &&
    tracks().length
  ) {

    togglePlayback();

  }

  break;

      case 'globe':

        say('Snow globe', 'A miniature blizzard has escaped!');

        burst(target, '❄', 40);

        break;

      case 'star':

        if (n % 3 === 2) {

          scene.classList.remove('cabin-disco');

          void scene.offsetWidth;

          scene.classList.add('cabin-disco');

          sequence([
            ['The tree', 'DISCO MODE ACTIVATED.'],
            ['Gen', 'Christmas smishmas!'],
            ['Alli', 'Okay, this actually goes hard.']
          ]);

          burst(target, '✨', 30);

        } else {

          say('The tree', discovered
            ? 'The grind was worth it.'
            : n % 3 === 0
              ? 'Pretty lights!'
              : 'Do not touch the star again.'
          );

          burst(target, '✦', 8);

        }

        break;

      case 'fire':

        toggleFireplace();

        break;

      case 'window':

        say('Window', random([
          'Someone drew a little heart in the frost. ♡',
          'A tiny snowman watches from outside.',
          'Is that Santa?'
        ]));

        burst(target, '❄', 10);

        break;

      case 'stockings':

        say('Stockings', random([
          'Six little stockings, six happy Hoes.',
          'Someone left a suspicious amount of coal.',
          'A little Christmas magic for everyone.'
        ]));

        burst(target, '♡', 7);

        break;

      case 'cocoa':

        say('Hot cocoa', random([
          'Complimentary hot chocolate!',
          'Extra marshmallows, obviously.',
          'Don approves of this beverage.'
        ]));

        burst(target, '☕', 5);

        break;

      case 'lantern':

        say('Lantern', 'A little light for the holidays.');

        burst(target, '✦', 10);

        break;

      case 'pirate':

        discoverPirate(target);

        break;

    }
  }

  /* ========================================
     FIREPLACE AUDIO
     ======================================== */

  function toggleFireplace() {

    const source = asset(settings.fireplaceAudio);

    if (!source) {

      say('Fireplace',
        '*Crackle crackle* — stay warm, Hoes!');

      burst($('spot-fire'), '✦', 8);

      return;
    }

    if (!fireplace) {

      fireplace = new Audio(source);
      fireplace.loop = true;
      fireplace.volume = 0.25;

    }

    if (fireplace.paused) {

      fireplace.play().then(() => {

        say('Fireplace', 'A little warmth for the Hoes.');

      }).catch(() => {

        say('Fireplace', 'Fireplace audio unavailable.');

      });

    } else {

      fireplace.pause();

      say('Fireplace', 'A peaceful little silence.');

    }
  }

  /* ========================================
     RECORD CLUB PLAYLIST
     ======================================== */

  function tracks() {

    return (settings.playlist || []).filter(
      track => asset(track.file)
    );

  }

  function setupMusic() {

    music = new Audio();

    trackIndex = 0;

    music.volume = Math.max(
      0, Math.min(1, settings.volume ?? 0.35)
    );

    $('volume').value =
      Math.round(music.volume * 100);

    $('volume').oninput = () => {

      music.volume = Number($('volume').value) / 100;

    };

    $('play').onclick = togglePlayback;

    $('previous').onclick = () => changeTrack(-1);

    $('next').onclick = () => changeTrack(1);

    $('shuffle').onclick = () => {

      shuffle = !shuffle;

      renderPlaylist();

    };

    $('close-music').onclick = () => {

      $('music-panel').hidden = true;

    };

    music.addEventListener('play', renderPlaylist);
    music.addEventListener('pause', renderPlaylist);

    music.addEventListener('ended', () => {

      if (settings.loopPlaylist !== false ||
          trackIndex < tracks().length - 1) {

        changeTrack(1, true);

      }

    });

    music.addEventListener('error', () => {

      if ($('now-playing')) {

        $('now-playing').textContent =
          'Track unavailable — check filename';

      }

    });

    renderPlaylist();

    if (tracks().length) {

      music.src = asset(tracks()[0].file);

      if (settings.autoplay !== false) {

        music.play().catch(() => renderPlaylist());

      }
    }
  }

  function toggleMusicPanel() {

    $('music-panel').hidden =
      !$('music-panel').hidden;

    renderPlaylist();
  }

  function togglePlayback() {

    if (!tracks().length || rewardActive) return;

    if (music.paused) {

      if (!music.src) {

        music.src = asset(tracks()[trackIndex].file);

      }

      music.play().catch(() => {

        $('now-playing').textContent =
          'Tap play again to start music';

      });

    } else {

      music.pause();

    }
  }

  function changeTrack(direction, forcePlay = false) {

    const list = tracks();

    if (!list.length || rewardActive) return;

    const wasPlaying = !music.paused || forcePlay;

    if (shuffle && list.length > 1 && direction > 0) {

      trackIndex = (
        trackIndex + 1 +
        Math.floor(Math.random() * (list.length - 1))
      ) % list.length;

    } else {

      trackIndex = (
        trackIndex + direction + list.length
      ) % list.length;

    }

    music.src = asset(list[trackIndex].file);

    if (wasPlaying) {
      music.play().catch(() => {});
    }

    renderPlaylist();
  }

  function renderPlaylist() {

    if (!world || !music) return;

    const list = tracks();

    $('now-playing').textContent = list.length
      ? list[trackIndex]?.title || 'Christmas music'
      : 'The record collection is coming soon ♡';

    $('play').textContent =
      music.paused ? '▶' : 'Ⅱ';

    $('shuffle').textContent =
      shuffle ? 'Shuffle on' : 'Shuffle off';

    $('vinyl').classList.toggle(
      'playing', !music.paused
    );

    $('tracks').replaceChildren();

    list.forEach((track, i) => {

      const button = document.createElement('button');

      button.className = 'cabin-track' +
        (i === trackIndex ? ' active' : '');

      button.textContent =
        (i === trackIndex ? '♫ ' : '· ') +
        track.title;

      button.onclick = () => {

        if (rewardActive) return;

        trackIndex = i;

        music.src = asset(track.file);

        music.play().catch(() => {});

        renderPlaylist();

      };

      $('tracks').appendChild(button);

    });
  }

  /* ========================================
     PIRATE TOKEN DISCOVERY
     ======================================== */

  function discoveryKey() {

    return 'hoho-pirate-token-2026-' +
      String(participantId ?? 'guest');

  }

  function loadDiscovery() {

    if (settings.pirateReward?.rememberDiscovery === false) {
      return false;
    }

    try {

      return localStorage.getItem(
        discoveryKey()
      ) === 'true';

    } catch {

      return false;

    }
  }

  function saveDiscovery() {

    if (settings.pirateReward?.rememberDiscovery === false) {
      return;
    }

    try {

      localStorage.setItem(
        discoveryKey(), 'true'
      );

    } catch {}

  }

  function showTopper() {

    const reward = settings.pirateReward || {};

    if (reward.replaceTreeStar === false) return;

    const source = asset(reward.tokenGraphic);

    if (!source || !scene) return;

    $('pirate-topper')?.remove();

    const token = document.createElement('img');

    token.id = 'cabin-pirate-topper';

    token.className = 'cabin-pirate-topper';

    token.src = source;
    token.alt = 'Pirate Shop Token';

    token.style.left =
      (reward.topperX ?? 54.5) + '%';

    token.style.top =
      (reward.topperY ?? 5) + '%';

    token.style.width =
      (reward.topperSize ?? 6) + '%';

    token.onerror = () => token.remove();

    scene.appendChild(token);
  }

  let rewardMusicVolume = 0.35;
  let rewardFrame;
  let rewardTimer;

  function discoverPirate(target) {

    const reward = settings.pirateReward || {};

    if (reward.enabled === false || rewardActive) return;

    if (discovered) {

      say('The present', random([
        'The grind was worth it.',
        'Already acquired. Look at the tree!',
        'Imagine grinding all that time...'
      ]));

      burst(target, '✦', 12);

      return;
    }

    shake(target);

    burst(target, '✨', 30);

    rewardActive = true;

    $('dialogue').hidden = true;

    if (music) {

      rewardMusicVolume = music.volume;

      music.volume *= 0.15;

    }

    const overlay = $('reward');

    overlay.replaceChildren();

    overlay.hidden = false;

    const source = asset(reward.notificationVideo);

    if (!source) {

      rewardFallback();

      return;
    }

    rewardVideo = document.createElement('video');

    rewardVideo.src = source;

    rewardVideo.playsInline = true;

    rewardVideo.preload = 'auto';

    rewardVideo.className = 'cabin-reward-video';

    rewardVideo.style.width =
      (reward.videoWidth ?? 80) + '%';

    rewardVideo.style.left =
      (reward.videoX ?? 50) + '%';

    rewardVideo.style.top =
      (reward.videoY ?? 45) + '%';

    rewardVideo.volume = Math.max(
      0, Math.min(1, reward.videoVolume ?? 0.8)
    );

    overlay.appendChild(rewardVideo);

    rewardVideo.addEventListener(
      'ended', () => finishReward(), { once: true }
    );

    rewardVideo.addEventListener(
      'error', rewardFallback, { once: true }
    );

    // Green-screen removal is enabled by default.
    // The video continues to provide its own audio.

    if (reward.chromaKey !== false) {

      startChromaKey(rewardVideo, overlay);

    }

    rewardVideo.play().catch(() => {

      if (!rewardActive || !world) return;

      const play = document.createElement('button');

      play.className = 'cabin-control';

      play.style.zIndex = '70';

      play.textContent = '▶ Play reward';

      play.onclick = () => {

        rewardVideo.play().then(() => {

          play.remove();

        }).catch(rewardFallback);

      };

      overlay.appendChild(play);

    });

    // Prevent a failed video from trapping the user.

    const skip = document.createElement('button');

    skip.className = 'cabin-control';

    skip.textContent = 'Skip';

    skip.style.position = 'absolute';
    skip.style.bottom = '4%';
    skip.style.right = '4%';
    skip.style.zIndex = '70';

    skip.onclick = () => finishReward();

    overlay.appendChild(skip);

  }

  /* ========================================
     REAL-TIME CHROMA KEY
     ======================================== */

  function startChromaKey(video, overlay) {

    const reward = settings.pirateReward || {};

    const canvas = document.createElement('canvas');

    canvas.className = 'cabin-reward-canvas';

    canvas.style.width =
      (reward.videoWidth ?? 80) + '%';

    canvas.style.left =
      (reward.videoX ?? 50) + '%';

    canvas.style.top =
      (reward.videoY ?? 45) + '%';

    overlay.appendChild(canvas);

    const ctx = canvas.getContext('2d', {
      willReadFrequently: true
    });

    if (!ctx) {

      canvas.remove();

      return;
    }

    video.style.opacity = '0';

    let lastFrame = -1;

    function draw() {

      if (!rewardActive || !world) return;

      if (video.readyState >= 2 &&
          video.currentTime !== lastFrame) {

        lastFrame = video.currentTime;

        if (!canvas.width || !canvas.height ||
            canvas.dataset.ready !== 'true') {

          canvas.width = Math.min(
            video.videoWidth, 854
          );

          canvas.height = Math.round(
            canvas.width *
            video.videoHeight / video.videoWidth
          );

          canvas.dataset.ready = 'true';

        }

        try {

          ctx.clearRect(
            0, 0, canvas.width, canvas.height
          );

          ctx.drawImage(
            video, 0, 0, canvas.width, canvas.height
          );

          const frame = ctx.getImageData(
            0, 0, canvas.width, canvas.height
          );

          const pixels = frame.data;

          const threshold =
            reward.greenThreshold ?? 35;

          for (let i = 0; i < pixels.length; i += 4) {

            const r = pixels[i];
            const g = pixels[i + 1];
            const b = pixels[i + 2];

            const excess = g - Math.max(r, b);

            if (g > 70 && excess > threshold) {

              pixels[i + 3] = 0;

            } else if (
              g > 70 && excess > threshold / 2
            ) {

              pixels[i + 3] *= Math.max(
                0,
                1 - (excess - threshold / 2) /
                (threshold / 2)
              );

            }

          }

          ctx.putImageData(frame, 0, 0);

        } catch {

          // Fall back to the original video if
          // browser canvas processing is blocked.

          video.style.opacity = '1';

          canvas.remove();

          return;
        }
      }

      rewardFrame = requestAnimationFrame(draw);
    }

    draw();
  }

  function rewardFallback() {

    if (!rewardActive || !world) return;

    cancelAnimationFrame(rewardFrame);

    if (rewardVideo) rewardVideo.pause();

    const overlay = $('reward');

    const reward = settings.pirateReward || {};

    overlay.innerHTML = `

      <div class="cabin-reward-fallback">

        <div style="font-size:40px">✨</div>

        <h2>PIRATE SHOP TOKEN ACQUIRED!</h2>

        <p>All that grinding just to find it here.</p>

        <button class="cabin-control"
                id="cabin-claim-token">
          Claim reward
        </button>

      </div>

    `;

    const source = asset(reward.tokenGraphic);

    if (source) {

      const image = document.createElement('img');

      image.src = source;
      image.alt = 'Pirate token';
      image.style.width = '100px';

      overlay.querySelector(
        '.cabin-reward-fallback'
      ).prepend(image);

    }

    $('claim-token').onclick = () => finishReward();
  }

  function finishReward(celebrate = true) {

    if (!rewardActive) return;

    rewardActive = false;

    cancelAnimationFrame(rewardFrame);

    clearTimeout(rewardTimer);

    if (rewardVideo) {

      rewardVideo.pause();

      rewardVideo.removeAttribute('src');

      rewardVideo.load();

      rewardVideo = null;

    }

    if (music) {

      music.volume = rewardMusicVolume;

    }

    if ($('reward')) {

      $('reward').hidden = true;

      $('reward').replaceChildren();

    }

    discovered = true;

    saveDiscovery();

    if (!celebrate || !world) return;

    const reward = settings.pirateReward || {};

    const source = asset(reward.tokenGraphic);

    if (source && !reducedMotion() &&
        reward.replaceTreeStar !== false) {

      const token = document.createElement('img');

      token.className = 'cabin-token-flight';

      token.src = source;
      token.alt = '';

      token.style.left = '50%';
      token.style.top = '45%';
      token.style.width = '18%';

      token.style.transform = 'translate(-50%, -50%)';

      scene.appendChild(token);

      const animation = token.animate([

        {
          left: '50%',
          top: '45%',
          width: '18%',
          transform:
            'translate(-50%, -50%) rotate(0deg)'
        },

        {
          left: (reward.topperX ?? 54.5) + '%',
          top: (reward.topperY ?? 5) + '%',
          width: (reward.topperSize ?? 6) + '%',
          transform:
            'translate(-50%, -50%) rotate(360deg)'
        }

      ], {
        duration: 1600,
        easing: 'ease-in-out',
        fill: 'forwards'
      });

      animation.onfinish = () => {

        token.remove();

        if (world) showTopper();

      };

    } else {

      showTopper();

    }

    sequence([
      ['Gen', 'OH MY LANTA.'],
      ['Alli', "You're actually kidding me."],
      ['Maria', 'The cards predicted this.'],
      ['Livy', 'SECRET EDITION?!'],
      ['Lilli', 'Anyway... nuggets?']
    ]);
  }

/* ========================================
   RPG CHARACTER CARD
   ======================================== */

let activeCharacter = null;

function openCharacterCard(spot, target) {

  closeCharacterCard();

  clearTimeout(dialogueTimer);

  dialogueQueue = [];

  $('dialogue').hidden = true;

  const gift = gifts.find(
    item => Number(item.id) === Number(spot.id)
  );

  const image = asset(gift?.image);

  const greetings = {

    gen: 'Oh my lanta! Hi!',

    alli: 'Just trying to win a game over here...',

    don: 'Welcome to the chaos. ☕',

    lilli: 'Nuggets. Fries. Peace.',

    maria: 'Shall we consult the cards?',

    livy: 'Just one more blind box...'

  };

  const options = {

    gen: "How's the game going?",

    alli: "How's the game going?",

    don: "What's happening?",

    lilli: 'Can I have a nugget?',

    maria: 'Read my fortune',

    livy: 'Open a blind box'

  };

  const card = document.createElement('div');

  card.id = 'cabin-character-card';

  card.className = 'cabin-character-card';

  card.innerHTML = `

    <div class="cabin-character-left">

      <div class="cabin-character-name">
        ${escape(gift?.name || spot.label)}
      </div>

      ${image
        ? `<img class="cabin-character-gift"
                src="${escape(image)}"
                alt="Christmas gift">`
        : `<div class="cabin-character-gift"
                style="display:grid;
                       place-items:center;
                       font-size:32px">
             🎁
           </div>`
      }

    </div>

    <div class="cabin-character-right">

      <div class="cabin-character-header">

        <div class="cabin-character-speaker"
             id="cabin-card-speaker">
          ${escape(spot.label)}
        </div>

        <button class="cabin-character-close"
                id="cabin-card-close"
                aria-label="Close">
          ×
        </button>

      </div>

      <div class="cabin-character-line"
           id="cabin-card-line"
           aria-live="polite">
        ${escape(greetings[spot.key] || 'Merry Christmas!')}
      </div>

      <button class="cabin-character-talk"
              id="cabin-card-talk">
        ${escape(options[spot.key] || 'Talk')}
      </button>

    </div>

  `;

  scene.appendChild(card);

  activeCharacter = {

    spot,

    target,

    option: options[spot.key] || 'Talk'

  };

  $('card-close').onclick = closeCharacterCard;

  $('card-talk').onclick = () => {

    if (dialogueQueue.length) {

      advanceDialogue();

    } else {

      interact(spot.key, target);

    }

  };

  const photo = card.querySelector('img');

  if (photo) {

    photo.onerror = () => {

      const fallback = document.createElement('div');

      fallback.className = 'cabin-character-gift';

      fallback.style.display = 'grid';

      fallback.style.placeItems = 'center';

      fallback.textContent = '🎁';

      photo.replaceWith(fallback);

    };

  }
}

function closeCharacterCard() {

  $('character-card')?.remove();

  activeCharacter = null;

  dialogueQueue = [];

}

function updateCharacterDialogue(speaker, line) {

  if (!activeCharacter ||
      !$('character-card')) {

    return false;

  }

  $('card-speaker').textContent = speaker;

  $('card-line').textContent = line;

  $('card-talk').textContent =
    dialogueQueue.length
      ? 'Continue ▸'
      : activeCharacter.option;

  return true;

}

/* ========================================
   VISUAL SNACK SUPPLY
   ======================================== */

function updateFoodVisual() {

  if (!scene) return;

  let overlay = $('food-overlay');

  if (!overlay) {

    overlay = document.createElement('img');

    overlay.id = 'cabin-food-overlay';

    overlay.className = 'cabin-food-overlay';

    overlay.alt = '';

    scene.appendChild(overlay);

  }

  if (foodRemaining >= 4) {

    overlay.hidden = true;

    return;

  }

  overlay.src = asset(
    'assets/snacks-' + foodRemaining + '.png'
  );

  overlay.hidden = false;

}

  /* ========================================
     PUBLIC CABIN FUNCTIONS
     ======================================== */

  return {
    update,
    open,
    close,
    groupProgress
  };

})();

