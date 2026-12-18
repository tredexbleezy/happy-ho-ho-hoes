
// ========================================
// HAPPY HO HO HOES
// WEBSITE FUNCTIONALITY
// ========================================

let db;
let dashboard = null;
let currentFilter = 'all';
let saving = false;
let toastTimer;

// ========================================
// PERSONAL INVITATION ACCESS
// ========================================

const params = new URLSearchParams(
  window.location.search
);

const TOKEN = params.get('token') ||
  new URLSearchParams(
    window.location.hash.slice(1)
  ).get('token') || '';

// Remove token from query string to reduce
// accidental exposure through outgoing links.

if (params.has('token')) {
  params.delete('token');

  const query = params.toString();

  history.replaceState(
    null,
    '',
    location.pathname +
    (query ? '?' + query : '') +
    '#token=' + encodeURIComponent(TOKEN)
  );
}

// ========================================
// HELPER FUNCTIONS
// ========================================

function el(id) {
  return document.getElementById(id);
}

function money(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: CONFIG.currency
  }).format(Number(value));
}

function escapeHTML(value) {
  return String(value ?? '').replace(
    /[&<>"']/g,
    character => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    })[character]
  );
}

function safeImage(value) {
  if (!value) return '';

  try {
    const url = new URL(value, location.href);

    if (url.protocol === 'https:') {
      return url.href;
    }

    return '';
  } catch {
    return '';
  }
}

function safeThroneURL(value) {
  if (!value) return '';

  try {
    const url = new URL(value);

    if (
      url.protocol === 'https:' &&
      (
        url.hostname === 'throne.com' ||
        url.hostname === 'www.throne.com'
      )
    ) {
      return url.href;
    }

    return '';
  } catch {
    return '';
  }
}

function iconMarkup(image, fallback) {
  const url = safeImage(image);

  return url
    ? `<img class="button-icon"
            src="${escapeHTML(url)}"
            referrerpolicy="no-referrer"
            alt="">`
    : escapeHTML(fallback);
}

// ========================================
// APPLY CUSTOM GRAPHICS AND COLORS
// ========================================

function applyDesign() {

  document.title = CONFIG.title;

  el('siteTitle').textContent = CONFIG.title;
  el('siteSubtitle').textContent = CONFIG.subtitle;
  el('headerIcons').textContent = CONFIG.headerIcons;

  const graphics = CONFIG.graphics;

  function setImage(id, source) {
    const url = safeImage(source);
    const image = el(id);

    if (url) {
      image.referrerPolicy = 'no-referrer';
      image.src = url;
      image.hidden = false;
      image.onerror = () => {
        image.hidden = true;
      };
    } else {
      image.hidden = true;
    }
  }

  setImage('headerGraphic', graphics.header);
  setImage('footerGraphic', graphics.footer);
  setImage(
    'progressCharacter',
    graphics.progressCharacter
  );

  const background = safeImage(graphics.background);

  if (background) {
    document.body.style.backgroundImage =
      `url("${background}")`;

    document.body.style.backgroundSize =
      graphics.backgroundSize || '300px';
  }

  const banner = safeImage(
    graphics.bannerBackground
  );

  if (banner) {
    const header = document.querySelector('.banner');

    header.style.backgroundImage =
      `url("${banner}")`;

    header.style.backgroundSize = 'cover';
    header.style.backgroundPosition = 'center';
  }

  // Override CSS colors from config.js

  Object.entries(CONFIG.colors).forEach(
    ([key, value]) => {
      if (!value) return;

      const cssName = key.replace(
        /[A-Z]/g,
        letter => '-' + letter.toLowerCase()
      );

      document.documentElement.style.setProperty(
        '--' + cssName,
        value
      );
    }
  );

  // Floating decorative graphics

  const positions = [
    [5, 8],
    [88, 18],
    [3, 48],
    [91, 65],
    [7, 85],
    [84, 88]
  ];

  el('decorations').replaceChildren();

  if (graphics.floating.length) {
    positions.forEach(([left, top], index) => {

      const source = safeImage(
        graphics.floating[
          index % graphics.floating.length
        ]
      );

      if (!source) return;

      const image = document.createElement('img');

      image.src = source;
      image.alt = '';
      image.referrerPolicy = 'no-referrer';
      image.className = 'floating-decoration';

      image.style.left = left + '%';
      image.style.top = top + '%';
      image.style.animationDelay =
        index * 0.6 + 's';

      el('decorations').appendChild(image);
    });
  }
}

// ========================================
// NOTIFICATIONS AND ERRORS
// ========================================

function showToast(message) {

  const toast = el('toast');

  toast.textContent = message;
  toast.hidden = false;

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 3000);
}

function showError(message) {

  el('loading').hidden = true;
  el('dashboard').hidden = true;
  el('errorPanel').hidden = false;

  el('errorMessage').textContent = message;
}

// ========================================
// LOAD PERSONAL DASHBOARD
// ========================================

async function loadDashboard() {

  el('loading').hidden = false;
  el('errorPanel').hidden = true;
  el('dashboard').hidden = true;

  if (!TOKEN) {
    showError(
      'Please open your personal Christmas invitation link!'
    );
    return;
  }

  try {

    const { data, error } = await db.rpc(
      'get_dashboard',
      { p_token: TOKEN }
    );

    if (error) throw error;

    dashboard = data;

    renderDashboard();

    el('loading').hidden = true;
    el('dashboard').hidden = false;
if (allContributionsCompleted()) {
  showFinalCelebration();
}
  } catch (error) {

    console.error(error.message);

    showError(
      'We could not load your dashboard. ' +
      'Please check your invitation link or try again.'
    );
  }
}

// ========================================
// PERSONAL PROGRESS
// ========================================

function renderDashboard() {

  const others = dashboard.gifts.filter(
    gift => !gift.isOwn
  );

  const completed = others.filter(
    gift => gift.completed
  );

  const spent = completed.reduce(
    (sum, gift) => sum + Number(gift.share),
    0
  );

  const total = others.reduce(
    (sum, gift) => sum + Number(gift.share),
    0
  );

  const percent = others.length
    ? completed.length / others.length * 100
    : 0;

  el('welcome').textContent =
    'Hi, ' + dashboard.name + '! ♡';

  el('progressFill').style.width =
    percent + '%';

  el('progressCharacter').style.left =
    percent + '%';

  el('personalProgress').setAttribute(
    'aria-valuenow',
    Math.round(percent)
  );

  el('progressText').textContent =
    completed.length + ' of ' +
    others.length + ' gifts completed';

  el('spendingText').textContent =
    money(spent) + ' / ' + money(total);

  el('celebration').hidden = !(
    others.length &&
    completed.length === others.length
  );

  renderGifts();
   if (typeof ChristmasCabin !== 'undefined') {
    ChristmasCabin.update(dashboard);
  } 
}

// ========================================
// GIFT CARD FILTERS
// ========================================

function filteredGifts() {

  let gifts = [...dashboard.gifts];

  if (currentFilter === 'pending') {
    gifts = gifts.filter(
      gift => !gift.isOwn && !gift.completed
    );
  }

  if (currentFilter === 'completed') {
    gifts = gifts.filter(
      gift => !gift.isOwn && gift.completed
    );
  }

  return gifts.sort(
    (a, b) => Number(a.isOwn) - Number(b.isOwn)
  );
}

// ========================================
// GENERATE GIFT CARDS
// ========================================

function renderGifts() {

  const gifts = filteredGifts();

  if (!gifts.length) {
    el('giftGrid').innerHTML =
      '<div class="message">' +
      'No gifts in this category yet! ♡' +
      '</div>';

    return;
  }

  el('giftGrid').innerHTML = gifts.map(gift => {

    const image = safeImage(gift.image);

    const placeholder = safeImage(
      CONFIG.graphics.giftPlaceholder
    );

    const link = safeThroneURL(gift.url);

    const id = Number(gift.id);

    const contributorCount = Math.max(
      1,
      dashboard.gifts.length - 1
    );

    const hasGroupProgress =
      gift.groupCompleted !== undefined &&
      gift.groupCompleted !== null;

    const groupCompleted = Math.max(
      0,
      Math.min(
        contributorCount,
        Number(gift.groupCompleted) || 0
      )
    );

    const groupPercent =
      groupCompleted / contributorCount * 100;

    const contributeIcon = iconMarkup(
      CONFIG.graphics.contributeIcon,
      CONFIG.symbols.contribute
    );

    const checkIcon = gift.completed
      ? iconMarkup(
          CONFIG.graphics.completedIcon,
          CONFIG.symbols.completed
        )
      : iconMarkup(
          CONFIG.graphics.pendingIcon,
          CONFIG.symbols.pending
        );

    return `

      <article class="gift-card
        ${gift.completed ? 'completed' : ''}
        ${gift.isOwn ? 'own' : ''}">

        ${image
          ? `<img class="gift-image"
                  src="${escapeHTML(image)}"
                  referrerpolicy="no-referrer"
                  alt="${escapeHTML(gift.gift)}">`
          : `<div class="placeholder">
               ${placeholder
                 ? `<img src="${escapeHTML(placeholder)}"
                         referrerpolicy="no-referrer"
                         alt="">`
                 : escapeHTML(CONFIG.symbols.gift)
               }
             </div>`
        }

        <div class="name">
          ${escapeHTML(gift.name)}
        </div>

        <div class="gift-title">
          ${escapeHTML(gift.gift)}
        </div>

        <div class="price">
          Gift goal: ${money(gift.price)}
        </div>

        ${hasGroupProgress
          ? `<div class="group-progress">

               <div class="group-progress-label">
                 <span>Group progress</span>
                 <span>
                   ${groupCompleted}/${contributorCount}
                 </span>
               </div>

               <div class="group-progress-track">
                 <div class="group-progress-fill"
                      style="width:${groupPercent}%">
                 </div>
               </div>

               <div class="group-progress-note">
                 Self-reported contributions
               </div>

             </div>`
          : ''
        }

        ${gift.isOwn
          ? `<div class="own-label">
               🎀 Your Christmas Wish
             </div>`
          : `<div class="share">
               Your share: ${money(gift.share)}
             </div>`
        }

        ${link
          ? `<a class="button throne-button"
                href="${escapeHTML(link)}"
                target="_blank"
                rel="noopener noreferrer">

               ${contributeIcon}

               ${gift.isOwn
                 ? 'View your gift'
                 : 'Contribute on Throne'
               }

             </a>`
          : `<button class="button throne-button"
                     disabled>
               Wishlist coming soon
             </button>`
        }

        ${!gift.isOwn
          ? `<button class="button check-button"
                     data-gift-id="${id}"
                     ${saving ||
                       (!link && !gift.completed)
                         ? 'disabled' : ''}>

               ${checkIcon}

               ${gift.completed
                 ? 'Contributed!'
                 : 'Mark as contributed'
               }

             </button>`
          : ''
        }

      </article>
    `;
  }).join('');

  document.querySelectorAll('[data-gift-id]')
    .forEach(button => {

      button.addEventListener('click', () => {
        toggleGift(
          Number(button.dataset.giftId)
        );
      });
    });

  document.querySelectorAll('.gift-image')
    .forEach(image => {

      image.addEventListener('error', () => {
        const fallback = document.createElement('div');

        fallback.className = 'placeholder';
        fallback.textContent = CONFIG.symbols.gift;

        image.replaceWith(fallback);
      });
    });
}

// ========================================
// SAVE PERSONAL CONTRIBUTIONS
// ========================================

async function toggleGift(id) {

  if (saving) return;

  const gift = dashboard.gifts.find(
    gift => Number(gift.id) === id
  );

  if (!gift || gift.isOwn) return;

  const nextStatus = !gift.completed;

  saving = true;

  document.querySelectorAll('[data-gift-id]')
    .forEach(button => {
      button.disabled = true;
    });

  const button = document.querySelector(
    `[data-gift-id="${id}"]`
  );

  if (button) {
    button.textContent = 'Saving... ♡';
  }

  try {

    const { error } = await db.rpc(
      'save_contribution',
      {
        p_token: TOKEN,
        p_recipient_id: id,
        p_completed: nextStatus
      }
    );

    if (error) throw error;

    gift.completed = nextStatus;
if (nextStatus) {
  celebrateContribution(id, gift.name);
}
    // Retrieve fresh group progress.

    const result = await db.rpc(
      'get_dashboard',
      { p_token: TOKEN }
    );

    if (!result.error && result.data) {
      dashboard = result.data;
    }

if (!nextStatus) {
  showToast('Contribution unchecked.');
}

  } catch (error) {

    console.error(error.message);

    showToast(
      'Could not save. Please try again!'
    );

   } finally {

    saving = false;
    renderDashboard();

    if (
      nextStatus &&
      gift.completed === true &&
      allContributionsCompleted()
    ) {

      setTimeout(() => {

        if (allContributionsCompleted()) {
          showFinalCelebration();
        }

      }, 3100);

    }
  }
}
// ========================================
// WEBSITE INITIALIZATION
// ========================================

function initialize() {

  applyDesign();

  document.querySelectorAll('.filter-button')
    .forEach(button => {

      button.addEventListener('click', () => {

        currentFilter = button.dataset.filter;

        document.querySelectorAll('.filter-button')
          .forEach(item => {

            const active = item === button;

            item.classList.toggle('active', active);

            item.setAttribute(
              'aria-pressed',
              String(active)
            );
          });

        if (dashboard) renderGifts();
      });
    });

  el('retryButton').addEventListener(
    'click',
    loadDashboard
  );

  try {

    db = window.supabase.createClient(
      CONFIG.supabaseUrl,
      CONFIG.supabaseKey,
      {
        auth: {
          persistSession: false,
          autoRefreshToken: false,
          detectSessionInUrl: false
        }
      }
    );

    loadDashboard();

  } catch (error) {

    showError(
      'The website could not connect to the database. ' +
      'Please contact the gift exchange organizer.'
    );
  }
}

initialize();

// ========================================
// PERSONALIZED CONTRIBUTION CELEBRATION
// ========================================

function celebrateContribution(id, name) {

  const button = document.querySelector(
    `[data-gift-id="${id}"]`
  );

  if (!button) return;

  const rect = button.getBoundingClientRect();

  const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  // Remove any previous thank-you messages.

  document.querySelectorAll('.contribution-thanks')
    .forEach(message => message.remove());

  // PASTEL CONFETTI

  const symbols = [
    '♡', '✦', '🎀', '❄', '♥', '✨'
  ];

  const colors = [
    '#efa8c9',
    '#83c6a0',
    '#c65c88',
    '#e8bf70'
  ];

  if (!reducedMotion) {

    for (let i = 0; i < 26; i++) {

      const particle = document.createElement('span');

      particle.className = 'contribution-particle';
      particle.setAttribute('aria-hidden', 'true');

      particle.textContent =
        symbols[i % symbols.length];

      particle.style.color =
        colors[i % colors.length];

      particle.style.left =
        rect.left + rect.width / 2 + 'px';

      particle.style.top =
        rect.top + rect.height / 2 + 'px';

      const angle = Math.PI * 2 * i / 26;
      const distance = 45 + Math.random() * 100;

      particle.style.setProperty(
        '--x',
        Math.cos(angle) * distance + 'px'
      );

      particle.style.setProperty(
        '--y',
        Math.sin(angle) * distance - 30 + 'px'
      );

      particle.style.setProperty(
        '--r',
        Math.random() * 240 - 120 + 'deg'
      );

      document.body.appendChild(particle);

      setTimeout(() => particle.remove(), 1300);
    }
  }

  // PERSONALIZED THANK YOU MESSAGE

  const message = document.createElement('div');

  message.className = 'contribution-thanks';
  message.setAttribute('role', 'status');

  message.textContent = '🎀 Thank you! 🎀';

  const subtitle = document.createElement('div');

  subtitle.className = 'contribution-thanks-message';

  subtitle.textContent =
    `Thanks for helping with ${name}'s gift! ♡`;

  message.appendChild(subtitle);

  const halfWidth = Math.min(
    140,
    (window.innerWidth - 32) / 2
  );

  const center = Math.max(
    halfWidth + 16,
    Math.min(
      window.innerWidth - halfWidth - 16,
      rect.left + rect.width / 2
    )
  );

  message.style.left = center + 'px';

  message.style.bottom = Math.max(
    16,
    Math.min(
      window.innerHeight - 120,
      window.innerHeight - rect.top + 12
    )
  ) + 'px';

  document.body.appendChild(message);

  setTimeout(() => message.remove(), 3100);
}

// ========================================
// INDIVIDUAL GRAND FINALE
// ========================================

function allContributionsCompleted() {

  if (!dashboard || !dashboard.gifts) {
    return false;
  }

  const others = dashboard.gifts.filter(
    gift => !gift.isOwn
  );

  return others.length > 0 &&
    others.every(gift => gift.completed);
}

function showFinalCelebration() {

  const settings = CONFIG.finalCelebration;

  if (!settings || !settings.enabled) return;

  if (!allContributionsCompleted()) return;

  if (document.getElementById('finaleOverlay')) {
    return;
  }

  const total = dashboard.gifts.filter(
    gift => !gift.isOwn
  ).length;

  const previousFocus = document.activeElement;
  const previousOverflow = document.body.style.overflow;

  // CREATE CELEBRATION SCREEN

  const overlay = document.createElement('div');

  overlay.id = 'finaleOverlay';
  overlay.className = 'finale-overlay';

  const graphic = safeImage(settings.graphic);

  overlay.innerHTML = `

    <div class="finale-snow"
         aria-hidden="true"></div>

    <section class="finale-panel"
             role="dialog"
             aria-modal="true"
             aria-labelledby="finaleTitle">

      <div class="finale-hero">

        ${graphic
          ? `<img src="${escapeHTML(graphic)}"
                  alt="Christmas celebration"
                  referrerpolicy="no-referrer">`
          : escapeHTML(settings.fallbackGraphic)
        }

      </div>

      <div class="finale-heading">
        ${escapeHTML(settings.heading)}
      </div>

      <h2 class="finale-title" id="finaleTitle">
        ${escapeHTML(settings.title)}
      </h2>

      <p class="finale-message">
        ${escapeHTML(settings.message)}
      </p>

      <div class="finale-complete">
        ✓ ${total}/${total} contributions complete!
      </div>

      <button class="finale-close">
        ${escapeHTML(settings.buttonText)}
      </button>

      <button class="finale-music" hidden>
        ♫ Play Christmas music
      </button>

    </section>

  `;

  document.body.appendChild(overlay);
  document.body.style.overflow = 'hidden';

  // FALLBACK IF CUSTOM GRAPHIC FAILS

  const heroImage = overlay.querySelector(
    '.finale-hero img'
  );

  if (heroImage) {
    heroImage.onerror = () => {
      overlay.querySelector('.finale-hero')
        .textContent = settings.fallbackGraphic;
    };
  }

  // CREATE HEAVY SNOWFALL

  const snow = overlay.querySelector('.finale-snow');

  const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  if (!reducedMotion) {

    for (
      let i = 0;
      i < settings.snowflakeCount;
      i++
    ) {

      const flake = document.createElement('span');

      flake.className = 'finale-snowflake';

      flake.textContent =
        settings.snowflakeSymbols[
          i % settings.snowflakeSymbols.length
        ];

      flake.style.color =
        settings.snowflakeColors[
          i % settings.snowflakeColors.length
        ];

      flake.style.left =
        Math.random() * 100 + '%';

      flake.style.fontSize =
        8 + Math.random() * 25 + 'px';

      flake.style.opacity =
        0.35 + Math.random() * 0.65;

      flake.style.animationDuration =
        2.5 + Math.random() * 5 + 's';

      flake.style.animationDelay =
        -Math.random() * 8 + 's';

      flake.style.setProperty(
        '--drift',
        Math.random() * 150 - 75 + 'px'
      );

      snow.appendChild(flake);
    }
  }

  // CHRISTMAS MUSIC

  let audio = null;

  const musicButton = overlay.querySelector(
    '.finale-music'
  );

  const musicURL = safeImage(settings.music);

  if (musicURL) {

    audio = new Audio(musicURL);

    audio.volume = Math.max(
      0,
      Math.min(1, Number(settings.volume) || 0)
    );

    audio.loop = settings.loopMusic === true;

    musicButton.hidden = false;

    audio.addEventListener('play', () => {
      musicButton.textContent = '♫ Pause music';
    });

    audio.addEventListener('pause', () => {
      musicButton.textContent = '♫ Play Christmas music';
    });

    audio.addEventListener('ended', () => {
      musicButton.textContent = '♫ Replay music';
    });

    audio.addEventListener('error', () => {
      musicButton.textContent = 'Music unavailable';
      musicButton.disabled = true;
    });

    musicButton.addEventListener('click', () => {

      if (audio.paused) {

        audio.play().catch(() => {
          musicButton.textContent =
            '♫ Tap to play music';
        });

      } else {

        audio.pause();

      }
    });

    // Attempt autoplay.
    // If blocked, the manual button remains.

    audio.play().catch(() => {
      musicButton.textContent =
        '♫ Tap to play Christmas music';
    });
  }

  // DISMISS CELEBRATION

  const closeButton = overlay.querySelector(
    '.finale-close'
  );

  function closeFinale() {

    if (audio) {
      audio.pause();
      audio.currentTime = 0;
    }

    overlay.remove();

    document.body.style.overflow =
      previousOverflow;

    document.removeEventListener(
      'keydown',
      handleKey
    );

    if (previousFocus &&
        previousFocus.isConnected) {
      previousFocus.focus();
    }
  }

  function handleKey(event) {

    if (event.key === 'Escape') {
      closeFinale();
    }

    if (event.key === 'Tab') {

      const buttons = [
        ...overlay.querySelectorAll('button')
      ].filter(button =>
        !button.hidden && !button.disabled
      );

      const first = buttons[0];
      const last = buttons[buttons.length - 1];

      if (event.shiftKey &&
          document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (
        !event.shiftKey &&
        document.activeElement === last
      ) {
        event.preventDefault();
        first.focus();
      }
    }
  }

  closeButton.addEventListener(
    'click',
    closeFinale
  );

  document.addEventListener(
    'keydown',
    handleKey
  );

  closeButton.focus();
}
