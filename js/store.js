/* ============================================================================
   GLOWCRYSTAL STORE ENGINE (OHOSMP STORE REDESIGN • EXACT GLOWCRYSTAL CATALOG)
   Preserves all GlowCrystal ranks, keys, shards, prices, perks, currencies & UPI/UTR
   ============================================================================ */
(function () {
  const STORE_API_BASE = 'https://cosmetics.glowcrystal.fun';
  const DISCORD_WEBHOOK_URL = '';
  // Hosted separately on store.glowcrystal.fun -> links back to www.glowcrystal.fun
  const MAIN_SITE_URL = 'https://www.glowcrystal.fun';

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

  // EXACT PRESERVED GLOWCRYSTAL PRODUCT CATALOG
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
      id: 'rank-glowcrystal-plus',
      name: 'GLOWCRYSTAL+ Apex Rank',
      priceNum: 249,
      category: 'ranks',
      img: 'public/images/ranks/lychee-plus.png',
      highlight: true,
      desc: 'The ultimate royal apex rank. Flight in claims, full Prot IV Netherite kit, and Monthly key.',
      perks: ['15 Set Homes', '/fly command inside claims', 'Crimson & Gold Royal Glow', 'GlowCrystal+ God Kit + 1x Monthly Key', 'Full Keep Inventory perk']
    }
  ];

  const KEYS = [
    {
      id: 'key-matrix',
      name: 'Matrix Crate Key',
      priceNum: 49,
      category: 'keys',
      img: 'public/images/keys/matrix-key.png',
      reward: '5x Keys + 250 Shards',
      desc: 'High-tech mystery crate key unlocking enchanted gear, cosmetic tags, and currency rewards.',
      perks: ['5x Matrix Crate Keys', 'Guaranteed +250 Bonus Shards', 'Unlocks Cyber Gear & Glow Tags', 'Instant Delivery to Inventory']
    },
    {
      id: 'key-arcane',
      name: 'Arcane Crate Key',
      priceNum: 99,
      category: 'keys',
      img: 'public/images/keys/arcane-key.png',
      reward: '5x Keys + 600 Shards',
      desc: 'Ancient spellbound crate unlocking mystic artifacts, rare weapons, and boost scrolls.',
      perks: ['5x Arcane Crate Keys', 'Guaranteed +600 Bonus Shards', 'Unlocks Mystic Weapons & Scrolls', 'Instant Delivery to Inventory']
    },
    {
      id: 'key-monthly',
      name: 'Monthly Crate Key',
      priceNum: 199,
      category: 'keys',
      img: 'public/images/keys/monthly-key.png',
      highlight: true,
      reward: '5x Keys + 1,500 Shards',
      desc: 'Exclusive monthly crate unlocking legendary limited-edition tools, armor, and massive shards.',
      perks: ['5x Monthly Crate Keys', 'Guaranteed +1,500 Bonus Shards', 'Unlocks Limited Edition Armor & Tools', 'Instant Delivery to Inventory']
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
      perks: ['1,000 GlowCrystal Shards', '+50 Free Bonus Shards', 'Trade Market Currency', 'Direct In-Game Credit']
    },
    {
      id: 'shards-3k',
      name: '3,000 Shards Pack',
      priceNum: 129,
      category: 'shards',
      img: 'public/images/shards/3k-shards.png',
      reward: '+200 Bonus Shards',
      desc: 'Popular gemstone bundle for buying rare player market goods and unlocking upgrades.',
      perks: ['3,000 GlowCrystal Shards', '+200 Free Bonus Shards', 'Auction House Ready', 'Direct In-Game Credit']
    },
    {
      id: 'shards-5k',
      name: '5,000 Shards Pack',
      priceNum: 199,
      category: 'shards',
      img: 'public/images/shards/5k-shards.png',
      reward: '+500 Bonus Shards',
      desc: 'Generous treasure pack for serious builders and faction leaders wanting quick progression.',
      perks: ['5,000 GlowCrystal Shards', '+500 Free Bonus Shards', 'Economy Booster', 'Direct In-Game Credit']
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
      perks: ['10,000 GlowCrystal Shards', '+1,500 Free Bonus Shards', 'Maximum Value Vault', 'Direct In-Game Credit']
    }
  ];

  const ALL_PRODUCTS = [...RANKS, ...KEYS, ...SHARDS];

  const CATEGORIES = {
    ranks: { title: 'Permanent Ranks', items: RANKS },
    keys: { title: 'Crate Keys', items: KEYS },
    shards: { title: 'GlowCrystal Shards', items: SHARDS }
  };

  const isOwnerUrl = new URLSearchParams(window.location.search).has('owner');

  const state = {
    view: isOwnerUrl ? 'owner' : 'home', // 'home' | 'category' | 'login' | 'cart' | 'owner'
    category: 'ranks',
    currency: localStorage.getItem('glowcrystal_currency') || 'INR',
    ign: localStorage.getItem('glowcrystal_ign') || '',
    edition: localStorage.getItem('glowcrystal_edition') || 'java',
    payMethod: 'upi',
    cart: (() => {
      try { return JSON.parse(localStorage.getItem('glowcrystal_cart') || '[]'); } catch (_) { return []; }
    })(),
    modalProductId: null,
    activeOrder: null,
    activeGmail: '',
    coupon: null,
    razorpayEnabled: false,
    pollTimer: null,
    ownerKey: sessionStorage.getItem('glowcrystal_owner_key') || '',
    ownerData: null,
    ownerError: '',
    ownerLoading: false,
    ownerFilter: 'PENDING',
    ownerTab: 'orders'
  };

  async function syncRemoteCatalog() {
    try {
      const resp = await fetch(`${STORE_API_BASE}/api/mcstore/catalog`);
      if (!resp.ok) return;
      const data = await resp.json();
      state.razorpayEnabled = Boolean(data.razorpayEnabled);
      if (Array.isArray(data.items)) {
        const map = new Map(data.items.map(i => [i.id, i]));
        for (const p of ALL_PRODUCTS) {
          const remote = map.get(p.id);
          if (!remote) continue;
          p.priceNum = Number(remote.effectivePriceInr || remote.priceInr || p.priceNum);
          if (remote.reward) p.reward = remote.reward;
          if (remote.desc) p.desc = remote.desc;
          if (remote.salePercent > 0) p.badgeText = `${remote.salePercent}% OFF`;
        }
        renderStore();
      }
    } catch (_) {}
  }

  function getDiscountedTotal() {
    const raw = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
    if (state.coupon && state.coupon.percent > 0) {
      return Math.max(1, Math.round(raw * (100 - state.coupon.percent) / 100));
    }
    return raw;
  }

  function refreshCheckoutTotals() {
    const total = getDiscountedTotal();
    const totalEl = document.getElementById('payTotalDisplay');
    const btnEl = document.getElementById('paySubmitBtn');
    const noteEl = document.getElementById('payMethodNote');
    document.querySelectorAll('[data-pay-method]').forEach(b => {
      b.classList.toggle('active', b.getAttribute('data-pay-method') === state.payMethod);
    });
    if (noteEl) {
      if (state.payMethod === 'card') {
        noteEl.textContent = state.razorpayEnabled
          ? 'Pay securely with Visa, Mastercard, RuPay, or International Cards via Razorpay (Instant Auto-Verify).'
          : 'Card gateway (Razorpay) is not configured yet in ?owner. Switch to UPI / FamPay QR or add Razorpay keys in ?owner.';
        noteEl.style.color = state.razorpayEnabled ? '#93c5fd' : '#fca5a5';
      } else {
        noteEl.textContent = 'Pay via any UPI app (FamPay, GPay, PhonePe, Paytm) with instant auto-verify.';
        noteEl.style.color = 'var(--text-secondary)';
      }
    }
    if (totalEl) totalEl.textContent = state.currency === 'INR' ? `₹${total}` : `${formatPrice(total)} (~₹${total} INR)`;
    if (btnEl && !btnEl.disabled) {
      if (state.payMethod === 'card') {
        btnEl.textContent = `Pay with Card (${formatPrice(total)}) →`;
      } else {
        btnEl.textContent = state.razorpayEnabled
          ? `Pay Instantly (${formatPrice(total)}) →`
          : `Generate UPI QR (${formatPrice(total)})`;
      }
    }
  }

  const BUILTIN_PROMOS = {
    CHRISTMAS25: 25
  };

  async function applyCoupon(codeOverride) {
    const payInput = document.getElementById('payCouponInput');
    const cartInput = document.getElementById('cartCouponInput');
    const statusEl = document.getElementById('payCouponStatus');
    const rawCode = typeof codeOverride === 'string'
      ? codeOverride
      : ((payInput && document.getElementById('checkoutPaymentModal')?.classList.contains('open') ? payInput.value : (cartInput ? cartInput.value : payInput?.value)) || '');
    const code = rawCode.trim().toUpperCase();
    if (payInput) payInput.value = code;
    if (cartInput) cartInput.value = code;
    if (!code) {
      state.coupon = null;
      if (statusEl) statusEl.style.display = 'none';
      refreshCheckoutTotals();
      if (state.view === 'cart') renderStore();
      return;
    }
    try {
      const resp = await fetch(`${STORE_API_BASE}/api/mcstore/coupons/validate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code })
      });
      const data = await resp.json().catch(() => ({}));
      if (!resp.ok || !data.ok) {
        if (BUILTIN_PROMOS[code]) {
          state.coupon = { code, percent: BUILTIN_PROMOS[code] };
          if (statusEl) {
            statusEl.style.display = 'block';
            statusEl.style.color = '#4ade80';
            statusEl.textContent = `Promo ${code} applied: ${BUILTIN_PROMOS[code]}% OFF!`;
          }
          showToast(`Promo ${code} applied (${BUILTIN_PROMOS[code]}% OFF)!`);
          refreshCheckoutTotals();
          if (state.view === 'cart') renderStore();
          return;
        }
        state.coupon = null;
        if (statusEl) {
          statusEl.style.display = 'block';
          statusEl.style.color = '#f87171';
          statusEl.textContent = data.error || 'Invalid promo code.';
        }
        showToast(data.error || 'Invalid promo code.');
        refreshCheckoutTotals();
        if (state.view === 'cart') renderStore();
        return;
      }
      state.coupon = { code: data.code, percent: data.percent };
      if (statusEl) {
        statusEl.style.display = 'block';
        statusEl.style.color = '#4ade80';
        statusEl.textContent = `Promo ${data.code} applied: ${data.percent}% OFF!`;
      }
      showToast(`Promo ${data.code} applied (${data.percent}% OFF)!`);
      refreshCheckoutTotals();
      if (state.view === 'cart') renderStore();
    } catch (_) {
      if (BUILTIN_PROMOS[code]) {
        state.coupon = { code, percent: BUILTIN_PROMOS[code] };
        if (statusEl) {
          statusEl.style.display = 'block';
          statusEl.style.color = '#4ade80';
          statusEl.textContent = `Promo ${code} applied: ${BUILTIN_PROMOS[code]}% OFF!`;
        }
        showToast(`Promo ${code} applied (${BUILTIN_PROMOS[code]}% OFF)!`);
        refreshCheckoutTotals();
        if (state.view === 'cart') renderStore();
      } else {
        showToast('Could not validate promo code right now.');
      }
    }
  }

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
    const ip = 'play.glowcrystal.fun';
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(ip).then(
        () => showToast('Copied IP: play.glowcrystal.fun (Port 19132)'),
        () => showToast('Server IP: play.glowcrystal.fun • Port 19132')
      );
    } else {
      showToast('Server IP: play.glowcrystal.fun • Port 19132');
    }
  }

  function saveCart() {
    try { localStorage.setItem('glowcrystal_cart', JSON.stringify(state.cart)); } catch (_) {}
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
    document.getElementById('payIgnInput').value = state.ign;
    const giftEl = document.getElementById('payGiftIgnInput');
    if (giftEl) giftEl.value = '';
    const cpEl = document.getElementById('payCouponInput');
    const cpSt = document.getElementById('payCouponStatus');
    if (state.coupon && state.coupon.code) {
      if (cpEl) cpEl.value = state.coupon.code;
      if (cpSt) {
        cpSt.style.display = 'block';
        cpSt.style.color = '#4ade80';
        cpSt.textContent = `Promo ${state.coupon.code} applied: ${state.coupon.percent}% OFF!`;
      }
    } else {
      if (cpEl) cpEl.value = '';
      if (cpSt) cpSt.style.display = 'none';
    }
    document.getElementById('payEditionLabel').textContent = `${state.edition === 'bedrock' ? 'Bedrock / PE' : 'Java Edition'} • play.glowcrystal.fun`;
    document.getElementById('paySubmitBtn').disabled = false;
    refreshCheckoutTotals();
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
    const giftTo = (document.getElementById('payGiftIgnInput')?.value || '').trim();
    const gmail = document.getElementById('payGmailInput').value.trim();
    if (!ign || !gmail) {
      showToast('Please enter your Minecraft IGN and Gmail address.');
      return;
    }
    if (!/^[A-Za-z0-9_.]{2,16}$/.test(ign)) {
      showToast('Enter a valid Minecraft IGN (2-16 characters).');
      return;
    }
    if (giftTo && !/^[A-Za-z0-9_.]{2,16}$/.test(giftTo)) {
      showToast('Enter a valid recipient Minecraft IGN (2-16 characters).');
      return;
    }

    state.ign = ign;
    state.activeGmail = gmail;
    localStorage.setItem('glowcrystal_ign', ign);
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
          giftTo: giftTo || undefined,
          couponCode: state.coupon ? state.coupon.code : undefined,
          edition: state.edition,
          email: gmail,
          items: state.cart.map(i => ({ id: i.id, qty: i.qty }))
        })
      });
      const data = await resp.json();
      if (!resp.ok || !data.order) {
        showToast(data.error || 'Could not create order. Please try again.');
        btn.disabled = false;
        refreshCheckoutTotals();
        return;
      }

      state.activeOrder = data.order;
      if (state.payMethod === 'card' && (!data.razorpay || typeof window.Razorpay !== 'function')) {
        showToast('Card payments require Razorpay keys in ?owner -> Card Gateway. Switching to UPI QR.');
        state.payMethod = 'upi';
        refreshCheckoutTotals();
      }
      if ((state.payMethod === 'card' || data.razorpay) && data.razorpay && typeof window.Razorpay === 'function') {
        const rz = new window.Razorpay({
          key: data.razorpay.keyId,
          amount: data.razorpay.amountPaise,
          currency: 'INR',
          name: 'GlowCrystal Store',
          description: `Order ${data.order.orderId} for ${data.order.ign}`,
          order_id: data.razorpay.orderId,
          prefill: { email: gmail },
          theme: { color: '#ef4444' },
          handler: async function (rzResp) {
            try {
              const vResp = await fetch(`${STORE_API_BASE}/api/mcstore/orders/${encodeURIComponent(data.order.orderId)}/razorpay-verify`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(rzResp)
              });
              const vData = await vResp.json();
              if (vResp.ok && vData.order && vData.order.status === 'PAID') {
                onMcOrderPaid(vData.order);
                return;
              }
            } catch (_) {}
            showToast('Payment captured! Checking delivery status...');
            clearCheckoutPoll();
            state.pollTimer = setInterval(pollMcOrder, 2500);
          },
          modal: {
            ondismiss: function () {
              btn.disabled = false;
              refreshCheckoutTotals();
            }
          }
        });
        rz.open();
        return;
      }

      document.getElementById('payUpiScanAmount').textContent = `₹${data.order.payAmountStr}`;
      document.getElementById('payOrderRef').textContent = data.order.orderId;
      document.getElementById('payStepDetails').style.display = 'none';
      document.getElementById('payStepQr').style.display = 'block';
      clearCheckoutPoll();
      state.pollTimer = setInterval(pollMcOrder, 2500);
    } catch (err) {
      showToast('Store verification server temporarily unreachable. Try again in a moment.');
      btn.disabled = false;
      refreshCheckoutTotals();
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
        document.getElementById('successModalSub').innerHTML = `Your rewards have been delivered to <strong>${esc(order.ign)}</strong> on <strong>play.glowcrystal.fun</strong>!`;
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
        statusBox.textContent = `Payment Verified (${order.verifiedBy})! ${order.deliveryNote || `Delivering to ${order.ign} on play.glowcrystal.fun...`}`;
      }
    }
  }

  function renderStatusBar() {
    const count = state.cart.reduce((s, i) => s + i.qty, 0);
    const total = getDiscountedTotal();
    const avatarIgn = state.ign || 'MHF_Steve';
    return `
      <div class="xmas-status-bar">
        <div class="xmas-status-left">
          <div class="xmas-store-icon">🏪</div>
          <div>
            <div class="xmas-status-title">GlowCrystal Store</div>
            <div class="xmas-status-sub">The Christmas Sale is on! Use code <strong>CHRISTMAS25</strong> for 25% off any item.</div>
          </div>
        </div>
        <div class="xmas-status-right">
          <button type="button" class="xmas-user-chip" id="headerLoginBtn">
            <img src="https://mc-heads.net/avatar/${encodeURIComponent(avatarIgn)}/36" alt="${esc(avatarIgn)}" class="xmas-user-avatar" onerror="this.style.display='none'">
            <div class="xmas-user-meta">
              <strong>${esc(state.ign || 'Login IGN')}</strong>
              <span>${count > 0 ? esc(formatPrice(total)) : (state.edition === 'bedrock' ? 'Bedrock / PE' : 'Java Edition')}</span>
            </div>
          </button>
          <button type="button" class="xmas-cart-btn" id="headerCartBtn">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
            <span>CART</span>
            <span class="xmas-cart-pill" id="headerCartCount">${count}</span>
          </button>
        </div>
      </div>
    `;
  }

  function renderMacefulSidebar() {
    const activeCat = state.view === 'category' ? state.category : 'home';
    const feed = [
      { ign: 'SYUKA1x', item: 'GLOWCRYSTAL+ Apex Rank' },
      { ign: 'PantheonTheCrow', item: 'Monthly Crate Key' },
      { ign: 'AaravPlays', item: '10,000 Shards Chest' },
      { ign: 'KitsuneMC', item: 'TURTLE Rank' }
    ];
    return `
      <aside class="xmas-sidebar">
        <div class="xmas-side-card">
          <div class="xmas-side-tag">CATEGORIES</div>
          <nav class="xmas-side-nav">
            <button type="button" class="xmas-side-link ${activeCat === 'home' ? 'active' : ''}" id="sideHomeBtn">
              <span class="xmas-side-ico">🏠</span>
              <span>Home</span>
            </button>
            <button type="button" class="xmas-side-link ${activeCat === 'ranks' ? 'active' : ''}" data-open-cat="ranks">
              <img src="public/images/categories/ranks.png" alt="Ranks" class="xmas-side-thumb" style="image-rendering:pixelated;">
              <span>RANKS</span>
            </button>
            <button type="button" class="xmas-side-link ${activeCat === 'keys' ? 'active' : ''}" data-open-cat="keys">
              <img src="public/images/categories/keys.png" alt="Keys" class="xmas-side-thumb" style="image-rendering:pixelated;">
              <span>KEYS</span>
            </button>
            <button type="button" class="xmas-side-link ${activeCat === 'shards' ? 'active' : ''}" data-open-cat="shards">
              <img src="public/images/categories/shards.png" alt="Shards" class="xmas-side-thumb" style="image-rendering:pixelated;">
              <span>SHARDS</span>
            </button>
          </nav>
        </div>

        <div class="xmas-side-card xmas-supporter-card">
          <div class="xmas-side-tag">🏆 TOP SUPPORTER</div>
          <img src="https://mc-heads.net/avatar/SYUKA1x/72" alt="Top Supporter" class="xmas-top-head">
          <div class="xmas-top-name">SYUKA1x</div>
          <div class="owner-muted">Thank you for supporting the server!</div>
        </div>

        <div class="xmas-side-card">
          <div class="xmas-side-tag">👥 PAYMENTS FEED</div>
          <div class="xmas-feed-list">
            ${feed.map(f => `
              <div class="xmas-feed-row">
                <img src="https://mc-heads.net/avatar/${encodeURIComponent(f.ign)}/28" alt="${esc(f.ign)}">
                <div>
                  <strong>${esc(f.ign)}</strong>
                  <span>${esc(f.item)}</span>
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="xmas-side-card">
          <div class="xmas-side-tag">🎄 COMMUNITY GOAL</div>
          <div class="xmas-goal-bar"><div class="xmas-goal-fill" style="width:100%;"></div></div>
          <div class="xmas-goal-meta"><span>Holiday Goal</span><strong>100%</strong></div>
        </div>
      </aside>
    `;
  }

  function renderChristmasHero() {
    return `
      <section class="xmas-sale-hero">
        <div class="xmas-sale-left">
          <span class="xmas-sale-pill">7 DAYS ONLY &bull; CODE: CHRISTMAS25</span>
          <h1 class="xmas-sale-title">CHRISTMAS SALE</h1>
          <p class="xmas-sale-desc">
            Use promo code <strong>CHRISTMAS25</strong> for <strong>25% off any item</strong>! Ranks, crate keys, and shard packs.
          </p>
          <div class="xmas-countdown-row">
            <div class="xmas-cd-box"><strong id="xmasDays">07</strong><span>days</span></div>
            <div class="xmas-cd-box"><strong id="xmasHrs">12</strong><span>hrs</span></div>
            <div class="xmas-cd-box"><strong id="xmasMin">00</strong><span>min</span></div>
            <div class="xmas-cd-box"><strong id="xmasSec">00</strong><span>sec</span></div>
            <button type="button" class="xmas-shop-cta" data-apply-xmas="ranks">SHOP THE SALE &rarr;</button>
          </div>
          <div class="xmas-gift-tip">
            🎁 Buying for a friend? Enter their IGN at checkout! &bull;
            <button type="button" class="xmas-copy-code-btn" data-copy-promo="CHRISTMAS25">Copy CHRISTMAS25</button>
          </div>
        </div>
        <div class="xmas-sale-right" aria-hidden="true">
          <div class="xmas-gift-box">
            <div class="xmas-gift-lid"></div>
            <div class="xmas-gift-body">
              <div class="xmas-gift-ribbon-v"></div>
              <div class="xmas-gift-tag">25%<br>OFF</div>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderHomeView() {
    return `
      ${renderChristmasHero()}
      ${renderStatusBar()}
      <div class="xmas-layout-grid">
        ${renderMacefulSidebar()}
        <div class="xmas-main-col">
          <div class="xmas-cat-grid">
            <button type="button" class="xmas-cat-card xmas-cat-red" data-open-cat="ranks">
              <span class="xmas-cat-snow" aria-hidden="true"></span>
              <span class="xmas-cat-ribbon" aria-hidden="true"></span>
              <img src="public/images/categories/ranks.png" alt="Permanent Ranks" class="xmas-cat-img">
              <div class="xmas-cat-info">
                <h2>RANKS &#9654;</h2>
                <p>Perks, homes &amp; prefixes</p>
              </div>
            </button>
            <button type="button" class="xmas-cat-card xmas-cat-green" data-open-cat="keys">
              <span class="xmas-cat-snow" aria-hidden="true"></span>
              <span class="xmas-cat-ribbon" aria-hidden="true"></span>
              <img src="public/images/categories/keys.png" alt="Crate Keys" class="xmas-cat-img">
              <div class="xmas-cat-info">
                <h2>KEYS &#9654;</h2>
                <p>Crate keys with top loot</p>
              </div>
            </button>
            <button type="button" class="xmas-cat-card xmas-cat-green" data-open-cat="shards">
              <span class="xmas-cat-snow" aria-hidden="true"></span>
              <span class="xmas-cat-ribbon" aria-hidden="true"></span>
              <img src="public/images/categories/shards.png" alt="GlowCrystal Shards" class="xmas-cat-img">
              <div class="xmas-cat-info">
                <h2>SHARDS &#9654;</h2>
                <p>Spend them in-game</p>
              </div>
            </button>
            <button type="button" class="xmas-cat-card xmas-cat-red" data-apply-xmas="ranks">
              <span class="xmas-cat-snow" aria-hidden="true"></span>
              <span class="xmas-cat-ribbon" aria-hidden="true"></span>
              <img src="public/images/categories/promo.png" alt="CHRISTMAS25" class="xmas-cat-img">
              <div class="xmas-cat-info">
                <h2>CHRISTMAS25 &#9654;</h2>
                <p>25% OFF any item! Click to apply</p>
              </div>
            </button>
          </div>

          <div class="xmas-welcome-card">
            <div class="xmas-welcome-eyebrow">WELCOME TO THE OFFICIAL</div>
            <h3 class="xmas-welcome-title">GLOWCRYSTAL STORE</h3>
            <p class="text-desc">To begin shopping, select a category above or from the sidebar. Use promo code <strong style="color:var(--primary-color);">CHRISTMAS25</strong> in your cart for <strong>25% OFF</strong>!</p>
          </div>

          <div class="xmas-features-row">
            <div class="xmas-feature-mini">
              <span class="xmas-feat-ico">⚡</span>
              <div><strong>Fast delivery</strong><small>Usually in-game within seconds</small></div>
            </div>
            <div class="xmas-feature-mini">
              <span class="xmas-feat-ico">🛡️</span>
              <div><strong>Secure checkout</strong><small>FamPay UPI &amp; Razorpay</small></div>
            </div>
            <div class="xmas-feature-mini">
              <span class="xmas-feat-ico">👤</span>
              <div><strong>Any account</strong><small>Java &amp; Bedrock 1.21+ work</small></div>
            </div>
          </div>

          <div class="xmas-info-split">
            <div class="xmas-info-card">
              <div class="xmas-welcome-eyebrow">NEED ASSISTANCE?</div>
              <h3 class="xmas-info-title">SUPPORT</h3>
              <p class="text-desc">Need help before checkout or your order hasn't arrived? Contact our team on Discord or Support Hub.</p>
              <div class="xmas-info-actions">
                <a href="https://discord.gg/tW4gKD4Brv" target="_blank" rel="noopener noreferrer" class="xmas-btn-red">Discord</a>
                <a href="https://www.glowcrystal.fun/support" data-main-page="support" class="xmas-btn-dark">Contact Us</a>
              </div>
            </div>
            <div class="xmas-info-card">
              <div class="xmas-welcome-eyebrow">PAYMENT INFORMATION</div>
              <h3 class="xmas-info-title">PAYMENTS</h3>
              <p class="text-desc">Digital goods are delivered automatically to your IGN and are non-refundable once delivered.</p>
              <div class="xmas-info-actions">
                <a href="https://www.glowcrystal.fun/terms" data-main-page="terms" class="xmas-btn-dark">Terms</a>
                <button type="button" class="xmas-btn-dark" id="openRefundPolicyBtn">Refund Policy</button>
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
      ${renderStatusBar()}
      <div class="xmas-layout-grid">
        ${renderMacefulSidebar()}
        <div class="xmas-main-col">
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
                <article class="grid-package-block xmas-pkg-card">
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
        </div>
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
            Enter your Minecraft username so your Permanent Ranks, Crate Keys, and Shards are delivered directly on <strong>play.glowcrystal.fun</strong>.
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
    const rawTotal = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
    const total = getDiscountedTotal();
    return `
      ${renderStatusBar()}
      <div class="checkout-page-block">
        <div class="textbox-accent-block"></div>
        <div class="checkout-header-row">
          <div>
            <h2 class="text-header" style="font-size:1.7rem;">Shopping Cart</h2>
            <p style="font-size:0.9rem; color:var(--text-secondary);">Logged in as <strong style="color:var(--secondary-color);">${esc(state.ign || 'Guest')}</strong> (${state.edition.toUpperCase()})</p>
          </div>
          <div style="text-align:right;">
            ${state.coupon ? `<div style="font-size:0.82rem; color:var(--text-secondary); text-decoration:line-through;">${esc(formatPrice(rawTotal))}</div>` : ''}
            <div class="checkout-total-green">${esc(formatPrice(total))}</div>
          </div>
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

        ${state.cart.length ? `
          <div class="xmas-cart-promo-box">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:8px;">
              <strong>🎄 Promo Code</strong>
              <button type="button" class="xmas-copy-code-btn" id="cartUseXmasBtn">Apply CHRISTMAS25 (25% OFF)</button>
            </div>
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
              <input type="text" class="pay-input" id="cartCouponInput" value="${esc(state.coupon ? state.coupon.code : '')}" placeholder="Enter promo code (e.g. CHRISTMAS25)" style="margin:0; flex:1; text-transform:uppercase;">
              <button type="button" class="secondary-button" id="btnCartApplyCoupon">Apply Promo</button>
            </div>
            ${state.coupon ? `<div style="margin-top:8px; font-size:0.84rem; color:#4ade80; font-weight:600;">Active Promo: ${esc(state.coupon.code)} (${state.coupon.percent}% OFF)</div>` : ''}
          </div>
        ` : ''}

        <div class="checkout-footer-row">
          <button type="button" class="secondary-button" id="backStoreHomeBtn">Continue Shopping</button>
          <button type="button" class="primary-button" id="proceedCheckoutBtn" ${state.cart.length ? '' : 'disabled'}>Checkout &rarr;</button>
        </div>
      </div>
    `;
  }

  async function fetchOwnerOverview(overrideKey) {
    const keyToUse = (typeof overrideKey === 'string' ? overrideKey : state.ownerKey).trim();
    if (!keyToUse) {
      state.ownerError = 'Please enter the owner password.';
      renderStore();
      return;
    }
    state.ownerLoading = true;
    state.ownerError = '';
    renderStore();
    try {
      const resp = await fetch(`${STORE_API_BASE}/api/admin/overview`, {
        headers: { 'X-Admin-Key': keyToUse }
      });
      const data = await resp.json().catch(() => ({}));
      if (!resp.ok) {
        state.ownerKey = '';
        state.ownerData = null;
        sessionStorage.removeItem('glowcrystal_owner_key');
        state.ownerError = data.error || 'Incorrect password.';
        state.ownerLoading = false;
        renderStore();
        return;
      }
      state.ownerKey = keyToUse;
      sessionStorage.setItem('glowcrystal_owner_key', keyToUse);
      state.ownerData = data;
      state.ownerError = '';
      state.ownerLoading = false;
      renderStore();
    } catch (_) {
      state.ownerLoading = false;
      state.ownerError = 'Could not connect to store backend (cosmetics.glowcrystal.fun).';
      renderStore();
    }
  }

  async function ownerOrderAction(orderId, action) {
    if (!state.ownerKey) return;
    try {
      const resp = await fetch(`${STORE_API_BASE}/api/admin/orders/${encodeURIComponent(orderId)}/${action}`, {
        method: 'POST',
        headers: { 'X-Admin-Key': state.ownerKey }
      });
      const data = await resp.json().catch(() => ({}));
      if (!resp.ok) {
        showToast(data.error || `Failed to ${action} order.`);
        return;
      }
      const verb = action === 'approve' ? 'Allowed' : action === 'reject' ? 'Denied' : 'Requeued';
      showToast(`Order ${orderId}: ${verb}!`);
      await fetchOwnerOverview();
    } catch (_) {
      showToast('Network error updating order.');
    }
  }

  async function ownerSaveCoupon() {
    const code = (document.getElementById('ownerCouponCode')?.value || '').trim().toUpperCase();
    const percent = Number(document.getElementById('ownerCouponPercent')?.value || 20);
    const maxUses = Number(document.getElementById('ownerCouponMaxUses')?.value || 0);
    if (!code) return showToast('Enter a coupon code.');
    try {
      const resp = await fetch(`${STORE_API_BASE}/api/admin/coupons/save`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-Admin-Key': state.ownerKey },
        body: JSON.stringify({ code, percent, maxUses, active: true })
      });
      const data = await resp.json().catch(() => ({}));
      if (!resp.ok) return showToast(data.error || 'Failed to save coupon.');
      showToast(`Coupon ${code} saved!`);
      await fetchOwnerOverview();
    } catch (_) {
      showToast('Network error saving coupon.');
    }
  }

  async function ownerDeleteCoupon(code) {
    try {
      const resp = await fetch(`${STORE_API_BASE}/api/admin/coupons/delete`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-Admin-Key': state.ownerKey },
        body: JSON.stringify({ code })
      });
      if (!resp.ok) return showToast('Failed to delete coupon.');
      showToast(`Coupon ${code} deleted.`);
      await fetchOwnerOverview();
    } catch (_) {
      showToast('Network error deleting coupon.');
    }
  }

  async function ownerSaveGateway() {
    const razorpayKeyId = (document.getElementById('ownerRzKeyId')?.value || '').trim();
    const razorpayKeySecret = (document.getElementById('ownerRzKeySecret')?.value || '').trim();
    const razorpayWebhookSecret = (document.getElementById('ownerRzWhSecret')?.value || '').trim();
    try {
      const resp = await fetch(`${STORE_API_BASE}/api/admin/settings/gateway`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-Admin-Key': state.ownerKey },
        body: JSON.stringify({ razorpayKeyId, razorpayKeySecret, razorpayWebhookSecret })
      });
      const data = await resp.json().catch(() => ({}));
      if (!resp.ok) return showToast(data.error || 'Failed to save Card Gateway.');
      showToast(data.razorpayEnabled ? 'Card Gateway (Razorpay) is LIVE!' : 'Card Gateway settings saved.');
      syncRemoteCatalog();
      await fetchOwnerOverview();
    } catch (_) {
      showToast('Network error saving Card Gateway.');
    }
  }

  function statusBadgeHtml(status) {
    const s = String(status || 'PENDING').toUpperCase();
    if (s === 'PAID' || s === 'DELIVERED') return `<span class="owner-badge paid">${esc(s)}</span>`;
    if (s === 'REJECTED' || s === 'FAILED') return `<span class="owner-badge rejected">${esc(s)}</span>`;
    return `<span class="owner-badge pending">${esc(s)}</span>`;
  }

  function renderOwnerView() {
    if (!state.ownerKey || !state.ownerData) {
      return `
        <div class="login-page-block owner-login-card">
          <div class="textbox-accent-block"></div>
          <div class="login-page-content">
            <h2 class="text-header">OWNER ADMIN ACCESS</h2>
            <p class="text-desc" style="max-width:520px;">
              Enter the owner password to view incoming payment requests and allow or deny orders on <strong>store.glowcrystal.fun</strong>.
            </p>
            <form class="login-form" id="ownerLoginForm">
              <input type="password" class="login-input" id="ownerPasswordInput" placeholder="Enter owner password" autocomplete="current-password" required autofocus>
              <button type="submit" class="primary-button" ${state.ownerLoading ? 'disabled' : ''}>${state.ownerLoading ? 'Checking...' : 'Unlock Admin'}</button>
            </form>
            ${state.ownerError ? `<div class="owner-error-box">${esc(state.ownerError)}</div>` : ''}
            <button type="button" class="secondary-button" id="backStoreHomeBtn">&larr; Back to Store</button>
          </div>
        </div>
      `;
    }

    const mcOrders = state.ownerData.mcOrders || [];
    const cosOrders = state.ownerData.orders || [];
    const coupons = state.ownerData.coupons || [];
    const logs = state.ownerData.webhookLogs || [];

    const pendingMc = mcOrders.filter(o => o.status !== 'PAID' && o.status !== 'REJECTED');
    const pendingCos = cosOrders.filter(o => o.status !== 'PAID' && o.status !== 'REJECTED');
    const totalPending = pendingMc.length + pendingCos.length;

    const filterFn = (o) => {
      if (state.ownerFilter === 'PENDING') return o.status !== 'PAID' && o.status !== 'REJECTED';
      if (state.ownerFilter === 'PAID') return o.status === 'PAID';
      if (state.ownerFilter === 'REJECTED') return o.status === 'REJECTED';
      return true;
    };

    const filteredMc = mcOrders.filter(filterFn);
    const filteredCos = cosOrders.filter(filterFn);

    return `
      <div class="owner-admin-shell">
        <div class="owner-topbar">
          <div>
            <h2 class="text-header" style="margin:0;">OWNER ADMIN PANEL</h2>
            <p class="text-desc" style="margin-top:4px;">Allow or deny store requests &bull; Pending Requests: <strong style="color:var(--primary-color);">${totalPending}</strong></p>
          </div>
          <div class="owner-topbar-actions">
            <button type="button" class="primary-button" id="ownerRefreshBtn" ${state.ownerLoading ? 'disabled' : ''}>${state.ownerLoading ? 'Refreshing...' : 'Refresh'}</button>
            <button type="button" class="secondary-button" id="ownerLogoutBtn">Lock</button>
            <button type="button" class="secondary-button" id="backStoreHomeBtn">&larr; Store</button>
          </div>
        </div>

        <div class="owner-tabs">
          <button type="button" class="cat-tab-pill ${state.ownerTab === 'orders' ? 'active' : ''}" data-owner-tab="orders">Store Requests (${pendingMc.length} pending)</button>
          <button type="button" class="cat-tab-pill ${state.ownerTab === 'cosmetics' ? 'active' : ''}" data-owner-tab="cosmetics">Cosmetics (${pendingCos.length} pending)</button>
          <button type="button" class="cat-tab-pill ${state.ownerTab === 'coupons' ? 'active' : ''}" data-owner-tab="coupons">Promo Codes (${coupons.length})</button>
          <button type="button" class="cat-tab-pill ${state.ownerTab === 'gateway' ? 'active' : ''}" data-owner-tab="gateway">Card Gateway</button>
          <button type="button" class="cat-tab-pill ${state.ownerTab === 'logs' ? 'active' : ''}" data-owner-tab="logs">Webhook Logs</button>
        </div>

        ${(state.ownerTab === 'orders' || state.ownerTab === 'cosmetics') ? `
          <div class="owner-filter-row">
            ${['PENDING', 'ALL', 'PAID', 'REJECTED'].map(f => `
              <button type="button" class="owner-filter-pill ${state.ownerFilter === f ? 'active' : ''}" data-owner-filter="${f}">${f === 'PENDING' ? 'Pending' : f === 'ALL' ? 'All' : f === 'PAID' ? 'Allowed / Paid' : 'Denied'}</button>
            `).join('')}
          </div>
        ` : ''}

        ${state.ownerTab === 'orders' ? `
          <div class="owner-table-wrap">
            <table class="owner-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Player IGN</th>
                  <th>Items</th>
                  <th>Amount</th>
                  <th>UTR / Ref</th>
                  <th>Status</th>
                  <th>Delivery</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                ${filteredMc.length ? filteredMc.map(o => `
                  <tr>
                    <td><code>${esc(o.orderId)}</code><br><small class="owner-muted">${o.createdAt ? new Date(o.createdAt).toLocaleString() : ''}</small></td>
                    <td><strong>${esc(o.ign)}</strong> <small class="owner-muted">(${esc(o.edition || 'java')})</small>${o.buyerIgn && o.buyerIgn !== o.ign ? `<br><small style="color:#f9a8d4;">Gift from ${esc(o.buyerIgn)}</small>` : ''}</td>
                    <td>${esc((o.items || []).map(i => `${i.name} x${i.qty || 1}`).join(', '))}${o.couponCode ? `<br><small style="color:#4ade80;">Coupon: ${esc(o.couponCode)} (-${o.discountPercent}%)</small>` : ''}</td>
                    <td><strong>₹${(Number(o.payPaise || 0) / 100).toFixed(2)}</strong></td>
                    <td><code>${esc(o.utr || '-')}</code></td>
                    <td>${statusBadgeHtml(o.status)}</td>
                    <td>${statusBadgeHtml(o.deliveryStatus || 'PENDING')}${o.deliveryNote ? `<br><small class="owner-muted">${esc(o.deliveryNote)}</small>` : ''}</td>
                    <td>
                      <div class="owner-action-btns">
                        ${o.status !== 'PAID' ? `<button type="button" class="owner-btn-allow" data-owner-act="approve" data-order-id="${esc(o.orderId)}">Allow</button>` : ''}
                        ${o.status !== 'PAID' && o.status !== 'REJECTED' ? `<button type="button" class="owner-btn-deny" data-owner-act="reject" data-order-id="${esc(o.orderId)}">Deny</button>` : ''}
                        ${o.status === 'PAID' && o.deliveryStatus !== 'DELIVERED' ? `<button type="button" class="owner-btn-requeue" data-owner-act="requeue" data-order-id="${esc(o.orderId)}">Requeue</button>` : ''}
                        ${o.status === 'PAID' && o.deliveryStatus === 'DELIVERED' ? '<span class="owner-muted">Done</span>' : ''}
                      </div>
                    </td>
                  </tr>
                `).join('') : `<tr><td colspan="8" style="text-align:center; padding:24px; color:var(--text-secondary);">No ${state.ownerFilter.toLowerCase()} store requests found.</td></tr>`}
              </tbody>
            </table>
          </div>
        ` : ''}

        ${state.ownerTab === 'cosmetics' ? `
          <div class="owner-table-wrap">
            <table class="owner-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Player IGN</th>
                  <th>Cosmetics</th>
                  <th>Amount</th>
                  <th>UTR / Ref</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                ${filteredCos.length ? filteredCos.map(o => `
                  <tr>
                    <td><code>${esc(o.orderId)}</code></td>
                    <td><strong>${esc(o.ign)}</strong></td>
                    <td>${esc((o.items || []).map(i => i.name).join(', '))}</td>
                    <td><strong>₹${(Number(o.payPaise || 0) / 100).toFixed(2)}</strong></td>
                    <td><code>${esc(o.utr || '-')}</code></td>
                    <td>${statusBadgeHtml(o.status)}</td>
                    <td>
                      <div class="owner-action-btns">
                        ${o.status !== 'PAID' ? `<button type="button" class="owner-btn-allow" data-owner-act="approve" data-order-id="${esc(o.orderId)}">Allow</button>` : ''}
                        ${o.status !== 'PAID' && o.status !== 'REJECTED' ? `<button type="button" class="owner-btn-deny" data-owner-act="reject" data-order-id="${esc(o.orderId)}">Deny</button>` : ''}
                        ${o.status === 'PAID' ? '<span class="owner-muted">Done</span>' : ''}
                      </div>
                    </td>
                  </tr>
                `).join('') : `<tr><td colspan="7" style="text-align:center; padding:24px; color:var(--text-secondary);">No ${state.ownerFilter.toLowerCase()} cosmetics requests found.</td></tr>`}
              </tbody>
            </table>
          </div>
        ` : ''}

        ${state.ownerTab === 'coupons' ? `
          <div class="pay-section-box" style="margin-top:16px;">
            <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:14px;">
              <input type="text" class="pay-input" id="ownerCouponCode" placeholder="Code (e.g. LAUNCH20)" style="margin:0; flex:1; min-width:160px; text-transform:uppercase;">
              <input type="number" class="pay-input" id="ownerCouponPercent" placeholder="Discount %" min="1" max="90" value="20" style="margin:0; width:120px;">
              <input type="number" class="pay-input" id="ownerCouponMaxUses" placeholder="Max uses (0=∞)" min="0" value="0" style="margin:0; width:140px;">
              <button type="button" class="primary-button" id="ownerSaveCouponBtn">Add / Update</button>
            </div>
            <div class="owner-table-wrap">
              <table class="owner-table">
                <thead><tr><th>Code</th><th>Discount</th><th>Uses</th><th>Status</th><th>Action</th></tr></thead>
                <tbody>
                  ${coupons.length ? coupons.map(c => `
                    <tr>
                      <td><code>${esc(c.code)}</code></td>
                      <td>${Number(c.percent)}% OFF</td>
                      <td>${Number(c.uses || 0)} / ${c.maxUses > 0 ? Number(c.maxUses) : '∞'}</td>
                      <td>${c.active ? '<span class="owner-badge paid">ACTIVE</span>' : '<span class="owner-badge rejected">PAUSED</span>'}</td>
                      <td><button type="button" class="owner-btn-deny" data-owner-del-coupon="${esc(c.code)}">Delete</button></td>
                    </tr>
                  `).join('') : '<tr><td colspan="5" style="text-align:center; padding:18px; color:var(--text-secondary);">No coupons yet.</td></tr>'}
                </tbody>
              </table>
            </div>
          </div>
        ` : ''}

        ${state.ownerTab === 'gateway' ? `
          <div class="pay-section-box" style="margin-top:16px;">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
              <strong>💳 Credit / Debit Card Gateway (Razorpay)</strong>
              ${state.ownerData.gateway?.razorpayEnabled ? '<span class="owner-badge paid">LIVE (CARDS ENABLED)</span>' : '<span class="owner-badge pending">NOT CONFIGURED</span>'}
            </div>
            <p class="owner-muted" style="margin-bottom:12px;">
              Enter your Razorpay API keys to accept Visa, Mastercard, RuPay, and International Cards with instant automatic verification.
            </p>
            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:10px;">
              <input type="text" class="pay-input" id="ownerRzKeyId" value="${esc(state.ownerData.gateway?.razorpayKeyId || '')}" placeholder="Razorpay Key ID (rzp_live_...)" style="margin:0;">
              <input type="password" class="pay-input" id="ownerRzKeySecret" placeholder="Razorpay Key Secret (blank to keep)" style="margin:0;">
              <input type="password" class="pay-input" id="ownerRzWhSecret" placeholder="Webhook Secret (optional)" style="margin:0;">
            </div>
            <button type="button" class="primary-button" id="ownerSaveGatewayBtn" style="margin-top:12px;">Save Card Gateway</button>
          </div>
        ` : ''}

        ${state.ownerTab === 'logs' ? `
          <div class="pay-section-box" style="margin-top:16px;">
            <pre class="owner-logs-pre">${logs.length ? esc(logs.map(l => `[${new Date(l.timestamp).toLocaleString()}] matched=${l.matchedOrderId || 'none'} :: ${l.rawText}`).join('\n')) : 'No webhook events logged yet.'}</pre>
          </div>
        ` : ''}
      </div>
    `;
  }

  function renderStore() {
    const mount = document.getElementById('storeViewMount');
    if (!mount) return;
    if (state.view === 'owner') mount.innerHTML = renderOwnerView();
    else if (state.view === 'category') mount.innerHTML = renderCategoryView();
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
    document.getElementById('backStoreHomeBtn')?.addEventListener('click', () => {
      if (new URLSearchParams(window.location.search).has('owner')) {
        history.replaceState({}, '', window.location.pathname);
      }
      setView('home');
    });

    document.getElementById('ownerLoginForm')?.addEventListener('submit', e => {
      e.preventDefault();
      const pw = document.getElementById('ownerPasswordInput')?.value || '';
      fetchOwnerOverview(pw);
    });
    document.getElementById('ownerRefreshBtn')?.addEventListener('click', () => fetchOwnerOverview());
    document.getElementById('ownerLogoutBtn')?.addEventListener('click', () => {
      state.ownerKey = '';
      state.ownerData = null;
      state.ownerError = '';
      sessionStorage.removeItem('glowcrystal_owner_key');
      renderStore();
    });
    document.querySelectorAll('[data-owner-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.ownerTab = btn.getAttribute('data-owner-tab');
        renderStore();
      });
    });
    document.querySelectorAll('[data-owner-filter]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.ownerFilter = btn.getAttribute('data-owner-filter');
        renderStore();
      });
    });
    document.querySelectorAll('[data-owner-act]').forEach(btn => {
      btn.addEventListener('click', () => {
        ownerOrderAction(btn.getAttribute('data-order-id'), btn.getAttribute('data-owner-act'));
      });
    });
    document.getElementById('ownerSaveCouponBtn')?.addEventListener('click', ownerSaveCoupon);
    document.getElementById('ownerSaveGatewayBtn')?.addEventListener('click', ownerSaveGateway);
    document.querySelectorAll('[data-owner-del-coupon]').forEach(btn => {
      btn.addEventListener('click', () => ownerDeleteCoupon(btn.getAttribute('data-owner-del-coupon')));
    });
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
        localStorage.setItem('glowcrystal_edition', state.edition);
        renderStore();
      });
    });

    document.getElementById('storeLoginForm')?.addEventListener('submit', e => {
      e.preventDefault();
      const val = document.getElementById('storeLoginInput').value.trim();
      if (!val) return;
      state.ign = val;
      localStorage.setItem('glowcrystal_ign', val);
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
    document.getElementById('sideHomeBtn')?.addEventListener('click', () => setView('home'));
    document.getElementById('headerLoginBtn')?.addEventListener('click', () => setView('login'));
    document.getElementById('headerCartBtn')?.addEventListener('click', () => setView('cart'));
    document.querySelectorAll('[data-apply-xmas]').forEach(btn => {
      btn.addEventListener('click', () => {
        applyCoupon('CHRISTMAS25');
        setView('category', btn.getAttribute('data-apply-xmas') || 'ranks');
      });
    });
    document.querySelectorAll('[data-copy-promo]').forEach(btn => {
      btn.addEventListener('click', () => {
        const code = btn.getAttribute('data-copy-promo');
        navigator.clipboard?.writeText(code).then(() => showToast(`Copied ${code}!`)).catch(() => showToast(`Use code: ${code}`));
      });
    });
    document.getElementById('btnCartApplyCoupon')?.addEventListener('click', () => applyCoupon());
    document.getElementById('cartUseXmasBtn')?.addEventListener('click', () => applyCoupon('CHRISTMAS25'));
    document.getElementById('proceedCheckoutBtn')?.addEventListener('click', openCheckoutModal);
  }

  // Global header & modal wiring
  document.getElementById('navStoreHomeLink')?.addEventListener('click', e => {
    e.preventDefault();
    setView('home');
  });
  document.getElementById('xmasFloatShopBtn')?.addEventListener('click', () => {
    applyCoupon('CHRISTMAS25');
    setView('category', 'ranks');
  });
  document.getElementById('xmasFloatCloseBtn')?.addEventListener('click', () => {
    const bar = document.getElementById('xmasFloatingBar');
    if (bar) bar.style.display = 'none';
  });
  document.getElementById('headerCopyIpBtn')?.addEventListener('click', copyIP);
  document.getElementById('footerCopyIpBtn')?.addEventListener('click', copyIP);
  document.getElementById('headerLoginBtn')?.addEventListener('click', () => setView('login'));
  document.getElementById('headerCartBtn')?.addEventListener('click', () => setView('cart'));

  const currSelect = document.getElementById('storeCurrencySelect');
  if (currSelect) {
    currSelect.value = state.currency;
    currSelect.addEventListener('change', e => {
      state.currency = e.target.value;
      localStorage.setItem('glowcrystal_currency', state.currency);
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
  document.getElementById('btnApplyCoupon')?.addEventListener('click', () => applyCoupon());
  document.querySelectorAll('[data-pay-method]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.payMethod = btn.getAttribute('data-pay-method') || 'upi';
      refreshCheckoutTotals();
    });
  });
  document.getElementById('successCloseBtn')?.addEventListener('click', () => {
    clearCheckoutPoll();
    document.getElementById('successModal').classList.remove('open');
  });

  document.getElementById('checkoutPaymentForm')?.addEventListener('submit', processPayment);

  function initXmasEffects() {
    const lights = document.getElementById('xmasLightsBar');
    if (lights && !lights.childElementCount) {
      const colors = ['red', 'gold', 'green', 'cyan'];
      const count = Math.min(48, Math.max(18, Math.floor(window.innerWidth / 34)));
      lights.innerHTML = Array.from({ length: count }, (_, i) => `<span class="xmas-bulb ${colors[i % colors.length]}" style="animation-delay:${(i % 4) * 0.35}s"></span>`).join('');
    }
    const endTs = new Date('2027-01-01T00:00:00').getTime();
    const tick = () => {
      const diff = Math.max(0, endTs - Date.now());
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff % 86400000) / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      const pad = n => String(n).padStart(2, '0');
      const dEl = document.getElementById('xmasDays');
      const hEl = document.getElementById('xmasHrs');
      const mEl = document.getElementById('xmasMin');
      const sEl = document.getElementById('xmasSec');
      const fEl = document.getElementById('xmasFloatTimer');
      if (dEl) dEl.textContent = pad(d);
      if (hEl) hEl.textContent = pad(h);
      if (mEl) mEl.textContent = pad(m);
      if (sEl) sEl.textContent = pad(s);
      if (fEl) fEl.textContent = `Ends in ${d}d ${pad(h)}h ${pad(m)}m`;
    };
    tick();
    setInterval(tick, 1000);

    const canvas = document.getElementById('snowCanvas');
    if (canvas && canvas.getContext) {
      const ctx = canvas.getContext('2d');
      const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
      resize();
      window.addEventListener('resize', resize);
      const flakes = Array.from({ length: 65 }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: 1 + Math.random() * 2.4,
        v: 0.4 + Math.random() * 1.1,
        dx: (Math.random() - 0.5) * 0.4
      }));
      const step = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
        for (const f of flakes) {
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          ctx.fill();
          f.y += f.v;
          f.x += f.dx;
          if (f.y > canvas.height) { f.y = -4; f.x = Math.random() * canvas.width; }
          if (f.x > canvas.width) f.x = 0;
          if (f.x < 0) f.x = canvas.width;
        }
        requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }
  }

  function initStoreAiAssistant() {
    if (document.getElementById('glowcrystalAiRoot')) return;
    const root = document.createElement('div');
    root.id = 'glowcrystalAiRoot';
    root.className = 'glowcrystal-ai-root';
    root.innerHTML = `
      <div class="glowcrystal-ai-panel" id="glowcrystalAiPanel" aria-hidden="true">
        <div class="glowcrystal-ai-head">
          <div style="display:flex; align-items:center; gap:10px;">
            <span class="glowcrystal-ai-avatar">🎄</span>
            <div>
              <div style="font-weight:900; font-size:14px;">GlowCrystalAI Store Helper</div>
              <div style="font-size:11px; opacity:.85;">Ask about ranks, promo codes &amp; payments</div>
            </div>
          </div>
          <button type="button" class="glowcrystal-ai-close" id="glowcrystalAiClose" aria-label="Close AI Assistant">&times;</button>
        </div>
        <div class="glowcrystal-ai-msgs" id="glowcrystalAiMsgs">
          <div class="glowcrystal-ai-msg bot">
            Hey! 👋 Need help picking a rank, applying <strong>CHRISTMAS25</strong> (25% OFF), or paying via UPI / Card? Ask me!
          </div>
        </div>
        <div class="glowcrystal-ai-chips">
          <button type="button" class="glowcrystal-ai-chip" data-ai-q="How do I use CHRISTMAS25?">Promo code</button>
          <button type="button" class="glowcrystal-ai-chip" data-ai-q="What ranks are available?">Ranks &amp; Prices</button>
          <button type="button" class="glowcrystal-ai-chip" data-ai-q="How can I pay?">Card / UPI</button>
          <button type="button" class="glowcrystal-ai-chip" data-ai-q="How do I join?">Server IP &amp; Port</button>
        </div>
        <form class="glowcrystal-ai-form" id="glowcrystalAiForm">
          <input type="text" id="glowcrystalAiInput" placeholder="Ask GlowCrystalAI..." autocomplete="off" required>
          <button type="submit">Send</button>
        </form>
      </div>
      <button type="button" class="glowcrystal-ai-fab" id="glowcrystalAiFab" aria-label="Open GlowCrystalAI Assistant">
        <span>🤖</span>
        <span>Ask GlowCrystalAI</span>
      </button>
    `;
    document.body.appendChild(root);

    const panel = document.getElementById('glowcrystalAiPanel');
    const msgs = document.getElementById('glowcrystalAiMsgs');
    const input = document.getElementById('glowcrystalAiInput');
    const toggle = (open) => {
      const next = typeof open === 'boolean' ? open : !panel.classList.contains('open');
      panel.classList.toggle('open', next);
      panel.setAttribute('aria-hidden', next ? 'false' : 'true');
      if (next) setTimeout(() => input && input.focus(), 60);
    };

    const replyFor = (q) => {
      const t = q.toLowerCase();
      if (/promo|discount|coupon|christmas|code|25/.test(t)) {
        return `🎄 Enter <strong>CHRISTMAS25</strong> in your Cart or Checkout for <strong>25% OFF</strong> any rank, key, or shard pack!`;
      }
      if (/rank|premium|ocean|coconut|turtle|glowcrystal\+|price/.test(t)) {
        return `Permanent Ranks: <strong>PREMIUM (₹49)</strong>, <strong>OCEAN (₹99)</strong>, <strong>COCONUT (₹149)</strong>, <strong>TURTLE (₹199)</strong>, and <strong>GLOWCRYSTAL+ Apex (₹249)</strong> (25% off with CHRISTMAS25!).`;
      }
      if (/card|upi|fampay|razorpay|pay|utr/.test(t)) {
        return `You can pay via <strong>UPI / FamPay QR</strong> or <strong>Credit / Debit Card</strong> right in Checkout! Rewards deliver automatically to your IGN on <strong>play.glowcrystal.fun</strong>.`;
      }
      if (/ip|join|connect|port|bedrock|java/.test(t)) {
        return `Connect on <strong>play.glowcrystal.fun</strong> (Port <strong>19132</strong>) on Java or Bedrock <strong>1.21+</strong>!`;
      }
      if (/gift|friend/.test(t)) {
        return `🎁 To gift an item, enter your friend's IGN in the <strong>Gift to Friend</strong> field at Checkout!`;
      }
      if (/support|help|refund|discord|deliver/.test(t)) {
        return `Orders deliver within seconds of payment verification. Need help? Open a ticket on <a href="https://discord.gg/tW4gKD4Brv" target="_blank" rel="noopener">Discord</a>!`;
      }
      return `I can help with <strong>CHRISTMAS25 (25% off)</strong>, <strong>Ranks/Keys/Shards</strong>, <strong>Card &amp; UPI payments</strong>, <strong>Gifting</strong>, or <strong>Server IP (play.glowcrystal.fun:19132)</strong>!`;
    };

    const sendQ = (text) => {
      const q = String(text || '').trim();
      if (!q) return;
      const uDiv = document.createElement('div');
      uDiv.className = 'glowcrystal-ai-msg user';
      uDiv.textContent = q;
      msgs.appendChild(uDiv);
      const bDiv = document.createElement('div');
      bDiv.className = 'glowcrystal-ai-msg bot';
      bDiv.innerHTML = replyFor(q);
      msgs.appendChild(bDiv);
      msgs.scrollTop = msgs.scrollHeight;
    };

    document.getElementById('glowcrystalAiFab')?.addEventListener('click', () => toggle());
    document.getElementById('glowcrystalAiClose')?.addEventListener('click', () => toggle(false));
    root.querySelectorAll('[data-ai-q]').forEach(btn => {
      btn.addEventListener('click', () => sendQ(btn.getAttribute('data-ai-q')));
    });
    document.getElementById('glowcrystalAiForm')?.addEventListener('submit', e => {
      e.preventDefault();
      sendQ(input.value);
      input.value = '';
    });
  }

  initXmasEffects();
  initStoreAiAssistant();
  renderStore();
  if (isOwnerUrl && state.ownerKey) {
    fetchOwnerOverview();
  }
  syncRemoteCatalog();
})();
