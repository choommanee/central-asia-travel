/* ===== app.js — SilkRoute POC ===== */

// ── DATA ──────────────────────────────────────────────────────────
const TOURS = [
  {
    id: 1, slug: 'samarkand-silk-road',
    dest: 'Uzbekistan', city: 'Samarkand',
    name: 'Samarkand & the Silk Road Legacy',
    img: 'assets/hero.png',
    badge: 'BESTSELLER', badgeClass: '',
    tags: ['Cultural', '8 Days', 'UNESCO'],
    price: 1290, per: 'person',
    duration: 8, rating: 4.9, reviews: 147,
    desc: 'Walk in the footsteps of Timur through the world\'s most breathtaking Islamic architecture. From the dazzling Registan Square to the azure domes of Bibi-Khanym Mosque, this journey transforms history into living experience.',
    highlights: ['Registan Square private sunrise access','Siab Bazaar spice tour with local chef','Bibi-Khanym Mosque guided tour','Shah-i-Zinda necropolis at dusk','Silk carpet weaving workshop','Traditional plov dinner with local family'],
    inclusions: ['All hotels (4★)', 'Private guide', 'Airport transfers', 'Daily breakfast', 'All entrance fees'],
    exclusions: ['International flights', 'Travel insurance', 'Personal expenses'],
    source: 'direct_deal', ai: false,
  },
  {
    id: 2, slug: 'kyrgyzstan-nomad',
    dest: 'Kyrgyzstan', city: 'Bishkek',
    name: 'Tian Shan Nomad Trek & Yurt Experience',
    img: 'assets/kyrgyzstan.png',
    badge: 'AI DEAL', badgeClass: 'ai',
    tags: ['Adventure', '10 Days', 'Trekking'],
    price: 1580, per: 'person',
    duration: 10, rating: 4.8, reviews: 89,
    desc: 'Immerse yourself in the ancient nomadic culture of Kyrgyzstan. Trek through the Tian Shan mountains past turquoise Ala-Kul Lake, sleep in traditional yurts, ride horses across alpine meadows, and witness eagle hunting demonstrations.',
    highlights: ['Ala-Kul Lake high-altitude trek','Yurt camp stay with nomadic family','Eagle hunting demonstration','Horse riding across Son-Kul Lake','Bishkek city highlights','Traditional kymyz (fermented mare\'s milk) tasting'],
    inclusions: ['All accommodation (yurts + guesthouses)', 'Experienced trekking guide', 'All meals during trek', 'Horse rental', 'Camping equipment'],
    exclusions: ['Flights', 'Travel insurance', 'Tips'],
    source: 'direct_deal', ai: true,
  },
  {
    id: 3, slug: 'charyn-canyon-adventure',
    dest: 'Kazakhstan', city: 'Almaty',
    name: 'Charyn Canyon & Almaty Discovery',
    img: 'assets/kazakhstan.png',
    badge: 'NEW', badgeClass: '',
    tags: ['Adventure', '5 Days', 'Nature'],
    price: 890, per: 'person',
    duration: 5, rating: 4.7, reviews: 63,
    desc: 'Explore the dramatic Charyn Canyon — Central Asia\'s answer to the Grand Canyon — with its towering red rock formations carved over millions of years. Combine with Almaty\'s vibrant food scene and mountain cable cars.',
    highlights: ['Charyn Canyon Valley of Castles hike','Almaty cable car to Kok-Tobe hill','Big Almaty Lake day trip','Green Bazaar food tour','Shymbulak ski resort visit','Sunset cocktails with mountain views'],
    inclusions: ['4★ hotel Almaty', 'Private vehicle', 'Expert guide', 'Breakfast daily', 'All entrance fees'],
    exclusions: ['Flights', 'Lunches and dinners', 'Insurance'],
    source: 'ota_api', ai: false,
  },
  {
    id: 4, slug: 'uzbekistan-food-culture',
    dest: 'Uzbekistan', city: 'Tashkent',
    name: 'Uzbek Food, Crafts & Culture Grand Tour',
    img: 'assets/uzbekistan_market.png',
    badge: 'AI DEAL', badgeClass: 'ai',
    tags: ['Cultural', '12 Days', 'Food'],
    price: 1850, per: 'person',
    duration: 12, rating: 5.0, reviews: 34,
    desc: 'A deep-dive into Uzbek culture through its extraordinary cuisine and ancient crafts. Visit the spice bazaars of Samarkand, learn to make plov from a master chef in Bukhara, and discover hidden ceramics ateliers in Rishtan.',
    highlights: ['Tashkent Chorsu Bazaar food tour','Plov cooking class with master chef','Bukhara old city exploration','Rishtan pottery workshop','Khiva sunset tower views','Traditional ikat silk weaving tour'],
    inclusions: ['All hotels (boutique 4★)', 'Private English guide', 'All breakfasts', 'Cooking classes', 'Airport transfers'],
    exclusions: ['International flights', 'Insurance', 'Some meals'],
    source: 'direct_deal', ai: true,
  },
  {
    id: 5, slug: 'tajikistan-pamir',
    dest: 'Tajikistan', city: 'Dushanbe',
    name: 'Pamir Highway — Roof of the World',
    img: 'assets/kyrgyzstan.png',
    badge: 'EPIC', badgeClass: '',
    tags: ['Adventure', '14 Days', 'Remote'],
    price: 2490, per: 'person',
    duration: 14, rating: 4.9, reviews: 42,
    desc: 'One of the world\'s greatest road journeys — the legendary Pamir Highway through Tajikistan. Drive through valleys at 4,655m elevation, visit isolated villages, bathe in natural hot springs, and end at the stunning Wakhan Corridor.',
    highlights: ['Pamir Highway 4WD expedition','Wakhan Corridor border trek','Yashilkul Lake camping','Hot springs at Garm-Chashma','Ishkashim bazaar (Tajik-Afghan border)','Karakul Lake at 3,900m altitude'],
    inclusions: ['All accommodation', '4WD vehicle', 'Experienced driver-guide', 'All meals', 'Permits'],
    exclusions: ['Flights', 'Insurance', 'Tips'],
    source: 'direct_deal', ai: false,
  },
  {
    id: 6, slug: 'bukhara-boutique',
    dest: 'Uzbekistan', city: 'Bukhara',
    name: 'Bukhara Boutique Heritage Stay',
    img: 'assets/hero.png',
    badge: 'LUXURY', badgeClass: '',
    tags: ['Luxury', '4 Days', 'History'],
    price: 720, per: 'night',
    duration: 4, rating: 4.8, reviews: 118,
    desc: 'Stay in a restored 19th-century merchant house in the heart of Bukhara\'s UNESCO-listed old city. Four nights of luxury surrounded by 2,500 years of trading history, with private courtyard, rooftop dining, and personal guide.',
    highlights: ['Boutique hotel in medieval house','Ark Citadel private tour','Poi Kalyan complex at midnight','Traditional hammam experience','Bukhara craft market shopping','Rooftop dinner under the stars'],
    inclusions: ['4 nights boutique hotel', 'Daily breakfast + rooftop dinner', 'Personal guide', 'Airport transfer'],
    exclusions: ['Flights', 'Lunches', 'Insurance', 'Activities not listed'],
    source: 'direct_deal', ai: false,
  },
];

const PIPELINE_DEALS = [
  { stage: 'discovered', title: 'Samarkand Heritage Hotel', sub: 'Uzbekistan → Booking.com API', price: '$89/night', tag: 'Hotel' },
  { stage: 'discovered', title: 'Nomad\'s Journey Tour Co.', sub: 'Kyrgyzstan → Google Search', price: '$120/person', tag: 'Tour' },
  { stage: 'email_sent', title: 'Blue Domes Travel Agency', sub: 'Uzbekistan → Direct outreach', price: '$85/person', tag: 'Tour', ai: true },
  { stage: 'email_sent', title: 'Almaty Adventure Hub', sub: 'Kazakhstan → Cold outreach', price: '$95/person', tag: 'Tour', ai: true },
  { stage: 'replied', title: 'Silk Route Expeditions', sub: 'Uzbekistan → Replied ✅', price: '$110/person', tag: 'Tour', ai: true },
  { stage: 'confirmed', title: 'Tian Shan Trekkers', sub: 'Kyrgyzstan → Deal confirmed 🎉', price: '$180/person', tag: 'Trek' },
  { stage: 'published', title: 'Charyn Canyon Adventures', sub: 'Kazakhstan → Published ✅', price: '$65/person', tag: 'Day Tour' },
  { stage: 'published', title: 'Bukhara Boutique House', sub: 'Uzbekistan → Live 24h 🔥', price: '$89/night', tag: 'Hotel' },
];

// ── ROUTER ────────────────────────────────────────────────────────
let currentPage = 'home';
let currentListing = null;

function showPage(page, data) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const el = document.getElementById('page-' + page);
  if (!el) return;
  el.classList.add('active');
  currentPage = page;
  window.scrollTo(0, 0);

  if (page === 'home') renderHome();
  else if (page === 'search') renderSearch(data);
  else if (page === 'listing') renderListing(data);
  else if (page === 'admin') renderAdmin();
}

// ── HOME PAGE ────────────────────────────────────────────────────
function renderHome() {
  const el = document.getElementById('page-home');
  el.innerHTML = `
  <!-- HERO -->
  <section class="hero">
    <div class="hero-bg"></div>
    <div class="hero-overlay"></div>
    <div class="hero-content">
      <div class="hero-badge">✦ AI-Powered Travel Discovery — Central Asia's #1 Platform</div>
      <h1 class="hero-title">Discover the <em>Silk Road</em><br/>Like Never Before</h1>
      <p class="hero-sub">AI finds exclusive deals directly with local agencies in Uzbekistan, Kazakhstan, Kyrgyzstan & beyond — before they appear anywhere else.</p>
      <div class="search-box" id="hero-search-box">
        <div class="search-field">
          <label>Destination</label>
          <select id="s-dest" onchange="">
            <option value="">All Central Asia</option>
            <option>Uzbekistan</option>
            <option>Kazakhstan</option>
            <option>Kyrgyzstan</option>
            <option>Tajikistan</option>
            <option>Turkmenistan</option>
          </select>
        </div>
        <div class="search-field">
          <label>Type</label>
          <select id="s-type">
            <option value="">All Types</option>
            <option>Tours</option>
            <option>Hotels</option>
            <option>Treks</option>
          </select>
        </div>
        <div class="search-field">
          <label>Duration</label>
          <select id="s-dur">
            <option value="">Any</option>
            <option>1–3 days</option>
            <option>4–7 days</option>
            <option>8–14 days</option>
          </select>
        </div>
        <button class="search-btn" onclick="showPage('search')">
          🔍 Search Deals
        </button>
      </div>
      <div class="hero-stats">
        <div class="hero-stat"><div class="hero-stat-num" id="stat-deals">0</div><div class="hero-stat-label">AI Deals Found</div></div>
        <div class="hero-stat"><div class="hero-stat-num" id="stat-listings">0</div><div class="hero-stat-label">Active Listings</div></div>
        <div class="hero-stat"><div class="hero-stat-num" id="stat-savings">0%</div><div class="hero-stat-label">Avg. Savings vs OTA</div></div>
        <div class="hero-stat"><div class="hero-stat-num" id="stat-dest">0</div><div class="hero-stat-label">Destinations</div></div>
      </div>
    </div>
  </section>

  <!-- DESTINATIONS -->
  <div style="background:var(--ink)">
  <div class="section">
    <div class="section-header">
      <div class="section-tag">Destinations</div>
      <h2 class="section-title">Where Will You <em>Wander?</em></h2>
      <p class="section-sub">From ancient Silk Road cities to wild mountain landscapes — Central Asia awaits.</p>
    </div>
    <div class="dest-grid">
      <div class="dest-card tall" onclick="showPage('search',{dest:'Uzbekistan'})">
        <img class="dest-img" src="assets/hero.png" alt="Uzbekistan" />
        <div class="dest-overlay"></div>
        <div class="dest-body">
          <div class="dest-tag">🇺🇿 Most Popular</div>
          <div class="dest-name">Uzbekistan</div>
          <div class="dest-meta"><span>🏛️ Samarkand, Bukhara, Khiva</span></div>
          <div class="dest-price">From $720</div>
        </div>
      </div>
      <div class="dest-card" onclick="showPage('search',{dest:'Kyrgyzstan'})">
        <img class="dest-img" src="assets/kyrgyzstan.png" alt="Kyrgyzstan" />
        <div class="dest-overlay"></div>
        <div class="dest-body">
          <div class="dest-tag">🇰🇬 Adventure</div>
          <div class="dest-name">Kyrgyzstan</div>
          <div class="dest-meta"><span>⛰️ Tian Shan, Ala-Kul, Son-Kul</span></div>
          <div class="dest-price">From $1,580</div>
        </div>
      </div>
      <div class="dest-card" onclick="showPage('search',{dest:'Kazakhstan'})">
        <img class="dest-img" src="assets/kazakhstan.png" alt="Kazakhstan" />
        <div class="dest-overlay"></div>
        <div class="dest-body">
          <div class="dest-tag">🇰🇿 Nature</div>
          <div class="dest-name">Kazakhstan</div>
          <div class="dest-meta"><span>🏜️ Charyn Canyon, Almaty, Steppe</span></div>
          <div class="dest-price">From $890</div>
        </div>
      </div>
    </div>
  </div>
  </div>

  <!-- FEATURED TOURS -->
  <hr class="section-div" />
  <div style="background:var(--ink)">
  <div class="section">
    <div class="section-header">
      <div class="section-tag">AI-Curated Tours</div>
      <h2 class="section-title">Exclusive Deals Found by <em>Our AI</em></h2>
      <p class="section-sub">Our AI negotiates directly with local agencies to unlock prices not available on Booking.com or Expedia.</p>
    </div>
    <div class="tours-grid">
      ${TOURS.slice(0,3).map(t => tourCard(t)).join('')}
    </div>
    <div style="text-align:center; margin-top:40px">
      <button class="btn-primary" style="font-size:16px; padding:14px 40px" onclick="showPage('search')">
        View All ${TOURS.length} Experiences →
      </button>
    </div>
  </div>
  </div>

  <!-- AI SECTION -->
  <div class="ai-section">
    <div class="ai-inner">
      <div>
        <div class="section-tag">How It Works</div>
        <h2 class="section-title" style="text-align:left; margin-bottom:24px">
          Our AI <em>Hunts Deals</em><br/>So You Don't Have To
        </h2>
        <p style="color:var(--text-muted); font-size:16px; line-height:1.8; margin-bottom:32px">
          While you sleep, our AI scans OTAs, discovers local agencies across Central Asia, drafts personalized outreach emails, negotiates deals, and publishes the best offers — all automatically.
        </p>
        <div style="display:flex; flex-direction:column; gap:16px">
          ${[
            ['🔍','Deal Discovery','Scans Booking.com, Expedia & Google for Central Asia deals daily'],
            ['✉️','AI Outreach','Drafts personalized emails to local agencies in their language'],
            ['🤝','Negotiation','AI parses replies, extracts pricing & suggests counter-offers'],
            ['📋','Auto-Publish','Approved deals become live listings instantly'],
          ].map(([icon,title,desc]) => `
            <div style="display:flex; gap:16px; align-items:flex-start">
              <div style="width:44px; height:44px; background:linear-gradient(135deg,rgba(201,168,76,0.15),rgba(26,159,160,0.15)); border:1px solid var(--border); border-radius:12px; display:flex; align-items:center; justify-content:center; font-size:20px; flex-shrink:0">${icon}</div>
              <div>
                <div style="font-size:15px; font-weight:700; margin-bottom:4px">${title}</div>
                <div style="font-size:13px; color:var(--text-muted); line-height:1.6">${desc}</div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
      <div>
        <div class="ai-pipeline">
          <div class="pipeline-title">⚡ Live AI Deal Pipeline</div>
          ${[
            {icon:'🔍', label:'Samarkand Heritage Hotel discovered', desc:'Booking.com API → $89/night (15% below market)', status:'done', cls:'done'},
            {icon:'✉️', label:'Email drafted to Blue Domes Agency', desc:'AI-crafted personalized pitch in Uzbek + English', status:'done', cls:'done'},
            {icon:'📤', label:'Outreach sent — awaiting reply', desc:'Blue Domes Travel Agency, Samarkand', status:'done', cls:'done'},
            {icon:'💬', label:'Reply received — parsing with AI', desc:'"Interested, offering $75/night for 10+ bookings"', status:'active', cls:'active'},
            {icon:'📋', label:'Generate listing draft', desc:'AI will create title, description & highlights', status:'...', cls:''},
          ].map(s => `
            <div class="pipeline-step ${s.cls}">
              <div class="step-icon">${s.icon}</div>
              <div class="step-body">
                <div class="step-label">${s.label}</div>
                <div class="step-desc">${s.desc}</div>
              </div>
              <div class="step-status ${s.cls === 'done' ? 'status-done' : s.cls === 'active' ? 'status-active' : 'status-wait'}">${s.cls === 'done' ? '✓' : s.status}</div>
            </div>
          `).join('')}
        </div>
        <div class="email-card" style="margin-top:16px">
          <div class="email-header">
            <div class="email-from">From: <strong>info@bluedomes.uz</strong> · received 2h ago</div>
            <div class="email-subject">Re: Partnership Opportunity — SilkRoute.ai</div>
          </div>
          <div class="email-body-preview">
            <em>"Dear SilkRoute Team, thank you for your message. We are very interested in featuring our <strong>Samarkand historical tours</strong> on your platform. We can offer exclusive rates of <strong>$75/person</strong> for groups of 4+ — a 22% discount from our standard rates. We also have new <strong>sunset Registan access</strong> not available anywhere online yet..."</em>
          </div>
          <div class="ai-label">🤖 AI Summary: Counter-offer accepted · List at $85 · Margin 13% · Recommend: ACCEPT</div>
        </div>
      </div>
    </div>
  </div>

  <!-- FOOTER -->
  <footer class="footer">
    <div class="footer-inner">
      <div class="footer-top">
        <div class="footer-brand">
          <a href="#" class="logo" onclick="showPage('home')">
            <span class="logo-icon">🕌</span>
            <span class="logo-text">SilkRoute<span class="logo-dot">.</span>ai</span>
          </a>
          <p>The first AI-native travel platform for Central Asia. We find deals that don't exist anywhere else.</p>
        </div>
        <div class="footer-col">
          <h4>Destinations</h4>
          <a href="#">Uzbekistan</a><a href="#">Kazakhstan</a><a href="#">Kyrgyzstan</a><a href="#">Tajikistan</a><a href="#">Turkmenistan</a>
        </div>
        <div class="footer-col">
          <h4>Platform</h4>
          <a href="#" onclick="showPage('search')">Tours</a><a href="#" onclick="showPage('search')">Hotels</a><a href="#" onclick="showPage('admin')">AI Dashboard</a><a href="#">For Agencies</a>
        </div>
        <div class="footer-col">
          <h4>Company</h4>
          <a href="#">About</a><a href="#">Investors</a><a href="#">Blog</a><a href="#">Contact</a>
        </div>
      </div>
      <div class="footer-bottom">
        <div class="footer-copy">© 2025 SilkRoute.ai · AI-powered travel for Central Asia</div>
        <div class="footer-badges">
          <div class="footer-badge">🤖 Powered by Claude AI</div>
          <div class="footer-badge">🔒 Secure Booking</div>
          <div class="footer-badge">⚡ FastAPI Backend</div>
        </div>
      </div>
    </div>
  </footer>
  `;
  animateStats();
}

function animateStats() {
  animateNum('stat-deals', 0, 247, 1500, '');
  setTimeout(() => animateNum('stat-listings', 0, 94, 1200, ''), 200);
  setTimeout(() => animateNum('stat-savings', 0, 23, 1000, '%'), 400);
  setTimeout(() => animateNum('stat-dest', 0, 5, 800, ''), 600);
}

function animateNum(id, from, to, dur, suffix) {
  const el = document.getElementById(id);
  if (!el) return;
  const start = performance.now();
  function step(now) {
    const t = Math.min((now - start) / dur, 1);
    const ease = 1 - Math.pow(1 - t, 3);
    el.textContent = Math.round(from + (to - from) * ease) + suffix;
    if (t < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

function tourCard(t) {
  return `
  <div class="tour-card" onclick="showPage('listing', ${t.id})">
    <div class="tour-img-wrap">
      <img class="tour-img" src="${t.img}" alt="${t.name}" />
      <div class="tour-badge ${t.badgeClass}">${t.badge}</div>
    </div>
    <div class="tour-body">
      <div class="tour-dest">📍 ${t.dest} · ${t.city}</div>
      <div class="tour-name">${t.name}</div>
      <div class="tour-tags">${t.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}${t.ai ? '<span class="tag" style="color:#A78BFA;border-color:rgba(167,139,250,0.3)">🤖 AI Deal</span>' : ''}</div>
      <div class="tour-footer">
        <div class="tour-meta"><span>⭐ ${t.rating}</span><span>(${t.reviews})</span><span>🕐 ${t.duration}d</span></div>
        <div class="tour-price">$${t.price.toLocaleString()} <span>/${t.per}</span></div>
      </div>
    </div>
  </div>`;
}

// ── SEARCH PAGE ──────────────────────────────────────────────────
function renderSearch(data) {
  const el = document.getElementById('page-search');
  const dest = (data && data.dest) || '';
  el.innerHTML = `
  <div class="search-layout">
    <aside class="search-sidebar">
      <div class="filter-title">🎛 Filters</div>
      <div class="filter-group">
        <div class="filter-label">Type</div>
        <div class="filter-chip-group">
          ${['All','Tours','Hotels','Treks','Day Trips'].map((t,i) => `<span class="chip${i===0?' active':''}" onclick="filterChip(this,'type')">${t}</span>`).join('')}
        </div>
      </div>
      <div class="filter-group">
        <div class="filter-label">Destination</div>
        <div class="filter-chip-group">
          ${['All','Uzbekistan','Kazakhstan','Kyrgyzstan','Tajikistan'].map((d,i) => `<span class="chip${(dest&&d===dest)||(!dest&&i===0)?' active':''}" onclick="filterChip(this,'dest')">${d}</span>`).join('')}
        </div>
      </div>
      <div class="filter-group">
        <div class="filter-label">Price Range</div>
        <div class="range-row"><span>$0</span><span>$3,000+</span></div>
        <input type="range" class="range-input" min="0" max="3000" value="3000" oninput="updateRange(this)"/>
        <div style="text-align:center; font-size:13px; color:var(--gold-light); margin-top:6px" id="range-val">Up to $3,000</div>
      </div>
      <div class="filter-group">
        <div class="filter-label">Duration</div>
        <div class="filter-chip-group">
          ${['Any', '1–3d', '4–7d', '8–14d', '14d+'].map((d,i) => `<span class="chip${i===0?' active':''}" onclick="filterChip(this,'dur')">${d}</span>`).join('')}
        </div>
      </div>
      <div class="filter-group">
        <div class="filter-label">Source</div>
        <div class="filter-chip-group">
          <span class="chip active" onclick="filterChip(this,'src')">All</span>
          <span class="chip" onclick="filterChip(this,'src')">🤖 AI Deals</span>
          <span class="chip" onclick="filterChip(this,'src')">Direct</span>
        </div>
      </div>
    </aside>
    <main class="search-results">
      <div class="results-header">
        <div class="results-count"><span>${TOURS.length}</span> experiences found${dest ? ' in ' + dest : ''}</div>
        <select class="sort-select">
          <option>Sort: Recommended</option>
          <option>Price: Low to High</option>
          <option>Price: High to Low</option>
          <option>Top Rated</option>
        </select>
      </div>
      <div class="results-grid">
        ${TOURS.map(t => tourCard(t)).join('')}
      </div>
    </main>
  </div>`;
}

function filterChip(el, group) {
  el.closest('.filter-chip-group').querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
  el.classList.add('active');
}
function updateRange(el) {
  document.getElementById('range-val').textContent = 'Up to $' + Number(el.value).toLocaleString();
}

// ── LISTING DETAIL ───────────────────────────────────────────────
function renderListing(id) {
  const t = TOURS.find(x => x.id === id) || TOURS[0];
  const el = document.getElementById('page-listing');
  el.innerHTML = `
  <div class="listing-hero">
    <img src="${t.img}" alt="${t.name}" />
    <div class="listing-hero-overlay"></div>
    <div class="listing-hero-title">
      <div style="display:flex; gap:10px; margin-bottom:12px">
        ${t.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
        ${t.ai ? '<span class="ai-chip">🤖 AI-Negotiated Deal</span>' : ''}
      </div>
      <h1>${t.name}</h1>
      <div style="display:flex; align-items:center; gap:20px; color:rgba(255,255,255,0.8); font-size:15px; margin-top:10px">
        <span>📍 ${t.city}, ${t.dest}</span>
        <span>⭐ ${t.rating} (${t.reviews} reviews)</span>
        <span>🕐 ${t.duration} days</span>
      </div>
    </div>
  </div>
  <div class="listing-content">
    <div>
      <p class="listing-desc">${t.desc}</p>
      <h3 style="font-size:20px; font-weight:700; margin-bottom:20px">✨ Highlights</h3>
      <div class="hightlights-grid">
        ${t.highlights.map(h => `
          <div class="highlight-item">
            <div class="highlight-icon">✦</div>
            <div class="highlight-text">${h}</div>
          </div>`).join('')}
      </div>
      <h3 style="font-size:20px; font-weight:700; margin:32px 0 16px">What's Included</h3>
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px; margin-bottom:32px">
        <div>
          ${t.inclusions.map(i => `<div style="display:flex; gap:8px; align-items:center; margin-bottom:8px; font-size:14px"><span style="color:#4ADE80">✓</span> ${i}</div>`).join('')}
        </div>
        <div>
          ${t.exclusions.map(i => `<div style="display:flex; gap:8px; align-items:center; margin-bottom:8px; font-size:14px; color:var(--text-muted)"><span style="color:#F87171">✕</span> ${i}</div>`).join('')}
        </div>
      </div>
      <button class="btn-ghost" onclick="showPage('search')" style="margin-bottom:48px">← Back to Search</button>
    </div>
    <div>
      <div class="booking-card">
        <div class="booking-price-row">
          <div class="booking-price">$${t.price.toLocaleString()}</div>
          <div class="booking-price-meta">/ ${t.per}</div>
        </div>
        ${t.ai ? `<div class="ai-chip" style="margin-bottom:16px; font-size:12px">🤖 AI-negotiated · 22% below OTA price</div>` : ''}
        <div class="booking-field">
          <label>Check-in / Start Date</label>
          <input type="date" class="booking-input" />
        </div>
        <div class="booking-field">
          <label>Guests</label>
          <select class="booking-input">
            ${[1,2,3,4,5,6].map(n => `<option>${n} guest${n>1?'s':''}</option>`).join('')}
          </select>
        </div>
        <div class="booking-field">
          <label>Special Requests</label>
          <textarea class="booking-input" rows="3" placeholder="Vegetarian meals, airport pickup..."></textarea>
        </div>
        <div style="background:rgba(255,255,255,0.04); border:1px solid var(--border); border-radius:12px; padding:16px; margin-bottom:16px">
          <div style="display:flex; justify-content:space-between; font-size:14px; margin-bottom:8px">
            <span>$${t.price} × 2 guests</span>
            <span>$${(t.price * 2).toLocaleString()}</span>
          </div>
          <div style="display:flex; justify-content:space-between; font-size:14px; color:var(--text-muted); margin-bottom:8px">
            <span>Service fee</span>
            <span>$${Math.round(t.price * 2 * 0.05).toLocaleString()}</span>
          </div>
          <hr style="border-color:var(--border); margin:10px 0"/>
          <div style="display:flex; justify-content:space-between; font-size:16px; font-weight:700">
            <span>Total</span>
            <span class="text-gold">$${Math.round(t.price * 2 * 1.05).toLocaleString()}</span>
          </div>
        </div>
        <button class="book-btn" onclick="showToast('🎉','Inquiry Sent!', 'Our team will contact you within 24 hours.'); showModal('booked')">
          📩 Request to Book
        </button>
        <div style="text-align:center; font-size:12px; color:var(--text-muted); margin-top:12px">No payment now · Free cancellation 30 days before</div>
      </div>
    </div>
  </div>`;
}

// ── ADMIN DASHBOARD ──────────────────────────────────────────────
let adminSection = 'pipeline';

function renderAdmin() {
  const el = document.getElementById('page-admin');
  el.innerHTML = `
  <div class="admin-layout">
    <aside class="admin-sidebar">
      <div style="font-size:11px; font-weight:700; color:var(--text-muted); text-transform:uppercase; letter-spacing:0.8px; margin-bottom:16px; padding:0 6px">Main</div>
      ${[
        ['pipeline','⚡','Deal Pipeline'],
        ['emails','✉️','Email Manager'],
        ['listings','📋','Listings'],
        ['suppliers','🏢','Suppliers'],
        ['bookings','📅','Bookings'],
        ['analytics','📊','Analytics'],
      ].map(([id,icon,label]) => `
        <div class="admin-nav-item${adminSection===id?' active':''}" onclick="switchAdmin('${id}')">
          <span class="admin-icon">${icon}</span> ${label}
        </div>`).join('')}
      <hr style="border-color:var(--border); margin:16px 0"/>
      <div style="font-size:11px; font-weight:700; color:var(--text-muted); text-transform:uppercase; letter-spacing:0.8px; margin-bottom:16px; padding:0 6px">AI Actions</div>
      <div class="admin-nav-item" onclick="showToast('🤖','AI Scan Started','Scanning OTAs & agencies for new Central Asia deals...')">
        <span class="admin-icon">🔍</span> Scan Deals Now
      </div>
      <div class="admin-nav-item" onclick="showToast('📤','Sending Emails','AI is dispatching 3 pending outreach emails...')">
        <span class="admin-icon">📤</span> Send Pending
      </div>
    </aside>
    <main class="admin-main" id="admin-main-content">
      ${renderAdminSection()}
    </main>
  </div>`;
}

function switchAdmin(id) {
  adminSection = id;
  const content = document.getElementById('admin-main-content');
  if (content) content.innerHTML = renderAdminSection();
  document.querySelectorAll('.admin-nav-item').forEach(el => {
    el.classList.toggle('active', el.textContent.includes(id === 'pipeline' ? 'Pipeline' : id === 'emails' ? 'Email' : id === 'listings' ? 'Listing' : id === 'suppliers' ? 'Supplier' : id === 'bookings' ? 'Booking' : 'Analytic'));
  });
}

function renderAdminSection() {
  if (adminSection === 'pipeline') return renderPipeline();
  if (adminSection === 'analytics') return renderAnalytics();
  if (adminSection === 'emails') return renderEmails();
  return renderPipeline();
}

function renderPipeline() {
  const stages = [
    { id: 'discovered', label: '🔍 Discovered', color: 'var(--text-muted)' },
    { id: 'email_sent', label: '📤 Email Sent', color: 'var(--teal-light)' },
    { id: 'replied', label: '💬 Replied', color: 'var(--gold)' },
    { id: 'confirmed', label: '✅ Confirmed', color: '#4ADE80' },
    { id: 'published', label: '🚀 Published', color: '#A78BFA' },
  ];
  return `
  <div class="admin-header">
    <div>
      <div class="admin-title">⚡ Deal Pipeline</div>
      <div class="admin-sub">AI-managed deal discovery and negotiation pipeline</div>
    </div>
    <button class="btn-primary" onclick="showToast('🤖','Deal Scan Triggered','AI is scanning Central Asia OTAs + agencies...')">+ Scan Now</button>
  </div>
  <div class="metrics-grid">
    <div class="metric-card">
      <div class="metric-label">Total Deals <span>📈</span></div>
      <div class="metric-value text-gold">247</div>
      <div class="metric-change up">↑ 18 this week</div>
    </div>
    <div class="metric-card">
      <div class="metric-label">Emails Sent <span>✉️</span></div>
      <div class="metric-value" style="color:var(--teal-light)">183</div>
      <div class="metric-change up">↑ 92% open rate</div>
    </div>
    <div class="metric-card">
      <div class="metric-label">Confirmed <span>✅</span></div>
      <div class="metric-value" style="color:#4ADE80">41</div>
      <div class="metric-change up">↑ 22% conv. rate</div>
    </div>
    <div class="metric-card">
      <div class="metric-label">Published 🚀</div>
      <div class="metric-value" style="color:#A78BFA">94</div>
      <div class="metric-change hot">🔥 Live now</div>
    </div>
  </div>
  <div class="kanban">
    ${stages.map(stage => {
      const cards = PIPELINE_DEALS.filter(d => d.stage === stage.id);
      return `
      <div class="kanban-col">
        <div class="kanban-col-header">
          <span class="kanban-col-title" style="color:${stage.color}">${stage.label}</span>
          <span class="kanban-count">${cards.length}</span>
        </div>
        <div class="kanban-body">
          ${cards.map(c => `
            <div class="kanban-card" onclick="showToast('📋','${c.title}','${c.sub}')">
              <div class="kanban-card-title">${c.title}</div>
              <div class="kanban-card-sub">${c.sub}</div>
              <div class="kanban-card-meta">
                <span style="color:var(--gold-light); font-weight:700">${c.price}</span>
                ${c.ai ? '<span class="ai-chip">🤖 AI</span>' : `<span style="color:var(--text-muted)">${c.tag}</span>`}
              </div>
            </div>`).join('')}
        </div>
      </div>`;
    }).join('')}
  </div>`;
}

function renderAnalytics() {
  return `
  <div class="admin-header">
    <div>
      <div class="admin-title">📊 Analytics</div>
      <div class="admin-sub">Platform performance overview</div>
    </div>
  </div>
  <div class="metrics-grid">
    <div class="metric-card">
      <div class="metric-label">Total Revenue 💰</div>
      <div class="metric-value text-gold">$48.2K</div>
      <div class="metric-change up">↑ 34% MoM</div>
    </div>
    <div class="metric-card">
      <div class="metric-label">Bookings 📅</div>
      <div class="metric-value" style="color:#4ADE80">312</div>
      <div class="metric-change up">↑ 27% MoM</div>
    </div>
    <div class="metric-card">
      <div class="metric-label">Avg. Deal Savings 🎯</div>
      <div class="metric-value" style="color:var(--teal-light)">23%</div>
      <div class="metric-change up">vs. Booking.com</div>
    </div>
    <div class="metric-card">
      <div class="metric-label">AI Efficiency 🤖</div>
      <div class="metric-value" style="color:#A78BFA">8.4x</div>
      <div class="metric-change hot">deals/human hour</div>
    </div>
  </div>
  <div style="background:rgba(255,255,255,0.04); border:1px solid var(--border); border-radius:20px; padding:32px; margin-top:8px">
    <div style="font-size:16px; font-weight:700; margin-bottom:24px">Top Performing Destinations</div>
    ${[
      {dest:'Uzbekistan', color:'var(--gold)', pct:42, rev:'$20.2K'},
      {dest:'Kyrgyzstan', color:'var(--teal-light)', pct:28, rev:'$13.5K'},
      {dest:'Kazakhstan', color:'#A78BFA', pct:18, rev:'$8.7K'},
      {dest:'Tajikistan', color:'#F472B6', pct:12, rev:'$5.8K'},
    ].map(d => `
      <div style="margin-bottom:20px">
        <div style="display:flex; justify-content:space-between; font-size:14px; margin-bottom:8px">
          <span style="font-weight:600">${d.dest}</span>
          <span style="color:${d.color}; font-weight:700">${d.rev}</span>
        </div>
        <div style="background:rgba(255,255,255,0.06); border-radius:100px; height:8px; overflow:hidden">
          <div style="background:${d.color}; width:${d.pct}%; height:100%; border-radius:100px; transition:width 1s"></div>
        </div>
      </div>`).join('')}
  </div>`;
}

function renderEmails() {
  const emails = [
    { from: 'info@bluedomes.uz', subject: 'Re: Partnership — Blue Domes Travel Agency', time: '2h ago', status: 'replied', preview: '"Interested! Offering $75/night for 10+ bookings. Also have exclusive Registan access..."', ai: true },
    { from: 'nomad.kg@mail.ru', subject: 'Re: Nomad Journey Tours Partnership', time: '1d ago', status: 'replied', preview: '"Thank you for reaching out. We\'d love to join your platform. Our yurt camps have 4.9★..."', ai: true },
    { from: 'contact@kazadventure.kz', subject: 'Partnership Opportunity — SilkRoute.ai', time: '3d ago', status: 'sent', preview: 'Outbound: Hello Almaty Adventure Hub team, we discovered your tours while researching...', ai: false },
    { from: 'admin@silkrouteai.com', subject: 'Follow-up: Charyn Canyon Day Tours', time: '5d ago', status: 'sent', preview: 'Outbound: Just following up on our previous message regarding a partnership...', ai: true },
  ];
  const statusColors = { replied: '#4ADE80', sent: 'var(--gold)', draft: 'var(--text-muted)' };
  return `
  <div class="admin-header">
    <div>
      <div class="admin-title">✉️ Email Manager</div>
      <div class="admin-sub">AI-drafted outreach and reply tracking</div>
    </div>
    <button class="btn-primary" onclick="showToast('🤖','Drafting...','AI is drafting 3 new outreach emails for pending deals...')">🤖 Draft Outreach</button>
  </div>
  <div style="display:flex; flex-direction:column; gap:12px">
    ${emails.map(e => `
      <div style="background:rgba(255,255,255,0.04); border:1px solid var(--border); border-radius:16px; padding:20px 24px; cursor:pointer; transition:all 0.2s"
           onmouseover="this.style.background='rgba(255,255,255,0.07)'" onmouseout="this.style.background='rgba(255,255,255,0.04)'">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:8px">
          <div>
            <div style="font-weight:700; font-size:15px; margin-bottom:2px">${e.subject}</div>
            <div style="font-size:13px; color:var(--text-muted)">${e.from} · ${e.time}</div>
          </div>
          <div style="display:flex; gap:8px; align-items:center; flex-shrink:0">
            ${e.ai ? '<span class="ai-chip">🤖 AI</span>' : ''}
            <span style="background:rgba(255,255,255,0.06); color:${statusColors[e.status]}; padding:3px 10px; border-radius:6px; font-size:11px; font-weight:700; text-transform:uppercase">${e.status}</span>
          </div>
        </div>
        <div style="font-size:13px; color:rgba(255,255,255,0.6); line-height:1.6; font-style:italic">"${e.preview}"</div>
        ${e.status === 'replied' ? `
          <div style="margin-top:12px; display:flex; gap:8px">
            <button class="btn-primary" style="font-size:13px; padding:6px 16px" onclick="event.stopPropagation(); showToast('✅','Deal Accepted!','Generating listing draft with AI...')">✅ Accept Deal</button>
            <button class="btn-ghost" style="font-size:13px; padding:6px 16px" onclick="event.stopPropagation(); showToast('🤖','Counter-offer drafted','AI generated a counter-offer email.')">🤝 Counter-Offer</button>
          </div>` : ''}
      </div>`).join('')}
  </div>`;
}

// ── MODAL ─────────────────────────────────────────────────────────
function showModal(type) {
  const overlay = document.getElementById('modal-overlay');
  const content = document.getElementById('modal-content');
  overlay.classList.add('open');
  if (type === 'login') {
    content.innerHTML = `
      <div class="modal-title">Welcome back 👋</div>
      <div class="modal-sub">Sign in to manage your bookings</div>
      <div class="modal-field"><label>Email</label><input class="modal-input" type="email" placeholder="you@example.com" /></div>
      <div class="modal-field"><label>Password</label><input class="modal-input" type="password" placeholder="••••••••" /></div>
      <button class="modal-btn" onclick="closeModal(); showToast('✅','Signed in!','Welcome back to SilkRoute.ai')">Sign In</button>`;
  } else if (type === 'signup') {
    content.innerHTML = `
      <div class="modal-title">Create Account 🌏</div>
      <div class="modal-sub">Start discovering Central Asia deals</div>
      <div class="modal-field"><label>Full Name</label><input class="modal-input" placeholder="Your name" /></div>
      <div class="modal-field"><label>Email</label><input class="modal-input" type="email" placeholder="you@example.com" /></div>
      <div class="modal-field"><label>Password</label><input class="modal-input" type="password" placeholder="Create a password" /></div>
      <button class="modal-btn" onclick="closeModal(); showToast('🎉','Account Created!','Welcome to SilkRoute.ai — unlocking Central Asia deals for you.')">Create Account</button>`;
  } else if (type === 'booked') {
    content.innerHTML = `
      <div style="text-align:center; padding:16px 0">
        <div style="font-size:56px; margin-bottom:16px">🎉</div>
        <div class="modal-title">Inquiry Sent!</div>
        <div class="modal-sub" style="margin-bottom:24px">Our team will reach out within 24 hours to confirm your booking. No payment required now.</div>
        <div style="background:rgba(201,168,76,0.1); border:1px solid var(--border); border-radius:12px; padding:16px; text-align:left; margin-bottom:24px">
          <div style="font-size:12px; color:var(--text-muted); margin-bottom:4px">Booking Reference</div>
          <div style="font-size:20px; font-weight:800; color:var(--gold-light)">SR-2025-4891</div>
        </div>
        <button class="modal-btn" onclick="closeModal()">Close</button>
      </div>`;
  }
}

function closeModal() {
  document.getElementById('modal-overlay').classList.remove('open');
}

// ── TOAST ─────────────────────────────────────────────────────────
let toastTimer;
function showToast(icon, title, message) {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.innerHTML = `<div class="toast-icon">${icon}</div><div class="toast-text"><strong>${title}</strong>${message}</div>`;
  toast.style.display = 'flex';
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.style.display = 'none'; }, 4000);
}

// ── NAV SCROLL ────────────────────────────────────────────────────
window.addEventListener('scroll', () => {
  document.getElementById('nav').classList.toggle('scrolled', window.scrollY > 60);
});

// ── INIT ──────────────────────────────────────────────────────────
showPage('home');
