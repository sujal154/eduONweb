/* =========================================================
   eduONweb — app logic
   ========================================================= */

document.getElementById('year').textContent = new Date().getFullYear();

/* ---------------------------------------------------------
   DATA
--------------------------------------------------------- */
const COLORS = ['#14213D', '#0F9D8C', '#F4A300', '#E0566B', '#5B5A55'];

const COURSES = [
  { id:1,  title:"Python for Absolute Beginners", instructor:"Maya Chen", category:"Development", emoji:"🐍", bg:"#E8F3F1", rating:4.8, reviews:12400, students:84000, price:499, oldPrice:1999, badge:"Bestseller", level:"Beginner", hours:18,
    desc:"Start from zero and build real scripts in your first week. Covers syntax, data structures, file handling, and three mini-projects you can show off.",
    curriculum:["Setting up your environment","Variables, loops & functions","Working with files and data","Capstone: build a budget tracker"] },
  { id:2,  title:"UI/UX Design: From Wireframe to Prototype", instructor:"Daniel Cruz", category:"Design", emoji:"🎨", bg:"#FBE9D0", rating:4.9, reviews:8900, students:51000, price:699, oldPrice:2499, badge:"Hot & New", level:"Beginner", hours:22,
    desc:"Learn the full design process — research, wireframes, high-fidelity mockups, and interactive prototypes in Figma.",
    curriculum:["Design thinking basics","Wireframing fast","Visual design systems","Prototyping & handoff"] },
  { id:3,  title:"Excel from Zero to Analyst", instructor:"Priya Nair", category:"Business", emoji:"📊", bg:"#E4ECF7", rating:4.7, reviews:15600, students:120000, price:349, oldPrice:1499, badge:"Bestseller", level:"Beginner", hours:14,
    desc:"Formulas, pivot tables, dashboards, and the keyboard shortcuts that separate analysts from everyone else.",
    curriculum:["Formulas & functions","Pivot tables & charts","Building dashboards","Automating with macros"] },
  { id:4,  title:"Data Science with Python", instructor:"Maya Chen", category:"Data", emoji:"📈", bg:"#E8F3F1", rating:4.8, reviews:9400, students:62000, price:799, oldPrice:2999, badge:"Trending", level:"Intermediate", hours:30,
    desc:"Pandas, NumPy, visualization, and a full machine-learning workflow from raw CSV to deployed model.",
    curriculum:["NumPy & Pandas essentials","Exploratory data analysis","Intro to machine learning","Final project: predictive model"] },
  { id:5,  title:"Public Speaking with Confidence", instructor:"Tariq Hassan", category:"Personal", emoji:"🎤", bg:"#FBE0E5", rating:4.9, reviews:6100, students:33000, price:399, oldPrice:1299, badge:"Hot & New", level:"All levels", hours:9,
    desc:"Beat the nerves, structure a talk in minutes, and hold a room — practical drills, not just theory.",
    curriculum:["Conquering stage fright","Structuring any talk","Body language & voice","Q&A handling"] },
  { id:6,  title:"Digital Marketing Masterclass", instructor:"Sofia Marin", category:"Marketing", emoji:"📣", bg:"#FBE9D0", rating:4.6, reviews:11200, students:74000, price:599, oldPrice:1999, badge:"Bestseller", level:"Beginner", hours:20,
    desc:"SEO, paid ads, email funnels, and analytics — everything to run a campaign end to end.",
    curriculum:["SEO fundamentals","Paid social & search ads","Email funnels that convert","Reading the analytics"] },
  { id:7,  title:"JavaScript: The Complete Guide", instructor:"Daniel Cruz", category:"Development", emoji:"💻", bg:"#E4ECF7", rating:4.8, reviews:21000, students:158000, price:649, oldPrice:2299, badge:"Bestseller", level:"Intermediate", hours:34,
    desc:"From the basics to async/await, the DOM, and building a real single-page app from scratch.",
    curriculum:["JS fundamentals","DOM & events","Async JS & APIs","Build a SPA project"] },
  { id:8,  title:"Graphic Design with Adobe Illustrator", instructor:"Lena Brooks", category:"Design", emoji:"✏️", bg:"#E8F3F1", rating:4.7, reviews:5300, students:29000, price:549, oldPrice:1799, badge:"Hot & New", level:"Beginner", hours:16,
    desc:"Vector fundamentals, branding kits, and a portfolio-ready logo project, taught step by step.",
    curriculum:["Vector tools 101","Typography & color","Logo design project","Exporting for print & web"] },
  { id:9,  title:"Financial Modeling for Startups", instructor:"Priya Nair", category:"Business", emoji:"💰", bg:"#FBE0E5", rating:4.8, reviews:4100, students:18000, price:899, oldPrice:2999, badge:"Trending", level:"Advanced", hours:12,
    desc:"Build investor-ready models: revenue forecasts, runway, cap tables, and scenario planning.",
    curriculum:["Revenue modeling","Cap tables explained","Scenario & sensitivity analysis","Pitching the numbers"] },
  { id:10, title:"SQL for Data Analysis", instructor:"Omar Said", category:"Data", emoji:"🗄️", bg:"#E4ECF7", rating:4.7, reviews:8700, students:55000, price:449, oldPrice:1599, badge:"Bestseller", level:"Beginner", hours:11,
    desc:"Query, join, and analyze real datasets — the exact SQL skills analysts use every day.",
    curriculum:["SELECT & filtering","Joins demystified","Aggregations & window functions","Real-world case study"] },
  { id:11, title:"Mindfulness & Stress Management", instructor:"Tariq Hassan", category:"Personal", emoji:"🧘", bg:"#FBE9D0", rating:4.9, reviews:7600, students:41000, price:299, oldPrice:999, badge:"Hot & New", level:"All levels", hours:6,
    desc:"Short daily practices grounded in research, designed to fit into a genuinely busy schedule.",
    curriculum:["Why mindfulness works","5-minute daily practices","Handling stress spikes","Building the habit"] },
  { id:12, title:"Social Media Strategy 2026", instructor:"Sofia Marin", category:"Marketing", emoji:"📱", bg:"#E8F3F1", rating:4.6, reviews:6800, students:37000, price:399, oldPrice:1399, badge:"Trending", level:"Beginner", hours:10,
    desc:"Platform-by-platform playbooks, content calendars, and how to actually measure what matters.",
    curriculum:["Platform playbooks","Content calendars","Community management","Measuring real ROI"] },
];

const INSTRUCTORS = [
  { name:"Maya Chen", role:"Data Scientist, ex-Google", students:146000 },
  { name:"Daniel Cruz", role:"Senior Product Designer", students:209000 },
  { name:"Priya Nair", role:"Finance Lead, fintech founder", students:138000 },
  { name:"Tariq Hassan", role:"Communications Coach", students:74000 },
];

const TESTIMONIALS = [
  { name:"Aisha K.", role:"Switched into UX after 8 weeks", quote:"I went from spreadsheets to a full UX portfolio in two months. The wireframe-to-prototype course was the actual turning point.", course:"UI/UX Design" },
  { name:"Marcus T.", role:"Now a junior data analyst", quote:"The SQL course explained joins in a way three YouTube videos never managed. Worth it for that lesson alone.", course:"SQL for Data Analysis" },
  { name:"Priya R.", role:"Runs a 3-person agency", quote:"Finally finishing what I started — the bite-sized lessons fit around client work instead of fighting it.", course:"Digital Marketing Masterclass" },
  { name:"Jonas B.", role:"Career switcher, ex-teacher", quote:"Python for Beginners didn't assume anything. I built my first script in lesson two and never looked back.", course:"Python for Absolute Beginners" },
];

/* ---------------------------------------------------------
   STATE
--------------------------------------------------------- */
let state = {
  category: 'all',
  sort: 'popular',
  visibleCount: 8,
  cart: new Set(),
};

/* ---------------------------------------------------------
   HEADER: scroll shadow, mobile drawer, search overlay
--------------------------------------------------------- */
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.style.boxShadow = window.scrollY > 10 ? '0 4px 18px rgba(20,33,61,0.08)' : 'none';
  document.getElementById('backToTop').classList.toggle('show', window.scrollY > 700);
});

const hamburger = document.getElementById('hamburger');
const drawer = document.getElementById('mobileDrawer');
const backdrop = document.getElementById('drawerBackdrop');
function toggleDrawer(open){
  hamburger.classList.toggle('open', open);
  drawer.classList.toggle('open', open);
  backdrop.classList.toggle('open', open);
}
hamburger.addEventListener('click', () => toggleDrawer(!drawer.classList.contains('open')));
backdrop.addEventListener('click', () => toggleDrawer(false));
drawer.querySelectorAll('a').forEach(a => a.addEventListener('click', () => toggleDrawer(false)));

const searchOverlay = document.getElementById('searchOverlay');
const globalSearch = document.getElementById('globalSearch');
document.getElementById('searchToggle').addEventListener('click', () => {
  searchOverlay.classList.add('open');
  setTimeout(() => globalSearch.focus(), 250);
});
document.getElementById('searchClose').addEventListener('click', () => searchOverlay.classList.remove('open'));

function renderSearchResults(query){
  const box = document.getElementById('searchResults');
  box.innerHTML = '';
  if(!query.trim()){ return; }
  const q = query.toLowerCase();
  const matches = COURSES.filter(c =>
    c.title.toLowerCase().includes(q) ||
    c.category.toLowerCase().includes(q) ||
    c.instructor.toLowerCase().includes(q)
  ).slice(0, 6);

  if(matches.length === 0){
    box.innerHTML = `<p style="color:var(--text-soft); font-size:0.9rem;">No courses match "${escapeHtml(query)}" — try a different keyword.</p>`;
    return;
  }
  matches.forEach(c => {
    const row = document.createElement('div');
    row.className = 'search-result-item';
    row.innerHTML = `<strong>${escapeHtml(c.title)}</strong><span class="tag">${c.category}</span>`;
    row.addEventListener('click', () => { openModal(c.id); searchOverlay.classList.remove('open'); });
    box.appendChild(row);
  });
}
globalSearch.addEventListener('input', e => renderSearchResults(e.target.value));

function escapeHtml(str){
  const d = document.createElement('div');
  d.textContent = str;
  return d.innerHTML;
}

/* hero search */
document.getElementById('heroSearchForm').addEventListener('submit', e => {
  e.preventDefault();
  const val = document.getElementById('heroSearchInput').value;
  jumpToCoursesWithQuery(val);
});
document.querySelectorAll('.tag-chip').forEach(btn => {
  btn.addEventListener('click', () => jumpToCoursesWithQuery(btn.dataset.tag));
});
function jumpToCoursesWithQuery(query){
  document.getElementById('courses').scrollIntoView({ behavior:'smooth' });
  state.category = 'all';
  state.activeQuery = query;
  syncTabsUI();
  renderCourses();
}

/* ---------------------------------------------------------
   STAT COUNTERS (animate on scroll into view)
--------------------------------------------------------- */
const statObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      animateCounters();
      statObserver.disconnect();
    }
  });
}, { threshold:0.4 });
statObserver.observe(document.getElementById('statStrip'));

function animateCounters(){
  document.querySelectorAll('.stat').forEach(stat => {
    const target = parseInt(stat.dataset.target, 10);
    const numEl = stat.querySelector('.stat-num');
    const suffix = numEl.dataset.suffix || '';
    const duration = 1400;
    const start = performance.now();
    function tick(now){
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.floor(eased * target);
      numEl.textContent = formatNumber(value) + suffix;
      if(progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  });

  // progress ring
  const ring = document.getElementById('ringFg');
  const ringText = document.getElementById('ringText');
  const pct = 43;
  const circumference = 251.2;
  ring.style.strokeDashoffset = circumference - (pct/100)*circumference;
  let cur = 0;
  const ringTimer = setInterval(() => {
    cur++;
    ringText.textContent = cur + '%';
    if(cur >= pct) clearInterval(ringTimer);
  }, 1400/pct);
}
function formatNumber(n){
  if(n >= 1000000) return (n/1000000).toFixed(1).replace(/\.0$/,'') + 'M';
  if(n >= 1000) return (n/1000).toFixed(n % 1000 === 0 ? 0 : 1).replace(/\.0$/,'') + 'K';
  return n.toString();
}

/* ---------------------------------------------------------
   CATEGORY TABS
--------------------------------------------------------- */
const tabRow = document.getElementById('categoryTabs');
tabRow.addEventListener('click', e => {
  const btn = e.target.closest('.tab');
  if(!btn) return;
  state.category = btn.dataset.category;
  state.activeQuery = '';
  state.visibleCount = 8;
  syncTabsUI();
  renderCourses();
});
function syncTabsUI(){
  tabRow.querySelectorAll('.tab').forEach(t => t.classList.toggle('active', t.dataset.category === state.category));
}

document.getElementById('sortSelect').addEventListener('change', e => {
  state.sort = e.target.value;
  renderCourses();
});

document.getElementById('loadMoreBtn').addEventListener('click', () => {
  state.visibleCount += 4;
  renderCourses();
});

/* ---------------------------------------------------------
   RENDER COURSES
--------------------------------------------------------- */
const courseGrid = document.getElementById('courseGrid');

function getFilteredCourses(){
  let list = COURSES.slice();
  if(state.category !== 'all'){
    list = list.filter(c => c.category === state.category);
  }
  if(state.activeQuery){
    const q = state.activeQuery.toLowerCase();
    list = list.filter(c =>
      c.title.toLowerCase().includes(q) ||
      c.category.toLowerCase().includes(q)
    );
  }
  switch(state.sort){
    case 'rating': list.sort((a,b) => b.rating - a.rating); break;
    case 'priceLow': list.sort((a,b) => a.price - b.price); break;
    case 'priceHigh': list.sort((a,b) => b.price - a.price); break;
    default: list.sort((a,b) => b.students - a.students);
  }
  return list;
}

function renderCourses(){
  const list = getFilteredCourses();
  const visible = list.slice(0, state.visibleCount);
  courseGrid.innerHTML = '';

  if(visible.length === 0){
    courseGrid.innerHTML = `<p style="grid-column:1/-1; color:var(--text-soft); text-align:center; padding:40px 0;">No courses found here yet — try another tab or search term.</p>`;
    document.getElementById('loadMoreBtn').style.display = 'none';
    return;
  }

  visible.forEach(c => courseGrid.appendChild(buildCourseCard(c)));
  document.getElementById('loadMoreBtn').style.display = list.length > state.visibleCount ? 'inline-flex' : 'none';
}

function buildCourseCard(c){
  const card = document.createElement('article');
  card.className = 'course-card';
  card.innerHTML = `
    <div class="course-thumb" style="background:${c.bg}">
      <span class="course-badge">${c.badge}</span>
      <span>${c.emoji}</span>
    </div>
    <div class="course-body">
      <span class="course-cat">${c.category}</span>
      <h3 class="course-title">${escapeHtml(c.title)}</h3>
      <span class="course-instructor">${c.instructor}</span>
      <div class="course-rating"><span class="stars">★ ${c.rating}</span><span>(${formatNumber(c.reviews)})</span></div>
      <div class="course-footer">
        <span class="course-price"><span class="old">₹${c.oldPrice}</span>₹${c.price}</span>
        <button class="add-btn" data-id="${c.id}" aria-label="Add to cart">${state.cart.has(c.id) ? '✓' : '+'}</button>
      </div>
    </div>
  `;
  card.querySelector('.course-thumb').addEventListener('click', () => openModal(c.id));
  card.querySelector('.course-title').addEventListener('click', () => openModal(c.id));
  const addBtn = card.querySelector('.add-btn');
  if(state.cart.has(c.id)) addBtn.classList.add('added');
  addBtn.addEventListener('click', e => {
    e.stopPropagation();
    toggleCart(c, addBtn);
  });
  return card;
}

function toggleCart(course, btn){
  if(state.cart.has(course.id)){
    state.cart.delete(course.id);
    btn.classList.remove('added');
    btn.textContent = '+';
    showToast(`Removed "${course.title}" from cart`);
  } else {
    state.cart.add(course.id);
    btn.classList.add('added');
    btn.textContent = '✓';
    showToast(`Added "${course.title}" to cart`);
  }
  document.getElementById('cartCount').textContent = state.cart.size;
}

/* ---------------------------------------------------------
   MODAL
--------------------------------------------------------- */
const modalBackdrop = document.getElementById('modalBackdrop');
function openModal(id){
  const c = COURSES.find(x => x.id === id);
  if(!c) return;
  document.getElementById('modalBody').innerHTML = `
    <span class="course-cat">${c.category} · ${c.level}</span>
    <h2>${escapeHtml(c.title)}</h2>
    <div class="modal-meta">
      <span>👤 ${c.instructor}</span>
      <span>★ ${c.rating} (${formatNumber(c.reviews)} reviews)</span>
      <span>⏱ ${c.hours} hours</span>
      <span>🎓 ${formatNumber(c.students)} students</span>
    </div>
    <p class="modal-desc">${escapeHtml(c.desc)}</p>
    <strong>What you'll cover</strong>
    <ul class="curriculum">
      ${c.curriculum.map((step,i) => `<li><span>${i+1}. ${escapeHtml(step)}</span><span>${5+i*3} min</span></li>`).join('')}
    </ul>
    <div class="modal-actions">
      <button class="btn btn-primary" id="modalAddBtn">${state.cart.has(c.id) ? 'Added to cart ✓' : `Add to cart — ₹${c.price}`}</button>
      <button class="btn btn-ghost" id="modalCloseBtn2">Keep browsing</button>
    </div>
  `;
  document.getElementById('modalAddBtn').addEventListener('click', () => {
    const btn = document.getElementById('modalAddBtn');
    toggleCart(c, { classList:{ add(){}, remove(){} } });
    btn.textContent = state.cart.has(c.id) ? 'Added to cart ✓' : `Add to cart — ₹${c.price}`;
    renderCourses();
  });
  document.getElementById('modalCloseBtn2').addEventListener('click', closeModal);
  modalBackdrop.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeModal(){
  modalBackdrop.classList.remove('open');
  document.body.style.overflow = '';
}
document.getElementById('modalClose').addEventListener('click', closeModal);
modalBackdrop.addEventListener('click', e => { if(e.target === modalBackdrop) closeModal(); });
document.addEventListener('keydown', e => {
  if(e.key === 'Escape'){
    closeModal();
    searchOverlay.classList.remove('open');
    toggleDrawer(false);
  }
});

/* ---------------------------------------------------------
   TOAST
--------------------------------------------------------- */
let toastTimer;
function showToast(msg){
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
}

/* ---------------------------------------------------------
   INSTRUCTORS
--------------------------------------------------------- */
const instructorRow = document.getElementById('instructorRow');
INSTRUCTORS.forEach((ins, i) => {
  const card = document.createElement('div');
  card.className = 'instructor-card';
  const initials = ins.name.split(' ').map(p => p[0]).join('');
  card.innerHTML = `
    <div class="instructor-avatar" style="background:${COLORS[i % COLORS.length]}">${initials}</div>
    <h4>${ins.name}</h4>
    <p>${ins.role}</p>
    <p style="margin-top:6px; font-family:var(--font-mono); font-size:0.75rem; color:var(--teal);">${formatNumber(ins.students)} students</p>
  `;
  instructorRow.appendChild(card);
});

/* ---------------------------------------------------------
   TESTIMONIAL SLIDER
--------------------------------------------------------- */
const track = document.getElementById('testimonialTrack');
const dotsWrap = document.getElementById('testimonialDots');
let tIndex = 0;

TESTIMONIALS.forEach((t, i) => {
  const card = document.createElement('div');
  card.className = 'testimonial-card' + (i === 0 ? ' active' : '');
  const initials = t.name.split(' ').map(p => p[0]).join('');
  card.innerHTML = `
    <p class="quote">"${escapeHtml(t.quote)}"</p>
    <div class="testimonial-author">
      <div class="avatar" style="background:${COLORS[i % COLORS.length]}">${initials}</div>
      <div><strong>${t.name}</strong><span>${t.role} · ${t.course}</span></div>
    </div>
  `;
  track.appendChild(card);

  const dot = document.createElement('button');
  dot.className = 'sdot' + (i === 0 ? ' active' : '');
  dot.addEventListener('click', () => goToTestimonial(i));
  dotsWrap.appendChild(dot);
});

function goToTestimonial(i){
  tIndex = (i + TESTIMONIALS.length) % TESTIMONIALS.length;
  track.querySelectorAll('.testimonial-card').forEach((c, idx) => c.classList.toggle('active', idx === tIndex));
  dotsWrap.querySelectorAll('.sdot').forEach((d, idx) => d.classList.toggle('active', idx === tIndex));
}
document.getElementById('testimonialPrev').addEventListener('click', () => goToTestimonial(tIndex - 1));
document.getElementById('testimonialNext').addEventListener('click', () => goToTestimonial(tIndex + 1));
let autoSlide = setInterval(() => goToTestimonial(tIndex + 1), 6000);
document.querySelector('.testimonial-slider').addEventListener('mouseenter', () => clearInterval(autoSlide));
document.querySelector('.testimonial-slider').addEventListener('mouseleave', () => { autoSlide = setInterval(() => goToTestimonial(tIndex + 1), 6000); });

/* ---------------------------------------------------------
   NEWSLETTER
--------------------------------------------------------- */
document.getElementById('newsletterForm').addEventListener('submit', e => {
  e.preventDefault();
  const email = document.getElementById('newsletterEmail').value;
  const msg = document.getElementById('newsletterMsg');
  if(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
    msg.textContent = `You're in! A welcome note is on its way to ${email}.`;
    e.target.reset();
    showToast('Subscribed to the eduONweb newsletter 📬');
  } else {
    msg.textContent = 'Hmm, that email doesn\'t look quite right — try again.';
  }
});

/* ---------------------------------------------------------
   BACK TO TOP
--------------------------------------------------------- */
document.getElementById('backToTop').addEventListener('click', () => {
  window.scrollTo({ top:0, behavior:'smooth' });
});

/* ---------------------------------------------------------
   INIT
--------------------------------------------------------- */
renderCourses();
