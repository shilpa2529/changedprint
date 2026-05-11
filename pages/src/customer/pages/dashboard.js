import { formatCurrency, formatDate, statusBadge } from '../../shared/utils.js';

export async function renderDashboard(container, user) {
  const [ordersRes] = await Promise.all([
    window.api.getOrders({ limit: 5, page: 1 })
  ]);

  const orders = ordersRes.orders || [];
  const activeOrder = orders.find(o => !['delivered', 'cancelled'].includes(o.status));

  const statusSteps = ['placed', 'paid', 'printing', 'ready', 'out_for_delivery', 'delivered'];
  const statusLabels = {
    placed: 'Placed', paid: 'Paid', printing: 'Printing',
    ready: 'Ready', out_for_delivery: 'Delivery', delivered: 'Delivered'
  };

  const popularServices = [
    { icon: '🖤', label: 'Black & White\nPrints', color: '#f1f5f9', iconBg: '#e2e8f0' },
    { icon: '🎨', label: 'Color\nPrints', color: '#fef9f0', iconBg: '#fde68a' },
    { icon: '📐', label: 'A3\nPrints', color: '#fff0f0', iconBg: '#fca5a5' },
    { icon: '📎', label: 'Spiral\nBinding', color: '#f0f4ff', iconBg: '#a5b4fc' },
    { icon: '📓', label: 'Notes\nPrinting', color: '#f0fff4', iconBg: '#6ee7b7' },
    { icon: '🖨️', label: 'Xerox\nServices', color: '#fff7f0', iconBg: '#fdba74' },
    { icon: '📄', label: 'Resume\nPrints', color: '#f5f0ff', iconBg: '#c4b5fd' },
    { icon: '🪪', label: 'ID Card\nPrints', color: '#f0f9ff', iconBg: '#7dd3fc' },
  ];

  const templates = [
    { icon: '📄', label: 'Resume Template', color: '#f0f4ff' },
    { icon: '📊', label: 'Project Report', color: '#fff0f5' },
    { icon: '📚', label: 'Assignment Cover', color: '#f0fff4' },
    { icon: '📰', label: 'Brochure Design', color: '#fffbf0' },
    { icon: '📑', label: 'Presentation', color: '#f5f0ff' },
    { icon: '🪪', label: 'ID Card Template', color: '#f0f9ff' },
  ];

  let timerInterval;
  const endTime = Date.now() + (2 * 3600 + 45 * 60 + 30) * 1000;

  container.innerHTML = `
    <div class="pe-layout">
      <div class="pe-topbar">
        <div class="pe-topbar-left">
          <div class="pe-logo"><span class="pe-logo-p">P</span><span class="pe-logo-text">PrintExpress</span></div>
          <div class="pe-location"><span>📍</span><span>Warangal, 506002</span><span style="opacity:0.5">⌄</span></div>
        </div>
        <div class="pe-topbar-search">
          <span class="pe-search-icon">🔍</span>
          <input type="text" class="pe-search-input" placeholder="Search your documents, orders, templates..." />
        </div>
        <div class="pe-topbar-right">
          <button class="pe-upload-btn" onclick="navigateTo('new-order')">☁ Upload</button>
          <div class="pe-cart" onclick="navigateTo('my-orders')" style="cursor:pointer">
            <span>🛒</span><span class="pe-cart-badge">${Math.min(orders.length, 9)}</span>
          </div>
          <div class="pe-user-chip">
            <div class="pe-user-avatar">${(user.name || 'U').charAt(0).toUpperCase()}</div>
            <span>Hi, ${user.name.split(' ')[0]}</span>
          </div>
        </div>
      </div>

      <div class="pe-body">

        <main class="pe-main">
          <div class="pe-hero">
            <div class="pe-hero-content">
              <h2 class="pe-hero-title">Print Smarter,<br/><span class="pe-hero-accent">Deliver Better.</span></h2>
              <p class="pe-hero-sub">Upload your documents, customize settings,<br/>fast printing &amp; doorstep delivery.</p>
              <div class="pe-hero-btns">
                <button class="pe-hero-primary" onclick="navigateTo('new-order')">☁ Upload Documents</button>
                <button class="pe-hero-secondary" onclick="navigateTo('tracking')">📦 Track Order</button>
              </div>
            </div>
            <div class="pe-hero-visual">
              <div class="pe-printer-wrap">
                <div class="pe-printer-body">🖨️</div>
                <div class="pe-float-doc" style="top:-20px;right:40px;animation-delay:0s">📄</div>
                <div class="pe-float-doc" style="top:-30px;right:-10px;animation-delay:0.5s">📝</div>
                <div class="pe-float-doc" style="top:10px;right:-30px;animation-delay:1s">🖼️</div>
              </div>
            </div>
            <div class="pe-hero-dots">
              <span class="pe-dot active"></span><span class="pe-dot"></span><span class="pe-dot"></span>
            </div>
          </div>

          <div class="pe-section">
            <div class="pe-sec-hdr"><h3>Popular Services</h3><button class="pe-view-all" onclick="navigateTo('new-order')">View all</button></div>
            <div class="pe-services-grid">
              ${popularServices.map(s => `
                <div class="pe-svc-chip" onclick="navigateTo('new-order')" style="background:${s.color}">
                  <div class="pe-svc-icon" style="background:${s.iconBg}">${s.icon}</div>
                  <span class="pe-svc-label">${s.label.replace('\n', '<br/>')}</span>
                </div>`).join('')}
            </div>
          </div>

          <div class="pe-section">
            <div class="pe-sec-hdr"><h3>How It Works</h3></div>
            <div class="pe-how-row">
              ${[
                {n:'1',icon:'☁',bg:'#f0f4ff',title:'Upload',desc:'Upload your files in any format'},
                {n:'2',icon:'⚙️',bg:'#fff0f0',title:'Customize',desc:'Choose print settings as per your need'},
                {n:'3',icon:'💳',bg:'#f0fff4',title:'Pay Securely',desc:'Multiple payment options'},
                {n:'4',icon:'🖨️',bg:'#fffbf0',title:'We Print',desc:'High quality printing'},
                {n:'5',icon:'🚚',bg:'#f5f0ff',title:'We Deliver',desc:'Safe & fast delivery'},
              ].map((s,i,a) => `
                <div class="pe-how-step">
                  <div class="pe-how-num-badge">${s.n}</div>
                  <div class="pe-how-icon" style="background:${s.bg}">${s.icon}</div>
                  <div class="pe-how-title">${s.title}</div>
                  <div class="pe-how-desc">${s.desc}</div>
                </div>${i < a.length-1 ? '<div class="pe-how-arrow">→</div>' : ''}`).join('')}
            </div>
          </div>

          <div class="pe-section">
            <div class="pe-sec-hdr"><h3>Exclusive Offers for You</h3><button class="pe-view-all">View all</button></div>
            <div class="pe-offers-row">
              <div class="pe-offer pe-offer-pink">
                <div class="pe-offer-emoji">🎉</div>
                <div class="pe-offer-head">Flat 25% OFF</div>
                <div class="pe-offer-info">On your first order</div>
                <div class="pe-offer-code">Use Code: <b>FIRST25</b></div>
                <button class="pe-offer-cta" onclick="navigateTo('new-order')">Shop Now →</button>
              </div>
              <div class="pe-offer pe-offer-green">
                <div class="pe-offer-emoji">🛵</div>
                <div class="pe-offer-head">Free Delivery</div>
                <div class="pe-offer-info">On orders above ₹299</div>
                <button class="pe-offer-cta" onclick="navigateTo('new-order')">Shop Now →</button>
              </div>
              <div class="pe-offer pe-offer-blue">
                <div class="pe-offer-emoji">🎓</div>
                <div class="pe-offer-head">Student Offer</div>
                <div class="pe-offer-info">Get 30% OFF on all print orders</div>
                <div class="pe-offer-code">Use Code: <b>STUDENT30</b></div>
                <button class="pe-offer-cta" onclick="navigateTo('new-order')">Get Quote →</button>
              </div>
              <div class="pe-offer pe-offer-orange">
                <div class="pe-offer-emoji">📦</div>
                <div class="pe-offer-head">Bulk Order Offer</div>
                <div class="pe-offer-info">Special prices for bulk printing</div>
                <button class="pe-offer-cta" onclick="navigateTo('new-order')">Get Quote →</button>
              </div>
            </div>
          </div>

          <div class="pe-section" id="pricing-sec">
            <div class="pe-sec-hdr"><h3>Quick Pricing</h3><button class="pe-view-all" onclick="navigateTo('new-order')">Get Custom Quote →</button></div>
            <div class="pe-price-row">
              <div class="pe-price-tile"><div class="pe-ptile-icon">🖤</div><div class="pe-ptile-name">A4 B&amp;W</div><div class="pe-ptile-val">₹2<small>/page</small></div></div>
              <div class="pe-price-tile"><div class="pe-ptile-icon">🎨</div><div class="pe-ptile-name">A4 Color</div><div class="pe-ptile-val">₹8<small>/page</small></div></div>
              <div class="pe-price-tile"><div class="pe-ptile-icon">📐</div><div class="pe-ptile-name">A3 B&amp;W</div><div class="pe-ptile-val">₹5<small>/page</small></div></div>
              <div class="pe-price-tile"><div class="pe-ptile-icon">📐</div><div class="pe-ptile-name">A3 Color</div><div class="pe-ptile-val">₹15<small>/page</small></div></div>
              <div class="pe-price-tile pe-ptile-accent"><div class="pe-ptile-icon">🚚</div><div class="pe-ptile-name">Delivery</div><div class="pe-ptile-val" style="font-size:13px">₹30<small>(Free &gt;₹500)</small></div></div>
              <div class="pe-price-tile pe-ptile-cta" onclick="navigateTo('new-order')"><div class="pe-ptile-icon">➕</div><div class="pe-ptile-name" style="color:rgba(255,255,255,.85)">New Order</div><div class="pe-ptile-val" style="color:white;font-size:13px;font-weight:700">Start →</div></div>
            </div>
          </div>

          <div class="pe-section">
            <div class="pe-sec-hdr"><h3>Popular Templates</h3><button class="pe-view-all" onclick="navigateTo('new-order')">View all</button></div>
            <div class="pe-templates-row">
              ${templates.map(t => `
                <div class="pe-tpl-card" onclick="navigateTo('new-order')" style="background:${t.color}">
                  <div class="pe-tpl-icon">${t.icon}</div>
                  <div class="pe-tpl-name">${t.label}</div>
                  <button class="pe-tpl-btn">Use →</button>
                </div>`).join('')}
            </div>
          </div>
        </main>

        <aside class="pe-right">
          <div class="pe-right-card pe-day-offers">
            <div class="pe-do-header">
              <span class="pe-do-title">Offers of the Day</span>
              <div class="pe-countdown">
                <div class="pe-cd-seg"><span id="cd-hrs">02</span><small>HRS</small></div>
                <span>:</span>
                <div class="pe-cd-seg"><span id="cd-mins">45</span><small>MINS</small></div>
                <span>:</span>
                <div class="pe-cd-seg"><span id="cd-secs">30</span><small>SECS</small></div>
              </div>
            </div>
            <div class="pe-mega-sale">
              <div>
                <div class="pe-limited-tag">⏰ LIMITED TIME</div>
                <div class="pe-mega-headline">Mega Printing Sale!</div>
                <div class="pe-mega-upto">Up to</div>
                <div class="pe-mega-pct">30<span>%</span> OFF</div>
                <div class="pe-mega-detail">On All Print Orders</div>
                <button class="pe-mega-shopbtn" onclick="navigateTo('new-order')">Shop Now →</button>
              </div>
              <div class="pe-mega-gift">🎁</div>
            </div>
          </div>

          <div class="pe-right-card">
            <div class="pe-rc-hdr">
              <span style="font-weight:700;font-size:14px">Your Recent Order</span>
              <button class="pe-view-all" onclick="navigateTo('my-orders')">View all</button>
            </div>
            ${orders.length > 0 ? (() => {
              const o = orders[0];
              const idx = statusSteps.indexOf(o.status);
              return `<div class="pe-recent-order">
                <div class="pe-ro-info">
                  <div>
                    <div class="pe-ro-num">Order #${o.order_number}</div>
                    <div class="pe-ro-meta">${o.paper_size || 'A4'} | ${o.color_mode === 'color' ? 'Color' : 'B&W'} | ${o.total_pages} Pages | ${o.copies || 1} Cop${(o.copies||1)>1?'ies':'y'}</div>
                    <div class="pe-ro-date">Placed on ${formatDate(o.created_at)}</div>
                  </div>
                  ${statusBadge(o.status)}
                </div>
                <div class="pe-ro-timeline">
                  ${statusSteps.slice(0,5).map((s,i) => {
                    const done = i < idx, active = i === idx;
                    return `<div class="pe-ro-step">
                      <div class="pe-ro-dot ${done?'pe-dot-done':active?'pe-dot-active':''}"></div>
                      <div class="pe-ro-slabel">${statusLabels[s]}</div>
                    </div>`;
                  }).join('')}
                </div>
                ${activeOrder && activeOrder.id === o.id ? `
                <div class="pe-ro-bell">
                  <span>🔔</span>
                  <span>Your order is being printed. We'll notify you when it's ready.</span>
                </div>` : ''}
              </div>`;
            })() : `<div style="text-align:center;padding:20px;color:var(--text-secondary)">
              <div style="font-size:36px;margin-bottom:8px">📭</div>
              <p>No orders yet</p>
              <button class="btn btn-primary btn-sm" style="margin-top:12px" onclick="navigateTo('new-order')">Place First Order</button>
            </div>`}
          </div>

          <div class="pe-right-card pe-wallet-row">
            <div class="pe-wallet-left">
              <div class="pe-wallet-lbl">👛 Wallet Balance</div>
              <div class="pe-wallet-amt">₹120.00</div>
            </div>
            <button class="pe-add-money" onclick="navigateTo('settings')">+ Add Money</button>
          </div>

          <div class="pe-trust-grid-card">
            <div class="pe-trust-item"><span>🔒</span><div><b>Secure Payment</b><br/><small>100% Safe</small></div></div>
            <div class="pe-trust-item"><span>⭐</span><div><b>High Quality</b><br/><small>Premium Prints</small></div></div>
            <div class="pe-trust-item"><span>⚡</span><div><b>Fast Delivery</b><br/><small>On-time</small></div></div>
            <div class="pe-trust-item"><span>💬</span><div><b>24/7 Support</b><br/><small>We're here</small></div></div>
          </div>

          <div class="pe-right-card pe-bulk-card">
            <div class="pe-bulk-text">
              <div class="pe-bulk-title">Print More, Save More!</div>
              <div class="pe-bulk-sub">Get up to 40% OFF on bulk print orders.</div>
              <button class="pe-mega-shopbtn" onclick="navigateTo('new-order')">Get Quote →</button>
            </div>
            <div style="font-size:56px;opacity:0.9">📚</div>
          </div>
        </aside>
      </div>

      <!-- BOTTOM NAV BAR -->
      <nav class="pe-bottom-nav">
        <button class="pe-bn-item pe-bn-active">
          <span class="pe-bn-icon">🏠</span><span class="pe-bn-label">Home</span>
        </button>
        <button class="pe-bn-item" onclick="navigateTo('new-order')">
          <span class="pe-bn-icon">☁</span><span class="pe-bn-label">Upload</span>
        </button>
        <button class="pe-bn-item pe-bn-center" onclick="navigateTo('new-order')">
          <span class="pe-bn-plus">+</span>
        </button>
        <button class="pe-bn-item" onclick="navigateTo('my-orders')">
          <span class="pe-bn-icon">📋</span><span class="pe-bn-label">Orders</span>
        </button>
        <button class="pe-bn-item" onclick="navigateTo('tracking')">
          <span class="pe-bn-icon">📦</span><span class="pe-bn-label">Track</span>
        </button>
        <button class="pe-bn-item" onclick="navigateTo('settings')">
          <span class="pe-bn-icon">👤</span><span class="pe-bn-label">Profile</span>
        </button>
      </nav>
    </div>`;

  function updateCountdown() {
    const diff = Math.max(0, endTime - Date.now());
    const h = document.getElementById('cd-hrs');
    const m = document.getElementById('cd-mins');
    const s = document.getElementById('cd-secs');
    if (!h) { clearInterval(timerInterval); return; }
    h.textContent = String(Math.floor(diff/3600000)).padStart(2,'0');
    m.textContent = String(Math.floor((diff%3600000)/60000)).padStart(2,'0');
    s.textContent = String(Math.floor((diff%60000)/1000)).padStart(2,'0');
  }
  updateCountdown();
  timerInterval = setInterval(updateCountdown, 1000);

  const origNav = window.navigateTo;
  window.navigateTo = (page) => {
    clearInterval(timerInterval);
    window.navigateTo = origNav;
    origNav(page);
  };
}