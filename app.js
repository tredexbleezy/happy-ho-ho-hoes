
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

    // Retrieve fresh group progress.

    const result = await db.rpc(
      'get_dashboard',
      { p_token: TOKEN }
    );

    if (!result.error && result.data) {
      dashboard = result.data;
    }

    showToast(
      nextStatus
        ? '🎀 Contribution saved!'
        : 'Contribution unchecked.'
    );

  } catch (error) {

    console.error(error.message);

    showToast(
      'Could not save. Please try again!'
    );

  } finally {

    saving = false;
    renderDashboard();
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
