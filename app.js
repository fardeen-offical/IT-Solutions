/* DOM helpers */
const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => Array.from(r.querySelectorAll(s));

/* Theme toggle */
const themeToggle = $('#themeToggle');
const root = document.documentElement;
const savedTheme = localStorage.getItem('site-theme');
if (savedTheme) document.documentElement.setAttribute('data-theme', savedTheme);
function updateThemeUI() {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  themeToggle.textContent = isDark ? '☀️' : '🌙';
}
updateThemeUI();
themeToggle.addEventListener('click', () => {
  const cur = document.documentElement.getAttribute('data-theme');
  const next = cur === 'dark' ? '' : 'dark';
  if (next) document.documentElement.setAttribute('data-theme', next); else document.documentElement.removeAttribute('data-theme');
  localStorage.setItem('site-theme', next);
  updateThemeUI();
});

/* Mobile nav toggle */
const toggle = $('#mobileToggle');
const nav = $('#mainNav');
if (toggle) {
  toggle.addEventListener('click', () => {
    nav.classList.toggle('open');
    const open = nav.classList.contains('open');
    toggle.setAttribute('aria-expanded', open.toString());
    if (open) nav.style.display = 'flex'; else nav.style.display = 'none';
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 700) { nav.style.display = ''; nav.classList.remove('open'); toggle.setAttribute('aria-expanded','false'); }
    else if (!nav.classList.contains('open')) nav.style.display = 'none';
  });
}

/* Smooth scroll for internal links */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', ev => {
    const href = a.getAttribute('href');
    if (!href || href === '#') return;
    if (href.length > 1) {
      ev.preventDefault();
      const target = document.querySelector(href);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (nav.classList.contains('open')) { nav.classList.remove('open'); nav.style.display = 'none'; toggle.setAttribute('aria-expanded','false'); }
    }
  });
});

/* Typing headline (simple) */
const typedEl = document.querySelector('.typed');
const words = ['scalable products', 'beautiful interfaces', 'secure platforms', 'mobile experiences'];
let widx = 0, ch = 0, deleting = false;
function typeTick() {
  const word = words[widx];
  if (!deleting) {
    ch++;
    typedEl.textContent = word.slice(0,ch);
    if (ch === word.length) { deleting = true; setTimeout(typeTick, 900); return; }
    setTimeout(typeTick, 60);
  } else {
    ch--;
    typedEl.textContent = word.slice(0,ch);
    if (ch === 0) { deleting = false; widx = (widx+1)%words.length; setTimeout(typeTick, 300); return; }
    setTimeout(typeTick, 30);
  }
}
if (typedEl) typeTick();

/* Animated counters when visible */
function animateCounts() {
  const counts = $$('.count');
  counts.forEach(el => {
    const target = Number(el.dataset.target) || 0;
    if (el.__animated) return;
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 50) {
      el.__animated = true;
      let current = 0;
      const step = Math.max(1, Math.floor(target / 60));
      const id = setInterval(() => {
        current += step;
        if (current >= target) { el.textContent = target; clearInterval(id); }
        else el.textContent = current;
      }, 12);
    }
  });
}
window.addEventListener('scroll', animateCounts);
window.addEventListener('load', animateCounts);
animateCounts();

/* -----------------------
   Data (use your images here)
   ----------------------- */
const sampleProjects = [
  { title:'Travel Booking Platform', type:'web', img:'travel-apps-03.webp', desc:'Booking, payments & admin.'},
  { title:'Fitness App', type:'mobile', img:'Fitness-App-development-Main.jpg', desc:'Cross-platform with tracking.'},
  { title:'Brand & UI Revamp', type:'design', img:'images.jpeg', desc:'Branding & UI kit.'},
  { title:'E-Commerce Platform', type:'web', img:'e-commerce.png', desc:'Store with analytics.'},
  { title:'Delivery App', type:'mobile', img:'food.jpg', desc:'Real-time tracking.'},
  { title:'Marketing Site', type:'design', img:'marketing.webp', desc:'Conversion-optimized pages.'}
];

const sampleTeam = [
  { name:'Fardeen Ali', role:'Founder & Lead Developer', img:'My photo.jpg', linkedin:'#'},
  { name:'Sara Ahmed', role:'Product Designer', img:'sara.jpeg', linkedin:'#'},
  { name:'Mohsin Khan', role:'Mobile Engineer', img:'mohsin.jpeg', linkedin:'#'},
  { name:'Nadia Z', role:'QA & DevOps', img:'nadia.webp', linkedin:'#'}
];

const sampleTests = [
  { name:'Ali R.', text:'Excellent delivery and communication.'},
  { name:'Sarah P.', text:'Clean code, fast iterations and a professional team.'},
  { name:'Imran K.', text:'Helped scale our platform and improved reliability.'}
];

const samplePosts = [
  { title:'Scaling Node Apps', img:'images/post1.jpg', desc:'Tips to keep Node.js apps reliable.' },
  { title:'Design Systems 101', img:'images/post2.jpg', desc:'How a design system speeds development.' },
  { title:'Effective CI/CD', img:'images/post3.jpg', desc:'Automating deployments safely.' }
];

/* -----------------------
   Render functions
   ----------------------- */
function renderProjects() {
  const container = $('#projects');
  container.innerHTML = sampleProjects.map((p, i) => `
    <div class="project" data-type="${p.type}" tabindex="0" data-index="${i}">
      <img src="${p.img}" alt="${p.title}">
      <div class="pbody"><h4>${p.title}</h4><p class="muted">${p.desc}</p></div>
    </div>
  `).join('');
}

function renderTeam() {
  const container = $('#teamGrid');
  container.innerHTML = sampleTeam.map(m => `
    <div class="member">
      <img src="${m.img}" alt="${m.name}">
      <h4>${m.name}</h4><p class="muted">${m.role}</p>
      <div class="socials"><a href="${m.linkedin}" aria-label="${m.name} LinkedIn">LinkedIn</a></div>
    </div>
  `).join('');
}

function renderTests() {
  const container = $('#testGrid');
  container.innerHTML = sampleTests.map(t => `
    <div class="test"><p>"${t.text}"</p><strong>- ${t.name}</strong></div>
  `).join('');
}

function renderPosts() {
  const container = $('#blogList');
  container.innerHTML = samplePosts.map(p => `
    <article class="post"><img src="${p.img}" alt="${p.title}"><div class="pb"><h4>${p.title}</h4><p class="muted">${p.desc}</p></div></article>
  `).join('');
}

/* initialize render */
renderProjects(); renderTeam(); renderTests(); renderPosts();

/* -----------------------
   Portfolio filters
   ----------------------- */
$$('.filters button').forEach(btn => {
  btn.addEventListener('click', () => {
    $$('.filters button').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const f = btn.dataset.filter;
    $$('.project').forEach(p => { p.style.display = (f === 'all' || p.dataset.type === f) ? '' : 'none'; });
  });
});

/* -----------------------
   Lightbox for projects
   ----------------------- */
const lb = $('#lightbox');
const lbContent = $('.lb-content', lb);
const lbClose = $('.lb-close', lb);
function openLightbox(index) {
  const p = sampleProjects[index];
  lbContent.innerHTML = `
    <div style="display:flex;gap:16px;flex-wrap:wrap">
      <div style="flex:1;min-width:260px"><img src="${p.img}" alt="${p.title}" style="width:100%;border-radius:10px"></div>
      <div style="flex:1;min-width:260px">
        <h3>${p.title}</h3><p class="muted">${p.desc}</p>
        <p><strong>Category:</strong> ${p.type}</p>
        <p><a class="btn btn-primary" href="#contact">Request similar project</a></p>
      </div>
    </div>
  `;
  lb.classList.add('open'); lb.setAttribute('aria-hidden','false');
  lbClose.focus();
}
function closeLightbox() { lb.classList.remove('open'); lb.setAttribute('aria-hidden','true'); }
document.addEventListener('click', ev => {
  const p = ev.target.closest('.project');
  if (p) { openLightbox(Number(p.dataset.index)); return; }
});
lbClose.addEventListener('click', closeLightbox);
lb.addEventListener('click', ev => { if (ev.target === lb) closeLightbox(); });
document.addEventListener('keyup', e => { if (e.key === 'Escape') closeLightbox(); });

/* -----------------------
   Simple testimonials slider (auto)
   ----------------------- */
let testIndex = 0;
function showTestimonial() {
  const grid = $('#testGrid');
  const nodes = grid.children;
  if (!nodes.length) return;
  Array.from(nodes).forEach((n,i)=> n.style.opacity = i===testIndex ? '1' : '0.2');
  testIndex = (testIndex + 1) % nodes.length;
}
setInterval(showTestimonial, 3000);
showTestimonial();

/* -----------------------
   Contact form submit (mock)
   ----------------------- */
const contactForm = $('#contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const status = $('#formStatus');
    const data = {
      name: $('#name').value.trim(),
      email: $('#email').value.trim(),
      subject: $('#subject').value.trim(),
      message: $('#message').value.trim()
    };
    if (!data.name || !data.email || !data.subject || !data.message) {
      status.textContent = '❌ Please fill all fields.'; status.style.color = 'crimson'; return;
    }
    status.textContent = 'Sending...'; status.style.color = '#555';
    try {
      // If you have an API endpoint, replace the fetch URL
      const res = await fetch('/api/contact', {
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body: JSON.stringify(data)
      });
      if (res.ok) {
        const json = await res.json().catch(()=>({message:'Message sent.'}));
        status.textContent = json.message || '✅ Message sent.'; status.style.color = 'green';
        contactForm.reset();
      } else {
        const json = await res.json().catch(()=>({message:'Failed to send.'}));
        status.textContent = json.message || '❌ Failed to send message.'; status.style.color = 'crimson';
      }
    } catch (err) {
      // fallback for no-backend: simulate success
      console.warn(err);
      status.textContent = '✅ Message sent (simulated).'; status.style.color = 'green';
      contactForm.reset();
    }
  });
}

/* Accessibility small helpers */
document.addEventListener('keyup', (e) => {
  if (e.key === 'Escape') {
    if (nav && nav.classList.contains('open')) {
      nav.classList.remove('open'); nav.style.display = 'none'; toggle.setAttribute('aria-expanded','false');
    }
  }
});
