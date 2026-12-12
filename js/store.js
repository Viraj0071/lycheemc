/* ============================================================================
   LYCHEEMC STORE ENGINE (OHOSMP STORE REDESIGN • EXACT LYCHEEMC CATALOG)
   Preserves all LycheeMC ranks, keys, shards, prices, perks, currencies & UPI/UTR
   ============================================================================ */
(function () {
  const STORE_API_BASE = 'https://cosmetics.lycheemc.fun';
  const DISCORD_WEBHOOK_URL = '';
  // Hosted separately on store.lycheemc.fun -> links back to www.lycheemc.fun
  const MAIN_SITE_URL = 'https://www.lycheemc.fun';

  if (MAIN_SITE_URL) {
    const base = MAIN_SITE_URL.replace(/\/+$/, '');
    document.querySelectorAll('[data-main-page]').forEach(el => {
      el.setAttribute('href', `${base}/${el.getAttribute('data-main-page')}`);
    });
  }

  const CURRENCIES = {
    INR: { code: 'INR', symbol: '₹', rate: 1.0, flag: '🇮🇳', name: 'Indian Rupee' },
    USD: { code: 'USD', symbol: '$', rate: 0.012, flag: '🇺🇸', name: 'US Dollar' },
    EUR: { code: 'EUR', symbol: '€', rate: 0.011, flag: '🇪🇺', name: 'Euro' },
    GBP: { code: 'GBP', symbol: '£', rate: 0.0095, flag: '🇬🇧', name: 'British Pound' },
    AED: { code: 'AED', symbol: 'AED ', rate: 0.044, flag: '🇦🇪', name: 'UAE Dirham' },
    CAD: { code: 'CAD', symbol: 'C$', rate: 0.016, flag: '🇨🇦', name: 'Canadian Dollar' }
  };

  // EXACT PRESERVED LYCHEEMC PRODUCT CATALOG
  const RANKS = [
    {
      id: 'rank-premium',
      name: 'PREMIUM Rank',
      priceNum: 49,
      category: 'ranks',
      img: 'public/images/ranks/premium.png',
      desc: 'Permanent starter rank with essential VIP commands, chat color, and bonus claim blocks.',
      perks: ['3 Set Homes', '/hat command', 'White & Blue Chat Glow', 'Premium Kit every 24h', 'Queue Priority Tier 1']
    },
    {
      id: 'rank-ocean',
      name: 'OCEAN Rank',
      priceNum: 99,
      category: 'ranks',
      img: 'public/images/ranks/ocean.png',
      desc: 'Ocean master rank with water breathing perks, extra homes, and crate bonus keys.',
      perks: ['5 Set Homes', '/feed command', 'Ocean Blue Chat Glow', 'Ocean Kit + 1x Matrix Key', 'Permanent Water Breathing']
    },
    {
      id: 'rank-coconut',
      name: 'COCONUT Rank',
      priceNum: 149,
      category: 'ranks',
      img: 'public/images/ranks/coconut.png',
      desc: 'Tropical champion rank with portable crafting, bonus homes, and double claim rate.',
      perks: ['7 Set Homes', '/workbench command', 'Coconut Vine Chat Glow', 'Coconut Armor Kit + 2x Matrix Keys', 'Keep XP on Death (50%)']
    },
    {
      id: 'rank-turtle',
      name: 'TURTLE Rank',
      priceNum: 199,
      category: 'ranks',
      img: 'public/images/ranks/turtle.png',
      desc: 'Heavy shell combat tier with Diamond Prot III armor kit, near command, and Arcane key.',
      perks: ['10 Set Homes', '/near radar command', 'Emerald Turtle Chat Glow', 'Turtle God Kit + 1x Arcane Key', 'Death Chest Protection']
    },
    {
      id: 'rank-lychee-plus',
      name: 'LYCHEE+ Apex Rank',
      priceNum: 249,
      category: 'ranks',
      img: 'public/images/ranks/lychee-plus.png',
      highlight: true,
      desc: 'The ultimate royal apex rank. Flight in claims, full Prot IV Netherite kit, and Monthly key.',
      perks: ['15 Set Homes', '/fly command inside claims', 'Crimson & Gold Royal Glow', 'Lychee+ God Kit + 1x Monthly Key', 'Full Keep Inventory perk']
    }
  ];

  const KEYS = [
    {
      id: 'key-matrix',
      name: 'Matrix Crate Key',
      priceNum: 49,
      category: 'keys',
      img: 'public/images/keys/matrix-key.png',
      reward: '1x Key + 250 Shards',
      desc: 'High-tech mystery crate key unlocking enchanted gear, cosmetic tags, and currency rewards.',
      perks: ['1x Matrix Crate Key', 'Guaranteed +250 Bonus Shards', 'Unlocks Cyber Gear & Glow Tags', 'Instant Delivery to Inventory']
    },
    {
      id: 'key-arcane',
      name: 'Arcane Crate Key',
      priceNum: 99,
      category: 'keys',
      img: 'public/images/keys/arcane-key.png',
      reward: '2x Keys + 600 Shards',
      desc: 'Ancient spellbound crate unlocking mystic artifacts, rare weapons, and boost scrolls.',
      perks: ['2x Arcane Crate Keys', 'Guaranteed +600 Bonus Shards', 'Unlocks Mystic Weapons & Scrolls', 'Instant Delivery to Inventory']
    },
    {
      id: 'key-monthly',
      name: 'Monthly Crate Key',
      priceNum: 199,
      category: 'keys',
      img: 'public/images/keys/monthly-key.png',
      highlight: true,
      reward: '3x Keys + 1,500 Shards',
      desc: 'Exclusive monthly crate unlocking legendary limited-edition tools, armor, and massive shards.',
      perks: ['3x Monthly Crate Keys', 'Guaranteed +1,500 Bonus Shards', 'Unlocks Limited Edition Armor & Tools', 'Instant Delivery to Inventory']
    }
  ];

  const SHARDS = [
    {
      id: 'shards-1k',
      name: '1,000 Shards Pack',
      priceNum: 49,
      category: 'shards',
      img: 'public/images/shards/1k-shards.png',
      reward: '+50 Bonus Shards',
      desc: 'Starter gemstone bundle for auction purchases, trade market deals, and claim expansion.',
      perks: ['1,000 Lychee Shards', '+50 Free Bonus Shards', 'Trade Market Currency', 'Direct In-Game Credit']
    },
    {
      id: 'shards-3k',
      name: '3,000 Shards Pack',
      priceNum: 129,
      category: 'shards',
      img: 'public/images/shards/3k-shards.png',
      reward: '+200 Bonus Shards',
      desc: 'Popular gemstone bundle for buying rare player market goods and unlocking upgrades.',
      perks: ['3,000 Lychee Shards', '+200 Free Bonus Shards', 'Auction House Ready', 'Direct In-Game Credit']
    },
    {
      id: 'shards-5k',
      name: '5,000 Shards Pack',
      priceNum: 199,
      category: 'shards',
      img: 'public/images/shards/5k-shards.png',
      reward: '+500 Bonus Shards',
      desc: 'Generous treasure pack for serious builders and faction leaders wanting quick progression.',
      perks: ['5,000 Lychee Shards', '+500 Free Bonus Shards', 'Economy Booster', 'Direct In-Game Credit']
    },
    {
      id: 'shards-10k',
      name: '10,000 Shards Chest',
      priceNum: 349,
      category: 'shards',
      img: 'public/images/shards/10k-shards.png',
      highlight: true,
      reward: '+1,500 Bonus Shards',
      desc: 'The ultimate royal vault of gemstones with maximum value and complimentary bonus shards.',
      perks: ['10,000 Lychee Shards', '+1,500 Free Bonus Shards', 'Maximum Value Vault', 'Direct In-Game Credit']
    }
  ];

  const ALL_PRODUCTS = [...RANKS, ...KEYS, ...SHARDS];

  const CATEGORIES = {
    ranks: { title: 'Permanent Ranks', items: RANKS },
    keys: { title: 'Crate Keys', items: KEYS },
    shards: { title: 'Lychee Shards', items: SHARDS }
  };

  const state = {
    view: 'home', // 'home' | 'category' | 'login' | 'cart'
    category: 'ranks',
    currency: localStorage.getItem('lycheemc_currency') || 'INR',
    ign: localStorage.getItem('lycheemc_ign') || '',
    edition: localStorage.getItem('lycheemc_edition') || 'java',
    payMethod: 'upi',
    cart: (() => {
      try { return JSON.parse(localStorage.getItem('lycheemc_cart') || '[]'); } catch (_) { return []; }
    })(),
    modalProductId: null,
    activeOrder: null,
    activeGmail: '',
    pollTimer: null
  };

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function formatPrice(inrAmount) {
    const curr = CURRENCIES[state.currency] || CURRENCIES.INR;
    if (curr.code === 'INR') return '₹' + inrAmount;
    return curr.symbol + (inrAmount * curr.rate).toFixed(2);
  }

  function showToast(msg) {
    const el = document.getElementById('storeToast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove('show'), 2500);
  }

  function copyIP() {
    const ip = 'play.lycheemc.fun';
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(ip).then(
        () => showToast('Copied IP: play.lycheemc.fun (Port 20006)'),
        () => showToast('Server IP: play.lycheemc.fun • Port 20006')
      );
    } else {
      showToast('Server IP: play.lycheemc.fun • Port 20006');
    }
  }

  function saveCart() {
    try { localStorage.setItem('lycheemc_cart', JSON.stringify(state.cart)); } catch (_) {}
  }

  function updateHeader() {
    const loginLabel = document.getElementById('headerLoginLabel');
    if (loginLabel) loginLabel.textContent = state.ign ? state.ign : 'Login';

    const countEl = document.getElementById('headerCartCount');
    const totalCount = state.cart.reduce((s, i) => s + i.qty, 0);
    if (countEl) {
      countEl.textContent = totalCount;
      countEl.style.display = totalCount > 0 ? 'grid' : 'none';
    }
  }

  function setView(view, categoryKey) {
    state.view = view;
    if (categoryKey && CATEGORIES[categoryKey]) state.category = categoryKey;
    renderStore();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function addToCart(productId) {
    const p = ALL_PRODUCTS.find(x => x.id === productId);
    if (!p) return;
    const existing = state.cart.find(i => i.id === p.id);
    if (existing) existing.qty += 1;
    else state.cart.push({ id: p.id, name: p.name, price: p.priceNum, img: p.img, qty: 1 });
    saveCart();
    updateHeader();
    showToast(`Added ${p.name} to cart!`);
    if (state.view === 'cart') renderStore();
  }

  function openPackageModal(productId) {
    const p = ALL_PRODUCTS.find(x => x.id === productId);
    if (!p) return;
    state.modalProductId = p.id;
    document.getElementById('pkgModalTitle').textContent = p.name;
    document.getElementById('pkgModalBody').innerHTML = `
      <div style="display:flex; gap:18px; align-items:center; flex-wrap:wrap;">
        <img src="${esc(p.img)}" alt="${esc(p.name)}" style="width:110px; height:110px; object-fit:contain; background:var(--block-light); border-radius:10px; padding:10px;">
        <div style="flex:1; min-width:200px;">
          ${p.highlight ? '<span class="sale-tag" style="margin-bottom:8px;">Best Value</span>' : (p.reward ? `<span class="sale-tag" style="margin-bottom:8px;">${esc(p.reward)}</span>` : '')}
          <p style="color:#FFFFFF; font-size:0.98rem; line-height:1.6;">${esc(p.desc)}</p>
        </div>
      </div>
      <ul class="perks-ul">
        ${(p.perks || []).map(perk => `<li>${esc(perk)}</li>`).join('')}
      </ul>
      ${p.category === 'ranks' ? '<p style="font-size:0.85rem; color:var(--secondary-color); font-weight:600; margin-top:4px;">This rank is permanent.</p>' : ''}
    `;
    document.getElementById('pkgModalPrice').textContent = formatPrice(p.priceNum);
    document.getElementById('packageInfoModal').classList.add('open');
  }

  function clearCheckoutPoll() {
    if (state.pollTimer) {
      clearInterval(state.pollTimer);
      state.pollTimer = null;
    }
  }

  function openCheckoutModal() {
    if (!state.cart.length) {
      showToast('Your cart is empty!');
      return;
    }
    if (!state.ign) {
      showToast('Please log in with your Minecraft IGN first.');
      setView('login');
      return;
    }

    clearCheckoutPoll();
    state.activeOrder = null;
    const total = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
    document.getElementById('payIgnInput').value = state.ign;
    document.getElementById('payEditionLabel').textContent = `${state.edition === 'bedrock' ? 'Bedrock / PE' : 'Java Edition'} • play.lycheemc.fun`;
    document.getElementById('payTotalDisplay').textContent = state.currency === 'INR' ? `₹${total}` : `${formatPrice(total)} (~₹${total} INR)`;
    document.getElementById('paySubmitBtn').disabled = false;
    document.getElementById('paySubmitBtn').textContent = `Generate UPI QR (${formatPrice(total)})`;
    document.getElementById('payUpiUtr').value = '';
    document.getElementById('payStepDetails').style.display = 'block';
    document.getElementById('payStepQr').style.display = 'none';
    const statusBox = document.getElementById('payStatusBox');
    if (statusBox) {
      statusBox.style.color = '#fde047';
      statusBox.textContent = 'Waiting for FamPay UPI payment...';
    }
    document.getElementById('checkoutPaymentModal').classList.add('open');
  }

  async function processPayment(e) {
    e.preventDefault();
    const ign = document.getElementById('payIgnInput').value.trim();
    const gmail = document.getElementById('payGmailInput').value.trim();
    if (!ign || !gmail) {
      showToast('Please enter your Minecraft IGN and Gmail address.');
      return;
    }
    if (!/^[A-Za-z0-9_.]{2,16}$/.test(ign)) {
      showToast('Enter a valid Minecraft IGN (2-16 characters).');
      return;
    }

    state.ign = ign;
    state.activeGmail = gmail;
    localStorage.setItem('lycheemc_ign', ign);
    updateHeader();

    const btn = document.getElementById('paySubmitBtn');
    btn.disabled = true;
    btn.textContent = 'Creating order...';

    try {
      const resp = await fetch(`${STORE_API_BASE}/api/mcstore/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ign,
          edition: state.edition,
          email: gmail,
          items: state.cart.map(i => ({ id: i.id, qty: i.qty }))
        })
      });
      const data = await resp.json();
      if (!resp.ok || !data.order) {
        showToast(data.error || 'Could not create order. Please try again.');
        btn.disabled = false;
        btn.textContent = 'Generate UPI QR →';
        return;
      }

      state.activeOrder = data.order;
      document.getElementById('payUpiScanAmount').textContent = `₹${data.order.payAmountStr}`;
      document.getElementById('payOrderRef').textContent = data.order.orderId;
      document.getElementById('payStepDetails').style.display = 'none';
      document.getElementById('payStepQr').style.display = 'block';
      clearCheckoutPoll();
      state.pollTimer = setInterval(pollMcOrder, 2500);
    } catch (err) {
      showToast('Store verification server temporarily unreachable. Try again in a moment.');
      btn.disabled = false;
      btn.textContent = 'Generate UPI QR →';
    }
  }

  async function submitMcUtr() {
    if (!state.activeOrder) return;
    const utr = document.getElementById('payUpiUtr').value.replace(/\s+/g, '');
    const statusBox = document.getElementById('payStatusBox');
    if (!/^\d{12}$/.test(utr)) {
      statusBox.style.color = '#f87171';
      statusBox.textContent = 'UTR must be a valid 12-digit numeric UPI reference number.';
      return;
    }
    try {
      const resp = await fetch(`${STORE_API_BASE}/api/mcstore/orders/${encodeURIComponent(state.activeOrder.orderId)}/submit-utr`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ utr })
      });
      const data = await resp.json();
      if (!resp.ok) {
        statusBox.style.color = '#f87171';
        statusBox.textContent = data.error || 'UTR submission failed.';
        return;
      }
      updateMcOrderUi(data.order);
    } catch (_) {
      statusBox.style.color = '#f87171';
      statusBox.textContent = 'Could not reach verification server.';
    }
  }

  async function pollMcOrder() {
    if (!state.activeOrder) return;
    try {
      const resp = await fetch(`${STORE_API_BASE}/api/mcstore/orders/${encodeURIComponent(state.activeOrder.orderId)}`);
      if (!resp.ok) return;
      const data = await resp.json();
      if (data.order) updateMcOrderUi(data.order);
    } catch (_) {}
  }

  function updateMcOrderUi(order) {
    state.activeOrder = order;
    const statusBox = document.getElementById('payStatusBox');
    if (!statusBox) return;

    if (order.status === 'REJECTED') {
      clearCheckoutPoll();
      statusBox.style.color = '#f87171';
      statusBox.textContent = 'Order rejected. Verify your UTR or contact Discord support.';
      return;
    }

    if (order.status === 'PENDING_VERIFICATION') {
      statusBox.style.color = '#fde047';
      statusBox.textContent = `UTR ${order.utr} received! Waiting for FamPay push or Admin verification...`;
      return;
    }

    if (order.status === 'PAID') {
      if (state.cart.length > 0) {
        state.cart = [];
        saveCart();
        updateHeader();
        renderStore();
      }
      statusBox.style.color = '#4ade80';
      if (order.deliveryStatus === 'DELIVERED') {
        clearCheckoutPoll();
        statusBox.textContent = `Verified & Delivered in-game to ${order.ign}!`;
        document.getElementById('checkoutPaymentModal').classList.remove('open');
        document.getElementById('successModalTitle').textContent = 'Delivered In-Game!';
        document.getElementById('successModalSub').innerHTML = `Your rewards have been delivered to <strong>${esc(order.ign)}</strong> on <strong>play.lycheemc.fun</strong>!`;
        document.getElementById('successIgn').textContent = order.ign;
        document.getElementById('successGmail').textContent = state.activeGmail || '-';
        document.getElementById('successMethod').textContent = order.orderId;
        document.getElementById('successUtr').textContent = `DELIVERED (${order.verifiedBy || 'verified'})`;
        document.getElementById('successTotal').textContent = `₹${order.payAmountStr}`;
        document.getElementById('successModal').classList.add('open');
      } else if (order.deliveryStatus === 'FAILED') {
        statusBox.style.color = '#fb923c';
        statusBox.textContent = `Payment Verified! Delivery note: ${order.deliveryNote || 'Retrying shortly...'}`;
      } else {
        statusBox.textContent = `Payment Verified (${order.verifiedBy})! ${order.deliveryNote || `Delivering to ${order.ign} on play.lycheemc.fun...`}`;
      }
    }
  }

  function renderHomeView() {
    return `
      <div class="grid-row category-grid">
        <div class="col-4">
          <button type="button" class="category-button" data-open-cat="ranks">
            <div class="category-eclipse"></div>
            <div class="category-content">
              <h2>Permanent<br>Ranks</h2>
              <p>Click to view</p>
            </div>
            <div class="category-image-container">
              <img src="public/images/ranks/lychee-plus.png" alt="Permanent Ranks" class="category-img">
            </div>
          </button>
        </div>

        <div class="col-4">
          <button type="button" class="category-button" data-open-cat="keys">
            <div class="category-eclipse"></div>
            <div class="category-content">
              <h2>Crate<br>Keys</h2>
              <p>Click to view</p>
            </div>
            <div class="category-image-container">
              <img src="public/images/keys/monthly-key.png" alt="Crate Keys" class="category-img">
            </div>
          </button>
        </div>

        <div class="col-4">
          <button type="button" class="category-button" data-open-cat="shards">
            <div class="category-eclipse"></div>
            <div class="category-content">
              <h2>Lychee<br>Shards</h2>
              <p>Click to view</p>
            </div>
            <div class="category-image-container">
              <img src="public/images/shards/10k-shards.png" alt="Lychee Shards" class="category-img">
            </div>
          </button>
        </div>
      </div>

      <div class="grid-row" style="margin-top:2rem;">
        <div class="col-6">
          <div class="textbox-block">
            <div class="textbox-accent-block"></div>
            <div class="textbox-content">
              <div class="textbox-icon-bg">#</div>
              <h3 class="text-title">Information</h3>
              <p class="text-desc" style="margin-top:12px;">
                Welcome to the official LycheeMC Store! Connect on <strong>play.lycheemc.fun</strong> (Port <strong>20006</strong>) for Java &amp; Bedrock 1.21+. Ranks, Crate Keys, and Shards synchronize to your IGN upon verification. Need pre-purchase help? Reach out on <a href="https://discord.gg/tW4gKD4Brv" target="_blank" rel="noopener noreferrer" style="color:var(--secondary-color); text-decoration:underline;">Discord</a>.
              </p>
            </div>
          </div>
        </div>

        <div class="col-6">
          <div class="textbox-block">
            <div class="textbox-accent-block"></div>
            <div class="textbox-content">
              <div class="textbox-icon-bg">#</div>
              <h3 class="text-title">Refund &amp; Privacy</h3>
              <p class="text-desc" style="margin-top:12px;">
                All virtual ranks, keys, and shards are digital goods and non-refundable once delivered. Duplicate transactions are resolved within 48h via Discord billing tickets. Unauthorized chargebacks result in a permanent network ban.
              </p>
              <div class="textbox-actions" style="margin-top:16px;">
                <button type="button" class="secondary-button" id="openRefundPolicyBtn">View Refund Policy</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderCategoryView() {
    const cat = CATEGORIES[state.category] || CATEGORIES.ranks;
    return `
      <div class="category-toolbar">
        <button type="button" class="primary-button" id="backStoreHomeBtn">&larr; Store Home</button>
        <div class="cat-tab-pills">
          ${Object.entries(CATEGORIES).map(([k, v]) => `
            <button type="button" class="cat-tab-pill ${k === state.category ? 'active' : ''}" data-open-cat="${k}">${esc(v.title)}</button>
          `).join('')}
        </div>
      </div>

      <div class="grid-row">
        ${cat.items.map(p => `
          <div class="col-6">
            <article class="grid-package-block">
              <div class="grid-eclipse"></div>
              <div class="grid-image-container">
                <img src="${esc(p.img)}" alt="${esc(p.name)}" class="grid-image">
              </div>
              <div class="grid-content">
                ${p.highlight ? '<span class="sale-tag">Best Value</span>' : (p.reward ? `<span class="sale-tag">${esc(p.reward)}</span>` : '')}
                <h2 class="grid-title">${esc(p.name)}</h2>
                <div class="grid-price">${esc(formatPrice(p.priceNum))}</div>
                <div class="grid-buttons">
                  <button type="button" class="primary-button" data-pkg-info="${p.id}" aria-label="View details for ${esc(p.name)}">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm1 15h-2v-6h2zm0-8h-2V7h2z"/></svg>
                  </button>
                  <button type="button" class="secondary-button" data-pkg-add="${p.id}" aria-label="Add ${esc(p.name)} to cart">
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
                  </button>
                </div>
              </div>
            </article>
          </div>
        `).join('')}
      </div>
    `;
  }

  function renderLoginView() {
    return `
      <div class="login-page-block">
        <div class="textbox-accent-block"></div>
        <div class="login-page-content">
          <h2 class="text-header">PLEASE LOG IN</h2>
          <p class="text-desc" style="max-width:520px;">
            Enter your Minecraft username so your Permanent Ranks, Crate Keys, and Shards are delivered directly on <strong>play.lycheemc.fun</strong>.
          </p>

          <div class="login-platform-toggle">
            <button type="button" class="platform-btn ${state.edition === 'java' ? 'active' : ''}" data-edition="java">Java Edition</button>
            <button type="button" class="platform-btn ${state.edition === 'bedrock' ? 'active' : ''}" data-edition="bedrock">Bedrock / PE</button>
          </div>

          <form class="login-form" id="storeLoginForm">
            <input type="text" class="login-input" id="storeLoginInput" value="${esc(state.ign)}" placeholder="${state.edition === 'bedrock' ? 'Enter Bedrock Gamertag (e.g. .Steve)' : 'Enter Minecraft IGN (e.g. SYUKA1x)'}" required>
            <button type="submit" class="primary-button">Login</button>
          </form>

          <button type="button" class="nav-util-link" id="backStoreHomeBtn" style="background:none; border:none; cursor:pointer;">&larr; Back to Store Categories</button>
        </div>
      </div>
    `;
  }

  function renderCartView() {
    const total = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
    return `
      <div class="checkout-page-block">
        <div class="textbox-accent-block"></div>
        <div class="checkout-header-row">
          <div>
            <h2 class="text-header" style="font-size:1.7rem;">Shopping Cart</h2>
            <p style="font-size:0.9rem; color:var(--text-secondary);">Logged in as <strong style="color:var(--secondary-color);">${esc(state.ign || 'Guest')}</strong> (${state.edition.toUpperCase()})</p>
          </div>
          <div class="checkout-total-green">${esc(formatPrice(total))}</div>
        </div>

        ${state.cart.length ? state.cart.map(item => `
          <div class="checkout-package-row">
            <div style="display:flex; align-items:center; gap:14px; min-width:220px;">
              <img src="${esc(item.img)}" alt="${esc(item.name)}" style="width:52px; height:52px; object-fit:contain; background:var(--block-light); border-radius:8px; padding:5px;">
              <div>
                <div style="font-weight:700; font-size:1rem;">${esc(item.name)}</div>
                <div style="font-size:0.85rem; color:var(--primary-color); font-weight:600;">${esc(formatPrice(item.price))} each</div>
              </div>
            </div>

            <div style="display:flex; align-items:center; gap:12px;">
              <div class="qty-stepper">
                <button type="button" data-qty-minus="${item.id}">-</button>
                <span style="font-weight:700; min-width:20px; text-align:center;">${item.qty}</span>
                <button type="button" data-qty-plus="${item.id}">+</button>
              </div>
              <div style="font-weight:700; min-width:75px; text-align:right;">${esc(formatPrice(item.price * item.qty))}</div>
              <button type="button" class="sq-action-btn" style="background:var(--primary-color); color:var(--icon-primary);" data-pkg-info="${item.id}" title="Package info">i</button>
              <button type="button" class="sq-action-btn" style="background:var(--negative); color:var(--negative-text);" data-qty-remove="${item.id}" title="Remove">&times;</button>
            </div>
          </div>
        `).join('') : `
          <div style="text-align:center; padding:3rem 1rem;">
            <p class="text-title">Your cart is empty</p>
            <p class="text-desc">Pick a Permanent Rank, Crate Key, or Shards Pack to get started.</p>
          </div>
        `}

        <div class="checkout-footer-row">
          <button type="button" class="secondary-button" id="backStoreHomeBtn">Continue Shopping</button>
          <button type="button" class="primary-button" id="proceedCheckoutBtn" ${state.cart.length ? '' : 'disabled'}>Checkout &rarr;</button>
        </div>
      </div>
    `;
  }

  function renderStore() {
    const mount = document.getElementById('storeViewMount');
    if (!mount) return;
    if (state.view === 'category') mount.innerHTML = renderCategoryView();
    else if (state.view === 'login') mount.innerHTML = renderLoginView();
    else if (state.view === 'cart') mount.innerHTML = renderCartView();
    else mount.innerHTML = renderHomeView();

    updateHeader();
    bindViewEvents();
  }

  function bindViewEvents() {
    document.querySelectorAll('[data-open-cat]').forEach(el => {
      el.addEventListener('click', () => setView('category', el.getAttribute('data-open-cat')));
    });
    document.getElementById('backStoreHomeBtn')?.addEventListener('click', () => setView('home'));
    document.getElementById('openRefundPolicyBtn')?.addEventListener('click', () => {
      document.getElementById('refundPolicyModal').classList.add('open');
    });

    document.querySelectorAll('[data-pkg-info]').forEach(btn => {
      btn.addEventListener('click', () => openPackageModal(btn.getAttribute('data-pkg-info')));
    });
    document.querySelectorAll('[data-pkg-add]').forEach(btn => {
      btn.addEventListener('click', () => addToCart(btn.getAttribute('data-pkg-add')));
    });

    document.querySelectorAll('[data-edition]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.edition = btn.getAttribute('data-edition');
        localStorage.setItem('lycheemc_edition', state.edition);
        renderStore();
      });
    });

    document.getElementById('storeLoginForm')?.addEventListener('submit', e => {
      e.preventDefault();
      const val = document.getElementById('storeLoginInput').value.trim();
      if (!val) return;
      state.ign = val;
      localStorage.setItem('lycheemc_ign', val);
      showToast(`Logged in as ${val}!`);
      setView('home');
    });

    document.querySelectorAll('[data-qty-minus]').forEach(btn => {
      btn.addEventListener('click', () => {
        const item = state.cart.find(i => i.id === btn.getAttribute('data-qty-minus'));
        if (!item) return;
        item.qty -= 1;
        if (item.qty <= 0) state.cart = state.cart.filter(i => i.id !== item.id);
        saveCart(); renderStore();
      });
    });
    document.querySelectorAll('[data-qty-plus]').forEach(btn => {
      btn.addEventListener('click', () => {
        const item = state.cart.find(i => i.id === btn.getAttribute('data-qty-plus'));
        if (!item) return;
        item.qty += 1;
        saveCart(); renderStore();
      });
    });
    document.querySelectorAll('[data-qty-remove]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.cart = state.cart.filter(i => i.id !== btn.getAttribute('data-qty-remove'));
        saveCart(); renderStore();
      });
    });
    document.getElementById('proceedCheckoutBtn')?.addEventListener('click', openCheckoutModal);
  }

  // Global header & modal wiring
  document.getElementById('headerCopyIpBtn')?.addEventListener('click', copyIP);
  document.getElementById('footerCopyIpBtn')?.addEventListener('click', copyIP);
  document.getElementById('headerLoginBtn')?.addEventListener('click', () => setView('login'));
  document.getElementById('headerCartBtn')?.addEventListener('click', () => setView('cart'));

  const currSelect = document.getElementById('storeCurrencySelect');
  if (currSelect) {
    currSelect.value = state.currency;
    currSelect.addEventListener('change', e => {
      state.currency = e.target.value;
      localStorage.setItem('lycheemc_currency', state.currency);
      showToast(`Currency switched to ${CURRENCIES[state.currency]?.name || state.currency}`);
      renderStore();
    });
  }

  document.getElementById('pkgModalCloseBtn')?.addEventListener('click', () => {
    document.getElementById('packageInfoModal').classList.remove('open');
  });
  document.getElementById('pkgModalAddBtn')?.addEventListener('click', () => {
    if (state.modalProductId) addToCart(state.modalProductId);
    document.getElementById('packageInfoModal').classList.remove('open');
  });
  document.getElementById('refundCloseBtn')?.addEventListener('click', () => {
    document.getElementById('refundPolicyModal').classList.remove('open');
  });
  document.getElementById('checkoutCloseBtn')?.addEventListener('click', () => {
    clearCheckoutPoll();
    document.getElementById('checkoutPaymentModal').classList.remove('open');
  });
  document.getElementById('payBackBtn')?.addEventListener('click', () => {
    clearCheckoutPoll();
    document.getElementById('payStepQr').style.display = 'none';
    document.getElementById('payStepDetails').style.display = 'block';
    const btn = document.getElementById('paySubmitBtn');
    if (btn) {
      btn.disabled = false;
      const total = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
      btn.textContent = `Generate UPI QR (${formatPrice(total)})`;
    }
  });
  document.getElementById('btnVerifyUtr')?.addEventListener('click', submitMcUtr);
  document.getElementById('successCloseBtn')?.addEventListener('click', () => {
    clearCheckoutPoll();
    document.getElementById('successModal').classList.remove('open');
  });

  document.getElementById('checkoutPaymentForm')?.addEventListener('submit', processPayment);

  renderStore();
})();
