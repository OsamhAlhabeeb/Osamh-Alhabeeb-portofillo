/* ================================================================
   OSAMH ALHABBEEB — PORTFOLIO APP.JS
   Full features: Particles · Tech Icons · Admin · Real-time API
   ================================================================ */

const API = '';

/* ──────────────────────────────────────────────
   DATA STORE
────────────────────────────────────────────── */
let siteData = {};

async function loadData() {
  try {
    const res = await fetch(`${API}/api/data`);
    siteData = await res.json();
  } catch {
    siteData = getDefaults();
  }
  renderApp();
}

function getDefaults() {
  return {
    name:'Osamh Alhabbeeb', nameAr:'م. أسامة مطهر الحبيب',
    title:'Senior Systems Architect & IT Solutions Engineer',
    titleAr:'هندسة الحلول الرقمية | معمارية البيانات الضخمة | تطوير الأنظمة عالية الأداء',
    bio:'مهندس تقنية معلومات متخصص في تصميم وهندسة الأنظمة المؤسسية المعقدة. أبني أصولاً تقنية عالية الأداء قابلة للتوسع والاستقرار لدعم نمو الشركات.',
    email:'osamhzaid@gmail.com',
    linkedin:'https://www.linkedin.com/in/osamh-al-habeeb-6b236a312',
    telegram:'https://t.me/Osamh_alhabeeb',
    whatsapp:'https://wa.me/+967777162716',
    instagram:'https://www.instagram.com/osamhalhabeeb',
    facebook:'https://www.facebook.com/share/18i3sY9EEH/',
    github:'https://github.com/OsamhAlhabeeb',
    discord:'https://discordapp.com/users/osamh_alhabeeb',
    location:'Yemen',
    photo:'/static/profile.jpg',
    adminPassword:'admin2024',
    stat1Value:'3+',  stat1Label:'Years Exp.',
    stat2Value:'30+', stat2Label:'Projects',
    stat3Value:'15+', stat3Label:'Clients',
    stat4Value:'5+',  stat4Label:'Systems',
    roleCard1:'Senior Systems Architect',
    roleCard2:'IT Solutions Engineer',
    roleCard3:'Data Architect',
    roleCard4:'Enterprise Designer',
    tgChannelName:'قناة Eng. Osamh IT',
    tgChannelUrl:'https://t.me/Eng_osamh_IT',
    tgChannelDesc:'منشورات تقنية في هندسة الأنظمة والبرمجة وتكنولوجيا المعلومات',
    tgCommunityName:'مجتمع Osamh Engineering Hub',
    tgCommunityUrl:'https://t.me/Osamh_Engineering_Hub_IT',
    tgCommunityDesc:'مجتمع تقني متخصص في هندسة الأنظمة وتطوير البرمجيات',
  };
}

async function saveToServer(updates) {
  Object.assign(siteData, updates);
  try {
    await fetch(`${API}/api/data`, {
      method:'POST', headers:{'Content-Type':'application/json'},
      body: JSON.stringify(updates)
    });
  } catch(e) { console.warn('Save failed:', e); }
}

/* ──────────────────────────────────────────────
   THEME
────────────────────────────────────────────── */
let theme = localStorage.getItem('theme') || 'dark';
function applyTheme() {
  document.body.className = theme;
  const btn = document.getElementById('theme-btn');
  if (btn) btn.innerHTML = theme === 'dark' ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
}
function toggleTheme() {
  theme = theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem('theme', theme);
  applyTheme();
}

/* ──────────────────────────────────────────────
   NAV CONFIG
────────────────────────────────────────────── */
const NAV = [
  {id:'home',         label:'Home',           icon:'fas fa-home'},
  {id:'stack',        label:'Technical Stack', icon:'fas fa-layer-group'},
  {id:'achievements', label:'Achievements',    icon:'fas fa-trophy'},
  {id:'projects',     label:'Projects',        icon:'fas fa-briefcase'},
  {id:'contact',      label:'Contact',         icon:'fas fa-envelope'},
];

/* ================================================================
   MAIN RENDER
   ================================================================ */
function renderApp() {
  applyTheme();
  const app = document.getElementById('app');
  app.innerHTML = `
    <div class="bg-gradient"></div>
    <div class="orb orb-1"></div>
    <div class="orb orb-2"></div>
    <div class="orb orb-3"></div>
    <canvas id="bg-canvas"></canvas>
    ${renderNav()}
    <div class="mobile-menu" id="mobile-menu">
      ${NAV.map(i=>`<a href="#${i.id}" onclick="closeMobile()">
        <i class="${i.icon}"></i>${i.label}
      </a>`).join('')}
    </div>
    <main>
      ${renderHero()}
      ${renderStack()}
      ${renderValues()}
      ${renderAchievements()}
      ${renderProjects()}
      ${renderContact()}
    </main>
    ${renderSocial()}
    <footer>
      <p dir="ltr">© ${new Date().getFullYear()} <span style="color:var(--blue-l)">${siteData.name||'Osamh Alhabbeeb'}</span> — Senior Systems Architect</p>
    </footer>
    ${renderLoginModal()}
    ${renderAdminDashboard()}
  `;
  initAll();
}

/* ================================================================
   NAVBAR
   ================================================================ */
function renderNav() {
  return `
  <nav id="navbar">
    <div class="nav-logo" onclick="scrollTo({top:0,behavior:'smooth'})">osamh<span>.</span></div>
    <div class="nav-links-wrap">
      <ul class="nav-links">
        ${NAV.map((n,i)=>`
          <li><a href="#${n.id}" class="${i===0?'active':''}" data-sec="${n.id}">
            <i class="${n.icon}"></i>${n.label}
          </a></li>`).join('')}
      </ul>
    </div>
    <div class="nav-right">
      <button class="theme-btn" id="theme-btn" onclick="toggleTheme()" title="Toggle theme">
        <i class="fas fa-sun"></i>
      </button>
      <a href="${siteData.telegram||'#contact'}" target="_blank" class="nav-cta" id="nav-cta-link">
        <i class="fab fa-telegram"></i><span class="nav-cta-text">Let's Talk</span>
      </a>
    </div>
    <button class="nav-mobile-btn" onclick="toggleMobile()"><i class="fas fa-bars"></i></button>
  </nav>`;
}

/* ================================================================
   HERO SECTION
   ================================================================ */
function renderHero() {
  const d = siteData;
  const nameParts = (d.name||'Osamh Alhabbeeb').split(' ');
  const firstName = nameParts[0];
  const lastName  = nameParts.slice(1).join(' ');
  return `
  <section id="home">
    <div class="hero-3col">

      <!-- LEFT: Name + Title + CTA -->
      <div class="hero-left fade-in-up">
        <p class="hero-greeting">Hello, I'm</p>
        <h1 class="hero-name fade-in-up d1">${firstName} <span>${lastName}</span></h1>
        <p class="hero-title fade-in-up d2">${d.title||''}</p>
        <p class="hero-arabic fade-in-up d2">${d.titleAr||''}</p>
        <div class="hero-actions fade-in-up d3">
          <a href="${d.telegram||'#contact'}" target="_blank" class="btn-primary" id="hero-tg-btn">
            <i class="fab fa-telegram"></i>Let's Talk
          </a>
          <a href="#contact" class="btn-secondary">
            <i class="fas fa-envelope"></i>Contact
          </a>
        </div>
      </div>

      <!-- CENTER: Photo -->
      <div class="hero-center fade-in-up d2">
        <div class="hero-image-wrap" id="hero-photo-wrap">
          <div class="hero-glow-1"></div>
          <div class="hero-glow-2"></div>
          <div class="hero-glow-3"></div>
          <img
            src="${d.photo||'/static/profile.jpg'}"
            alt="${d.name||'Osamh'}"
            class="hero-photo" id="hero-photo"
            onerror="this.src='/static/profile.jpg'"
            ondblclick="openLogin()"
          />
          <div class="hero-admin-label"><i class="fas fa-cog" style="margin-left:5px"></i>Admin</div>
          <div class="role-cards" id="role-cards">
            <div class="role-card role-card-1" id="rc1"><i class="fas fa-server"></i><span>${d.roleCard1||'Senior Systems Architect'}</span></div>
            <div class="role-card role-card-2" id="rc2"><i class="fas fa-network-wired"></i><span>${d.roleCard2||'IT Solutions Engineer'}</span></div>
            <div class="role-card role-card-3" id="rc3"><i class="fas fa-database"></i><span>${d.roleCard3||'Data Architect'}</span></div>
            <div class="role-card role-card-4" id="rc4"><i class="fas fa-drafting-compass"></i><span>${d.roleCard4||'Enterprise Designer'}</span></div>
          </div>
        </div>
      </div>

      <!-- RIGHT: Bio + Stats -->
      <div class="hero-right fade-in-up d3">
        <p class="hero-bio">${d.bio||''}</p>
        <div class="hero-stats">
          <div class="stat-card"><div class="stat-num">${d.stat1Value||'8+'}</div><div class="stat-label">${d.stat1Label||'Years Exp.'}</div></div>
          <div class="stat-card"><div class="stat-num">${d.stat2Value||'30+'}</div><div class="stat-label">${d.stat2Label||'Projects'}</div></div>
          <div class="stat-card"><div class="stat-num">${d.stat3Value||'15+'}</div><div class="stat-label">${d.stat3Label||'Clients'}</div></div>
          <div class="stat-card"><div class="stat-num">${d.stat4Value||'5+'}</div><div class="stat-label">${d.stat4Label||'Systems'}</div></div>
        </div>
      </div>

    </div>
  </section>`;
}

/* ================================================================
   TECHNICAL STACK
   ================================================================ */
const STACK = [
  { icon:'fas fa-code', title:'Backend Engineering',
    desc:'تطوير وهندسة تطبيقات الخادم باستخدام أحدث المعايير المعمارية',
    skills:[
      {name:'Java',              pct:90, img:'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg'},
      {name:'Design Patterns',   pct:88, img:'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg'},
      {name:'Clean Architecture',pct:85, img:'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/maven/maven-original.svg'},
      {name:'REST APIs',         pct:92, img:'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg'},
    ]},
  { icon:'fas fa-database', title:'Data Architecture',
    desc:'تصميم ونمذجة قواعد البيانات المؤسسية الضخمة والمعمارية البيانية',
    skills:[
      {name:'Oracle DB',    pct:93, img:'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/oracle/oracle-original.svg'},
      {name:'PostgreSQL',   pct:88, img:'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg'},
      {name:'SQL / PLSQL',  pct:95, img:'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg'},
      {name:'Data Modeling',pct:87, img:'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg'},
    ]},
  { icon:'fas fa-network-wired', title:'Infrastructure & Networking',
    desc:'هندسة البنى التحتية للشبكات الآمنة وعالية الأداء للمؤسسات',
    skills:[
      {name:'Network Security',   pct:85, img:'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg'},
      {name:'Load Balancing',     pct:82, img:'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nginx/nginx-original.svg'},
      {name:'Enterprise Connect.',pct:80, img:'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg'},
      {name:'Cloud Architecture', pct:78, img:'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg'},
    ]},
  { icon:'fas fa-drafting-compass', title:'Systems Analysis & UX',
    desc:'تحليل وتصميم الأنظمة المعقدة مع تجربة مستخدم احترافية للمؤسسات',
    skills:[
      {name:'UML Design',   pct:92, img:'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jira/jira-original.svg'},
      {name:'DFD Modeling', pct:88, img:'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/confluence/confluence-original.svg'},
      {name:'Enterprise UX',pct:83, img:'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg'},
      {name:'Agile / Scrum',pct:86, img:'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg'},
    ]},
];

function renderStack() {
  return `
  <section id="stack">
    <div class="container">
      <div class="section-header">
        <span class="section-tag"><i class="fas fa-layer-group"></i> Technical Stack</span>
        <h2 class="section-title">الخبرات <span class="title-accent">التقنية</span></h2>
        <p class="section-subtitle">منظومة متكاملة من المهارات التقنية المتخصصة في هندسة الأنظمة المؤسسية</p>
        <div class="section-divider"></div>
      </div>
      <div class="stack-grid">
        ${STACK.map(s=>`
        <div class="stack-card">
          <div class="stack-icon-wrap"><i class="${s.icon}"></i></div>
          <h3 class="stack-card-title">${s.title}</h3>
          <p class="stack-card-desc">${s.desc}</p>
          <div class="skill-bars">
            ${s.skills.map(sk=>`
            <div class="skill-bar-item">
              <div class="skill-bar-header">
                <span class="skill-name">
                  <img src="${sk.img}" alt="${sk.name}" onerror="this.style.display='none'" loading="lazy"/>
                  ${sk.name}
                </span>
                <span class="skill-pct">${sk.pct}%</span>
              </div>
              <div class="skill-track"><div class="skill-fill" data-pct="${sk.pct}"></div></div>
            </div>`).join('')}
          </div>
        </div>`).join('')}
      </div>
    </div>
  </section>`;
}

/* ================================================================
   VALUE PROPOSITIONS
   ================================================================ */
const VALUES = [
  {icon:'fas fa-brain',     title:'Logic-Driven Engineering', desc:'حلول مبنية على منطق هندسي صارم وتحليل معمّق للمتطلبات'},
  {icon:'fas fa-chart-line',title:'Business-Centric Thinking',desc:'ربط التقنية بأهداف الأعمال لتحقيق قيمة مضافة حقيقية'},
  {icon:'fas fa-rocket',    title:'Agile Innovation',         desc:'تبني المنهجيات الرشيقة لتسريع التسليم وتحسين الجودة'},
  {icon:'fas fa-gem',       title:'Holistic Precision',       desc:'اهتمام شامل بكل تفاصيل المنظومة من المعمارية إلى واجهة المستخدم'},
];

function renderValues() {
  return `
  <section id="values">
    <div class="container">
      <div class="section-header">
        <span class="section-tag"><i class="fas fa-gem"></i> Value Propositions</span>
        <h2 class="section-title">ما يميّز <span class="title-accent">أسلوبي</span></h2>
        <div class="section-divider"></div>
      </div>
      <div class="values-grid">
        ${VALUES.map(v=>`
        <div class="value-card">
          <div class="value-icon"><i class="${v.icon}"></i></div>
          <h3 class="value-title">${v.title}</h3>
          <p class="value-desc">${v.desc}</p>
        </div>`).join('')}
      </div>
    </div>
  </section>`;
}

/* ================================================================
   ACHIEVEMENTS
   ================================================================ */
const ACH = [
  {year:'2023–2024', icon:'fas fa-server',
   title:'ERP System Architecture Engineering',
   desc:'تصميم وهندسة بنية نظام ERP مؤسسي متكامل من الصفر يشمل وحدات المحاسبة والمستودعات والموارد البشرية والمشتريات.',
   tags:['Java','Oracle DB','Clean Architecture','UML']},
  {year:'2022–now', icon:'fas fa-database',
   title:'Sovereign Data Architecture Development',
   desc:'تطوير بنية بيانات سيادية متكاملة لمؤسسة حكومية تضمن أمان البيانات وسرعة الوصول مع دعم أكثر من مليون سجل.',
   tags:['Oracle PLSQL','Data Modeling','Security','Performance Tuning']},
  {year:'2021–2022', icon:'fas fa-network-wired',
   title:'Enterprise Network Infrastructure Design',
   desc:'هندسة بنية تحتية لشبكة مؤسسية آمنة وعالية التوفر تربط أكثر من 5 فروع جغرافية بأحدث معايير أمن المعلومات.',
   tags:['Network Security','Load Balancing','VPN','Firewall']},
  {year:'2020–2021', icon:'fas fa-mobile-alt',
   title:'Integrated Mobile & Web Systems Platform',
   desc:'بناء منصة رقمية متكاملة تجمع بين تطبيق الهاتف المحمول ومنصة الويب مع خادم API موحّد يخدم الطرفين بكفاءة.',
   tags:['REST API','PostgreSQL','Microservices','Mobile']},
];

function renderAchievements() {
  return `
  <section id="achievements">
    <div class="container">
      <div class="section-header">
        <span class="section-tag"><i class="fas fa-trophy"></i> Achievements</span>
        <h2 class="section-title">الإنجازات <span class="title-accent">المهنية</span></h2>
        <p class="section-subtitle">مسيرة من الإنجازات التقنية الفارقة في هندسة الأنظمة المؤسسية</p>
        <div class="section-divider"></div>
      </div>
      <div class="timeline">
        ${ACH.map(a=>`
        <div class="timeline-item">
          <div class="timeline-content">
            <div class="timeline-year">${a.year}</div>
            <h3 class="timeline-title">${a.title}</h3>
            <p class="timeline-desc">${a.desc}</p>
            <div class="timeline-tags">${a.tags.map(t=>`<span class="timeline-tag">${t}</span>`).join('')}</div>
          </div>
          <div class="timeline-dot"><i class="${a.icon}"></i></div>
        </div>`).join('')}
      </div>
    </div>
  </section>`;
}

/* ================================================================
   PROJECTS — SVG icons + Telegram cards
   ================================================================ */
const PROJ_ICONS = {
  erp:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/><rect x="5" y="7" width="3" height="2" rx=".4"/><rect x="10" y="7" width="3" height="2" rx=".4"/><rect x="15" y="7" width="2" height="2" rx=".4"/><rect x="5" y="11" width="4" height="2" rx=".4"/><rect x="11" y="11" width="6" height="2" rx=".4"/></svg>`,
  data:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5"/><path d="M3 12c0 1.66 4.03 3 9 3s9-1.34 9-3"/></svg>`,
  hospital:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/><line x1="12" y1="7" x2="12" y2="13"/><line x1="9" y1="10" x2="15" y2="10"/></svg>`,
  edu:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3.33 1.67 8.67 1.67 12 0v-5"/></svg>`,
  ecomm:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 001.95-1.57l1.65-8.42H6"/></svg>`,
  analytics:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>`,
  security:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>`,
  gov:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="22" x2="21" y2="22"/><line x1="6" y1="18" x2="6" y2="11"/><line x1="10" y1="18" x2="10" y2="11"/><line x1="14" y1="18" x2="14" y2="11"/><line x1="18" y1="18" x2="18" y2="11"/><polygon points="12 2 20 7 4 7"/></svg>`,
  supply:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="3" width="15" height="13"/><path d="M16 8h4l3 3v5h-7V8z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>`,
  tgChannel:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M22 2L11 13"/><path d="M22 2L15 22l-4-9-9-4 20-7z"/></svg>`,
  tgCommunity:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>`,
};

const PROJECTS_STATIC = [
  {key:'erp',      title:'نظام ERP للمؤسسات',       tags:['Java','Oracle','ERP']},
  {key:'data',     title:'منصة البيانات السيادية',   tags:['Oracle PLSQL','Data Architecture']},
  {key:'hospital', title:'نظام إدارة المستشفيات',    tags:['Java','PostgreSQL','Healthcare']},
  {key:'edu',      title:'نظام إدارة التعليم',       tags:['Web','Database','Education']},
  {key:'ecomm',    title:'منصة التجارة الإلكترونية', tags:['API','Cloud','E-Commerce']},
  {key:'analytics',title:'لوحة التحليلات المؤسسية', tags:['Analytics','BI','Reporting']},
  {key:'security', title:'نظام أمن المعلومات',       tags:['Security','Network','Compliance']},
  {key:'gov',      title:'نظام الحوكمة الرقمية',     tags:['Government','Workflow','Integration']},
  {key:'supply',   title:'نظام سلسلة الإمداد',       tags:['Supply Chain','Java','Logistics']},
];

function renderProjects() {
  const d = siteData;
  const tgCards = `
    <div class="project-card tg-card" style="color:#29b6f6">
      <div class="project-icon">${PROJ_ICONS.tgCommunity}</div>
      <h3 class="project-title">${d.tgCommunityName||'مجتمع Osamh Engineering Hub'}</h3>
      <p class="project-desc">${d.tgCommunityDesc||'مجتمع تقني متخصص في هندسة الأنظمة وتطوير البرمجيات'}</p>
      <div class="project-tags"><span class="project-tag">Telegram</span><span class="project-tag">Community</span></div>
      <a href="${d.tgCommunityUrl||'https://t.me/Osamh_Engineering_Hub_IT'}" target="_blank" class="project-link" rel="noopener">
        <i class="fab fa-telegram"></i>انضم للمجتمع <i class="fas fa-arrow-left" style="font-size:.65rem"></i>
      </a>
    </div>
    <div class="project-card tg-card" style="color:#29b6f6">
      <div class="project-icon">${PROJ_ICONS.tgChannel}</div>
      <h3 class="project-title">${d.tgChannelName||'قناة Eng. Osamh IT'}</h3>
      <p class="project-desc">${d.tgChannelDesc||'منشورات تقنية في هندسة الأنظمة والبرمجة وتكنولوجيا المعلومات'}</p>
      <div class="project-tags"><span class="project-tag">Telegram</span><span class="project-tag">Channel</span></div>
      <a href="${d.tgChannelUrl||'https://t.me/Eng_osamh_IT'}" target="_blank" class="project-link" rel="noopener">
        <i class="fab fa-telegram"></i>اشترك في القناة <i class="fas fa-arrow-left" style="font-size:.65rem"></i>
      </a>
    </div>`;

  return `
  <section id="projects">
    <div class="container">
      <div class="section-header">
        <span class="section-tag"><i class="fas fa-briefcase"></i> Projects</span>
        <h2 class="section-title">المشاريع <span class="title-accent">المنجزة</span></h2>
        <p class="section-subtitle">أبرز المشاريع التقنية المنجزة في مجال هندسة الأنظمة المؤسسية</p>
        <div class="section-divider"></div>
      </div>
      <div class="projects-grid">
        ${PROJECTS_STATIC.map(p=>`
        <div class="project-card" style="color:var(--blue-l)">
          <div class="project-icon">${PROJ_ICONS[p.key]||PROJ_ICONS.erp}</div>
          <h3 class="project-title">${p.title}</h3>
          <div class="project-tags">${p.tags.map(t=>`<span class="project-tag">${t}</span>`).join('')}</div>
        </div>`).join('')}
        ${tgCards}
      </div>
    </div>
  </section>`;
}

/* ================================================================
   CONTACT
   ================================================================ */
function renderContact() {
  const d = siteData;
  return `
  <section id="contact">
    <div class="container">
      <div class="section-header">
        <span class="section-tag"><i class="fas fa-envelope"></i> Contact</span>
        <h2 class="section-title">تواصل <span class="title-accent">معي</span></h2>
        <p class="section-subtitle">هل لديك مشروع أو فكرة؟ دعنا نبني شيئاً استثنائياً معاً</p>
        <div class="section-divider"></div>
      </div>
      <div class="contact-grid">
        <div class="contact-info">
          <h3 class="contact-info-title">معلومات التواصل</h3>
          <p class="contact-info-desc">أنا دائماً مستعد لمناقشة المشاريع التقنية الجديدة وفرص التعاون الاستراتيجي.</p>
          <div class="contact-items">
            <div class="contact-item">
              <div class="contact-item-icon"><i class="fas fa-user"></i></div>
              <div><div class="contact-item-label">الاسم</div><div class="contact-item-value">${d.nameAr||d.name}</div></div>
            </div>
            <div class="contact-item">
              <div class="contact-item-icon"><i class="fas fa-envelope"></i></div>
              <div><div class="contact-item-label">Email</div><div class="contact-item-value"><a href="mailto:${d.email}">${d.email}</a></div></div>
            </div>
            <div class="contact-item">
              <div class="contact-item-icon"><i class="fab fa-telegram"></i></div>
              <div><div class="contact-item-label">Telegram</div>
              <div class="contact-item-value"><a href="${d.telegram}" target="_blank">@Osamh_alhabeeb</a></div></div>
            </div>
            <div class="contact-item">
              <div class="contact-item-icon"><i class="fab fa-linkedin"></i></div>
              <div><div class="contact-item-label">LinkedIn</div>
              <div class="contact-item-value"><a href="${d.linkedin}" target="_blank">Osamh Al-Habeeb</a></div></div>
            </div>
            <div class="contact-item">
              <div class="contact-item-icon"><i class="fas fa-map-marker-alt"></i></div>
              <div><div class="contact-item-label">Location</div><div class="contact-item-value">${d.location||'Yemen'}</div></div>
            </div>
          </div>
        </div>
        <form class="contact-form" id="contact-form" onsubmit="sendMessage(event)">
          <div class="form-group">
            <label class="form-label">الاسم الكامل</label>
            <input type="text" class="form-input" id="cf-name" placeholder="اكتب اسمك..." required/>
          </div>
          <div class="form-group">
            <label class="form-label">البريد الإلكتروني</label>
            <input type="email" class="form-input" id="cf-email" placeholder="your@email.com" dir="ltr" required/>
          </div>
          <div class="form-group">
            <label class="form-label">الموضوع</label>
            <input type="text" class="form-input" id="cf-subject" placeholder="موضوع الرسالة..." required/>
          </div>
          <div class="form-group">
            <label class="form-label">الرسالة</label>
            <textarea class="form-textarea" id="cf-message" placeholder="اكتب رسالتك..." required></textarea>
          </div>
          <button type="submit" class="form-submit" id="cf-btn">
            <i class="fas fa-paper-plane"></i>إرسال الرسالة
          </button>
        </form>
      </div>
    </div>
  </section>`;
}

/* ================================================================
   SOCIAL SIDEBAR — with LinkedIn
   ================================================================ */
function renderSocial() {
  const d = siteData;
  const items = [
    {p:'instagram', i:'fab fa-instagram',  h:d.instagram||'#'},
    {p:'telegram',  i:'fab fa-telegram',   h:d.telegram||'#'},
    {p:'whatsapp',  i:'fab fa-whatsapp',   h:d.whatsapp||'#'},
    {p:'facebook',  i:'fab fa-facebook-f', h:d.facebook||'#'},
    {p:'linkedin',  i:'fab fa-linkedin-in',h:d.linkedin||'#'},
    {p:'github',    i:'fab fa-github',     h:d.github||'#'},
    {p:'discord',   i:'fab fa-discord',    h:d.discord||'#'},
    {p:'email',     i:'fas fa-envelope',   h:`mailto:${d.email}`},
  ];
  return `
  <div class="social-sidebar" id="social-sidebar">
    ${items.map(s=>`
      <a class="social-link" href="${s.h}" target="_blank"
         data-p="${s.p}" title="${s.p}" rel="noopener noreferrer">
        <i class="${s.i}"></i>
      </a>`).join('')}
  </div>`;
}

/* ================================================================
   LOGIN MODAL
   ================================================================ */
function renderLoginModal() {
  return `
  <div class="modal-overlay" id="login-modal">
    <div class="modal-box">
      <div class="modal-header">
        <span class="modal-title"><i class="fas fa-lock" style="color:var(--blue);margin-left:9px"></i>Admin Access</span>
        <button class="modal-close" onclick="closeLogin()"><i class="fas fa-times"></i></button>
      </div>
      <div id="login-err" style="display:none;margin-bottom:12px;padding:9px 14px;border-radius:10px;background:rgba(255,80,80,.1);border:1px solid rgba(255,80,80,.22);color:#ff6b6b;font-size:.82rem;">
        <i class="fas fa-exclamation-circle" style="margin-left:6px"></i>كلمة المرور غير صحيحة
      </div>
      <div class="form-group" style="margin-bottom:16px">
        <label class="form-label">كلمة المرور</label>
        <input type="password" class="form-input" id="adm-pw" placeholder="••••••••"
               onkeydown="if(event.key==='Enter')doLogin()"/>
      </div>
      <button class="btn-primary" onclick="doLogin()" style="width:100%;justify-content:center">
        <i class="fas fa-sign-in-alt"></i>دخول
      </button>
    </div>
  </div>`;
}

/* ================================================================
   ADMIN DASHBOARD
   ================================================================ */
function renderAdminDashboard() {
  const d = siteData;
  return `
  <div class="admin-dashboard" id="admin-dash">
    <div class="admin-panel">
      <div class="admin-topbar">
        <div class="admin-topbar-title"><i class="fas fa-cog"></i>لوحة التحكم</div>
        <button class="btn-secondary" style="font-size:.8rem;padding:8px 16px;border-radius:120px;flex-shrink:0" onclick="closeAdmin()">
          <i class="fas fa-sign-out-alt"></i>خروج
        </button>
      </div>
      <div class="admin-tabs">
        <button class="admin-tab active" onclick="admTab('profile')"><i class="fas fa-user" style="margin-left:4px"></i>Profile</button>
        <button class="admin-tab" onclick="admTab('photo')"><i class="fas fa-camera" style="margin-left:4px"></i>Photo</button>
        <button class="admin-tab" onclick="admTab('social')"><i class="fas fa-share-alt" style="margin-left:4px"></i>Social</button>
        <button class="admin-tab" onclick="admTab('stats')"><i class="fas fa-chart-bar" style="margin-left:4px"></i>Stats</button>
        <button class="admin-tab" onclick="admTab('telegram')"><i class="fab fa-telegram" style="margin-left:4px"></i>Telegram</button>
        <button class="admin-tab" onclick="admTab('msgs')" id="msgs-tab">
          <span id="msgs-tab-inner"><i class="fas fa-bell" style="margin-left:4px"></i>Messages</span>
        </button>
      </div>

      <!-- ── Profile ── -->
      <div class="admin-section active" id="tab-profile">
        <div class="admin-form-grid">
          <div class="admin-field"><label class="admin-label">الاسم (EN)</label>
            <input class="admin-input" id="ad-name" value="${e(d.name)}"/></div>
          <div class="admin-field"><label class="admin-label">الاسم (AR)</label>
            <input class="admin-input" id="ad-namear" value="${e(d.nameAr)}"/></div>
          <div class="admin-field"><label class="admin-label">المسمى الوظيفي (EN)</label>
            <input class="admin-input" id="ad-title" value="${e(d.title)}"/></div>
          <div class="admin-field"><label class="admin-label">العنوان (AR)</label>
            <input class="admin-input" id="ad-titlear" value="${e(d.titleAr)}"/></div>
        </div>
        <div class="admin-field"><label class="admin-label">النبذة المختصرة (AR)</label>
          <textarea class="admin-textarea" id="ad-bio">${e(d.bio)}</textarea></div>
        <div class="admin-form-grid">
          <div class="admin-field"><label class="admin-label">Role Card 1</label>
            <input class="admin-input" id="ad-rc1" value="${e(d.roleCard1||'Senior Systems Architect')}"/></div>
          <div class="admin-field"><label class="admin-label">Role Card 2</label>
            <input class="admin-input" id="ad-rc2" value="${e(d.roleCard2||'IT Solutions Engineer')}"/></div>
          <div class="admin-field"><label class="admin-label">Role Card 3</label>
            <input class="admin-input" id="ad-rc3" value="${e(d.roleCard3||'Data Architect')}"/></div>
          <div class="admin-field"><label class="admin-label">Role Card 4</label>
            <input class="admin-input" id="ad-rc4" value="${e(d.roleCard4||'Enterprise Designer')}"/></div>
        </div>
        <div class="admin-field"><label class="admin-label">كلمة مرور جديدة (اتركها فارغة للإبقاء)</label>
          <input class="admin-input" id="ad-pw" type="password" placeholder="••••••••"/></div>
        ${admSaveBtn('saveProfile')}
      </div>

      <!-- ── Photo ── -->
      <div class="admin-section" id="tab-photo">
        <div class="photo-upload-area" onclick="document.getElementById('photo-file').click()">
          <img src="${e(d.photo||'/static/profile.jpg')}" class="photo-preview" id="photo-prev"
               onerror="this.src='/static/profile.jpg'"/>
          <p style="color:var(--text2);font-size:.84rem;margin-bottom:4px">انقر لاختيار صورة جديدة</p>
          <p style="color:var(--text3);font-size:.73rem">JPG, PNG — Max 5 MB</p>
          <input type="file" id="photo-file" style="display:none" accept="image/*" onchange="uploadPhoto(event)"/>
        </div>
        <p style="color:var(--text3);font-size:.74rem;margin-top:10px;direction:rtl">
          <i class="fas fa-info-circle" style="color:var(--blue);margin-left:4px"></i>
          الصورة تُحدَّث فورياً. للثبات الدائم استبدل ملف profile.jpg في مجلد public/static/.
        </p>
      </div>

      <!-- ── Social ── -->
      <div class="admin-section" id="tab-social">
        <div class="admin-form-grid">
          ${[
            {id:'ad-email',   label:'Email',         val:d.email||''},
            {id:'ad-tg',      label:'Telegram URL',  val:d.telegram||''},
            {id:'ad-wa',      label:'WhatsApp URL',  val:d.whatsapp||''},
            {id:'ad-ig',      label:'Instagram URL', val:d.instagram||''},
            {id:'ad-fb',      label:'Facebook URL',  val:d.facebook||''},
            {id:'ad-li',      label:'LinkedIn URL',  val:d.linkedin||''},
            {id:'ad-gh',      label:'GitHub URL',    val:d.github||''},
            {id:'ad-dc',      label:'Discord URL',   val:d.discord||''},
            {id:'ad-location',label:'Location',      val:d.location||''},
          ].map(f=>`<div class="admin-field"><label class="admin-label">${f.label}</label>
            <input class="admin-input" id="${f.id}" value="${e(f.val)}"/></div>`).join('')}
        </div>
        ${admSaveBtn('saveSocial')}
      </div>

      <!-- ── Stats ── -->
      <div class="admin-section" id="tab-stats">
        <p style="color:var(--text2);font-size:.84rem;margin-bottom:14px;direction:rtl">تعديل الأرقام الإحصائية في الصفحة الرئيسية</p>
        <div class="admin-form-grid">
          <div class="admin-field"><label class="admin-label">Stat 1 — Value</label><input class="admin-input" id="st1v" value="${e(d.stat1Value||'8+')}"/></div>
          <div class="admin-field"><label class="admin-label">Stat 1 — Label</label><input class="admin-input" id="st1l" value="${e(d.stat1Label||'Years Exp.')}"/></div>
          <div class="admin-field"><label class="admin-label">Stat 2 — Value</label><input class="admin-input" id="st2v" value="${e(d.stat2Value||'30+')}"/></div>
          <div class="admin-field"><label class="admin-label">Stat 2 — Label</label><input class="admin-input" id="st2l" value="${e(d.stat2Label||'Projects')}"/></div>
          <div class="admin-field"><label class="admin-label">Stat 3 — Value</label><input class="admin-input" id="st3v" value="${e(d.stat3Value||'15+')}"/></div>
          <div class="admin-field"><label class="admin-label">Stat 3 — Label</label><input class="admin-input" id="st3l" value="${e(d.stat3Label||'Clients')}"/></div>
          <div class="admin-field"><label class="admin-label">Stat 4 — Value</label><input class="admin-input" id="st4v" value="${e(d.stat4Value||'5+')}"/></div>
          <div class="admin-field"><label class="admin-label">Stat 4 — Label</label><input class="admin-input" id="st4l" value="${e(d.stat4Label||'Systems')}"/></div>
        </div>
        ${admSaveBtn('saveStats')}
      </div>

      <!-- ── Telegram Cards ── -->
      <div class="admin-section" id="tab-telegram">
        <div class="admin-section-title"><i class="fab fa-telegram"></i>إعدادات بطاقات Telegram</div>

        <p style="color:var(--text2);font-size:.82rem;margin-bottom:16px;direction:rtl">تعديل بيانات بطاقة القناة والمجتمع في قسم المشاريع</p>

        <div style="padding:14px;border-radius:14px;background:var(--glass);border:1px solid var(--border);margin-bottom:18px">
          <p style="color:var(--blue-l);font-size:.82rem;font-weight:700;margin-bottom:12px;direction:rtl"><i class="fab fa-telegram" style="margin-left:6px"></i>القناة التقنية</p>
          <div class="admin-form-grid">
            <div class="admin-field"><label class="admin-label">اسم القناة</label>
              <input class="admin-input" id="ad-tg-ch-name" value="${e(d.tgChannelName||'قناة Eng. Osamh IT')}"/></div>
            <div class="admin-field"><label class="admin-label">رابط القناة</label>
              <input class="admin-input" id="ad-tg-ch-url" value="${e(d.tgChannelUrl||'https://t.me/Eng_osamh_IT')}"/></div>
          </div>
          <div class="admin-field"><label class="admin-label">وصف القناة</label>
            <textarea class="admin-textarea" id="ad-tg-ch-desc">${e(d.tgChannelDesc||'منشورات تقنية في هندسة الأنظمة')}</textarea></div>
        </div>

        <div style="padding:14px;border-radius:14px;background:var(--glass);border:1px solid var(--border);margin-bottom:18px">
          <p style="color:var(--blue-l);font-size:.82rem;font-weight:700;margin-bottom:12px;direction:rtl"><i class="fas fa-users" style="margin-left:6px"></i>مجتمع المهندسين</p>
          <div class="admin-form-grid">
            <div class="admin-field"><label class="admin-label">اسم المجتمع</label>
              <input class="admin-input" id="ad-tg-co-name" value="${e(d.tgCommunityName||'مجتمع Osamh Engineering Hub')}"/></div>
            <div class="admin-field"><label class="admin-label">رابط المجتمع</label>
              <input class="admin-input" id="ad-tg-co-url" value="${e(d.tgCommunityUrl||'https://t.me/Osamh_Engineering_Hub_IT')}"/></div>
          </div>
          <div class="admin-field"><label class="admin-label">وصف المجتمع</label>
            <textarea class="admin-textarea" id="ad-tg-co-desc">${e(d.tgCommunityDesc||'مجتمع تقني متخصص')}</textarea></div>
        </div>

        ${admSaveBtn('saveTelegram')}
      </div>

      <!-- ── Messages ── -->
      <div class="admin-section" id="tab-msgs">
        <div id="msgs-container">
          <p class="no-msgs"><i class="fas fa-inbox fa-2x" style="display:block;margin-bottom:12px;opacity:.4"></i>جاري تحميل الرسائل...</p>
        </div>
      </div>

    </div>
  </div>`;
}

/* escape HTML for input values */
function e(s){ return String(s||'').replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }

function admSaveBtn(fn) {
  return `<div style="display:flex;align-items:center;gap:10px;margin-top:6px;flex-wrap:wrap">
    <button class="admin-save" onclick="${fn}()"><i class="fas fa-save" style="margin-left:6px"></i>حفظ وتطبيق فوري</button>
    <span class="admin-success" id="ok-${fn}"><i class="fas fa-check-circle"></i> تم الحفظ!</span>
  </div>`;
}

/* ================================================================
   INIT ALL
   ================================================================ */
function initAll() {
  initParticleNet();
  initTechIcons();
  initNavScroll();
  initObservers();
  initDraggableCards();
  applyTheme();
  updateLinks();
}

function updateLinks() {
  const navCta = document.getElementById('nav-cta-link');
  const heroCta = document.getElementById('hero-tg-btn');
  if (navCta) navCta.href = siteData.telegram || '#contact';
  if (heroCta) heroCta.href = siteData.telegram || '#contact';
}

/* ================================================================
   PARTICLE NETWORK
   ================================================================ */
function initParticleNet() {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W = canvas.width  = window.innerWidth;
  let H = canvas.height = window.innerHeight;
  const mouse = {x:-9999, y:-9999, radius:130};

  const NODES = 100;
  const nodes = Array.from({length:NODES}, ()=>({
    x:Math.random()*W, y:Math.random()*H,
    vx:(Math.random()-.5)*.45, vy:(Math.random()-.5)*.45,
    r:Math.random()*2+.5,
    alpha:Math.random()*.45+.12,
  }));

  window.addEventListener('mousemove', e=>{ mouse.x=e.clientX; mouse.y=e.clientY; });
  window.addEventListener('touchmove', e=>{
    if(e.touches[0]){ mouse.x=e.touches[0].clientX; mouse.y=e.touches[0].clientY; }
  },{passive:true});
  window.addEventListener('touchend', ()=>{ mouse.x=-9999; mouse.y=-9999; });

  function burst(cx,cy){
    nodes.forEach(n=>{
      const dx=n.x-cx, dy=n.y-cy, d=Math.hypot(dx,dy);
      if(d<180&&d>0){ const f=(180-d)/180*4.5; n.vx+=dx/d*f; n.vy+=dy/d*f; }
    });
  }
  window.addEventListener('click', e=>burst(e.clientX,e.clientY));
  window.addEventListener('touchstart', e=>{
    if(e.touches[0]) burst(e.touches[0].clientX,e.touches[0].clientY);
  },{passive:true});

  const DIST = 150;
  function draw(){
    ctx.clearRect(0,0,W,H);
    const dark = document.body.classList.contains('dark');
    const lc = dark?'rgba(27,111,255,':'rgba(26,95,232,';
    const dc = dark?'rgba(77,143,255,':'rgba(26,95,232,';

    nodes.forEach(n=>{
      const dx=n.x-mouse.x, dy=n.y-mouse.y, d=Math.hypot(dx,dy);
      if(d<mouse.radius&&d>0){ const f=(mouse.radius-d)/mouse.radius*.85; n.vx+=dx/d*f*.3; n.vy+=dy/d*f*.3; }
      n.vx*=.993; n.vy*=.993;
      const spd=Math.hypot(n.vx,n.vy);
      if(spd>1.1){ n.vx=n.vx/spd*1.1; n.vy=n.vy/spd*1.1; }
      n.x+=n.vx; n.y+=n.vy;
      if(n.x<0){n.x=0;n.vx=Math.abs(n.vx);}
      if(n.x>W){n.x=W;n.vx=-Math.abs(n.vx);}
      if(n.y<0){n.y=0;n.vy=Math.abs(n.vy);}
      if(n.y>H){n.y=H;n.vy=-Math.abs(n.vy);}
    });

    for(let i=0;i<nodes.length;i++){
      for(let j=i+1;j<nodes.length;j++){
        const dx=nodes[i].x-nodes[j].x, dy=nodes[i].y-nodes[j].y, d=Math.hypot(dx,dy);
        if(d<DIST){
          const mx=(nodes[i].x+nodes[j].x)/2, my=(nodes[i].y+nodes[j].y)/2;
          if(Math.hypot(mx-mouse.x,my-mouse.y)<55) continue;
          ctx.beginPath();
          ctx.moveTo(nodes[i].x,nodes[i].y);
          ctx.lineTo(nodes[j].x,nodes[j].y);
          ctx.strokeStyle=lc+(1-d/DIST)*.6+')';
          ctx.lineWidth=.8;
          ctx.stroke();
        }
      }
      ctx.beginPath();
      ctx.arc(nodes[i].x,nodes[i].y,nodes[i].r,0,Math.PI*2);
      ctx.fillStyle=dc+nodes[i].alpha+')';
      ctx.fill();
    }
    requestAnimationFrame(draw);
  }
  draw();
  window.addEventListener('resize',()=>{ W=canvas.width=window.innerWidth; H=canvas.height=window.innerHeight; });
}

/* ================================================================
   FLOATING TECH ICONS
   ================================================================ */
function initTechIcons() {
  const oldLayer = document.getElementById('tech-icons-layer');
  if (oldLayer) oldLayer.remove();

  const layer = document.createElement('div');
  layer.id = 'tech-icons-layer';
  layer.style.cssText = 'position:fixed;inset:0;z-index:0;pointer-events:none;overflow:hidden';
  document.body.appendChild(layer);

  const TECHS = [
    'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg',
    'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
    'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
    'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg',
    'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/oracle/oracle-original.svg',
    'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg',
    'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg',
    'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg',
    'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nginx/nginx-original.svg',
    'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg',
    'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg',
    'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
    'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg',
    'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg',
    'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg',
    'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg',
    'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',
    'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jira/jira-original.svg',
  ];

  const icons = TECHS.map((src, k)=>{
    const el = document.createElement('img');
    el.src = src; el.alt = ''; el.draggable = false;
    const size = Math.random()*20+24;
    const dark = document.body.classList.contains('dark');
    const ic = {
      el, size,
      x: Math.random()*(window.innerWidth-size),
      y: Math.random()*(window.innerHeight-size),
      vx:(Math.random()-.5)*.3,
      vy:(Math.random()-.5)*.3,
      fleeing:false,
    };
    el.style.cssText = `position:fixed;width:${size}px;height:${size}px;opacity:${dark?.17:.13};pointer-events:all;cursor:crosshair;user-select:none;transition:opacity .3s,filter .3s;z-index:1;filter:drop-shadow(0 0 4px rgba(27,111,255,.35));`;
    el.addEventListener('mousemove', ev=>{
      ic.fleeing=true;
      el.style.opacity=dark?'.55':'.4';
      el.style.filter='drop-shadow(0 0 10px rgba(27,111,255,.8)) brightness(1.3)';
      const ddx=ic.x-ev.clientX, ddy=ic.y-ev.clientY, dd=Math.max(Math.hypot(ddx,ddy),1);
      ic.vx+=ddx/dd*6; ic.vy+=ddy/dd*6;
    });
    el.addEventListener('mouseleave',()=>{
      ic.fleeing=false;
      el.style.opacity=dark?'.17':'.13';
      el.style.filter='drop-shadow(0 0 4px rgba(27,111,255,.35))';
    });
    layer.appendChild(el);
    return ic;
  });

  function animate(){
    const W=window.innerWidth, H=window.innerHeight;
    icons.forEach(ic=>{
      ic.vx*=.96; ic.vy*=.96;
      if(!ic.fleeing){ ic.vx+=(Math.random()-.5)*.035; ic.vy+=(Math.random()-.5)*.035; }
      const sp=Math.hypot(ic.vx,ic.vy), cap=ic.fleeing?7:1;
      if(sp>cap){ ic.vx=ic.vx/sp*cap; ic.vy=ic.vy/sp*cap; }
      ic.x+=ic.vx; ic.y+=ic.vy;
      if(ic.x<0){ic.x=0;ic.vx=Math.abs(ic.vx);}
      if(ic.x>W-ic.size){ic.x=W-ic.size;ic.vx=-Math.abs(ic.vx);}
      if(ic.y<0){ic.y=0;ic.vy=Math.abs(ic.vy);}
      if(ic.y>H-ic.size){ic.y=H-ic.size;ic.vy=-Math.abs(ic.vy);}
      ic.el.style.left=ic.x+'px'; ic.el.style.top=ic.y+'px';
    });
    requestAnimationFrame(animate);
  }
  animate();
}

/* ================================================================
   NAV SCROLL + ACTIVE LINKS
   ================================================================ */
function initNavScroll() {
  const nav = document.getElementById('navbar');
  if (!nav) return;
  window.addEventListener('scroll',()=>{
    nav.classList.toggle('scrolled', window.scrollY>40);
    updateActiveNav();
  });
}
function updateActiveNav() {
  const top = window.scrollY + 130;
  NAV.forEach(n=>{
    const sec = document.getElementById(n.id);
    const a = document.querySelector(`.nav-links a[data-sec="${n.id}"]`);
    if(sec && a) a.classList.toggle('active', top>=sec.offsetTop && top<sec.offsetTop+sec.offsetHeight);
  });
}

/* ================================================================
   INTERSECTION OBSERVERS
   ================================================================ */
function initObservers() {
  const so = new IntersectionObserver(entries=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        e.target.querySelectorAll('.skill-fill').forEach(f=>{
          setTimeout(()=>{ f.style.width=f.dataset.pct+'%'; },160);
        });
      }
    });
  },{threshold:.2});
  document.querySelectorAll('.stack-card').forEach(c=>so.observe(c));

  const to = new IntersectionObserver(entries=>{
    entries.forEach(e=>{ if(e.isIntersecting) e.target.classList.add('visible'); });
  },{threshold:.12});
  document.querySelectorAll('.timeline-content').forEach((el,i)=>{
    el.style.transitionDelay=`${i*.13}s`; to.observe(el);
  });

  const po = new IntersectionObserver(entries=>{
    entries.forEach(e=>{ if(e.isIntersecting) e.target.classList.add('visible'); });
  },{threshold:.06});
  document.querySelectorAll('.project-card').forEach((el,i)=>{
    el.style.transitionDelay=`${i*.06}s`; po.observe(el);
  });
}

/* ================================================================
   DRAGGABLE ROLE CARDS
   ================================================================ */
function initDraggableCards() {
  document.querySelectorAll('.role-card').forEach(card=>{
    let drag=false, sx=0, sy=0, ol=0, ot=0;
    function down(e){
      drag=true; card.classList.add('dragging'); card.style.animation='none';
      const t=e.touches?e.touches[0]:e; sx=t.clientX; sy=t.clientY;
      const r=card.getBoundingClientRect(), w=document.getElementById('hero-photo-wrap').getBoundingClientRect();
      ol=r.left-w.left; ot=r.top-w.top;
      card.style.cssText+=`;left:${ol}px;top:${ot}px;right:auto;bottom:auto;position:absolute`;
      e.preventDefault();
    }
    function move(e){
      if(!drag) return;
      const t=e.touches?e.touches[0]:e;
      card.style.left=(ol+t.clientX-sx)+'px';
      card.style.top=(ot+t.clientY-sy)+'px';
      e.preventDefault();
    }
    function up(){ if(!drag)return; drag=false; card.classList.remove('dragging'); }
    card.addEventListener('mousedown',down);
    card.addEventListener('touchstart',down,{passive:false});
    window.addEventListener('mousemove',move);
    window.addEventListener('touchmove',move,{passive:false});
    window.addEventListener('mouseup',up);
    window.addEventListener('touchend',up);
  });
}

/* ================================================================
   MOBILE MENU
   ================================================================ */
function toggleMobile(){ document.getElementById('mobile-menu').classList.toggle('open'); }
function closeMobile() { document.getElementById('mobile-menu').classList.remove('open'); }

/* ================================================================
   CONTACT FORM
   ================================================================ */
async function sendMessage(ev) {
  ev.preventDefault();
  const btn = document.getElementById('cf-btn');
  const payload = {
    name:    document.getElementById('cf-name').value,
    email:   document.getElementById('cf-email').value,
    subject: document.getElementById('cf-subject').value,
    message: document.getElementById('cf-message').value,
  };
  btn.innerHTML='<i class="fas fa-spinner fa-spin"></i> جاري الإرسال...';
  btn.disabled=true;
  try {
    const res = await fetch(`${API}/api/messages`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});
    if(res.ok){
      btn.innerHTML='<i class="fas fa-check"></i> تم الإرسال!';
      btn.classList.add('success');
      document.getElementById('contact-form').reset();
      showToast('تم إرسال رسالتك بنجاح! سأرد في أقرب وقت.','success');
      setTimeout(()=>{btn.innerHTML='<i class="fas fa-paper-plane"></i>إرسال الرسالة';btn.classList.remove('success');btn.disabled=false;},3500);
    } else throw new Error();
  } catch {
    btn.innerHTML='<i class="fas fa-paper-plane"></i>إرسال الرسالة';
    btn.disabled=false;
    showToast('حدث خطأ، حاول مرة أخرى.','error');
  }
}

/* ================================================================
   TOAST
   ================================================================ */
function showToast(msg, type='info'){
  const old=document.getElementById('_toast'); if(old) old.remove();
  const icons={success:'fas fa-check-circle',error:'fas fa-exclamation-circle',info:'fas fa-info-circle'};
  const t=document.createElement('div');
  t.id='_toast'; t.className=`toast ${type}`;
  t.innerHTML=`<i class="${icons[type]||icons.info}"></i>${msg}`;
  document.body.appendChild(t);
  setTimeout(()=>{ t.classList.add('out'); setTimeout(()=>t.remove(),450); },3500);
}

/* ================================================================
   LOGIN
   ================================================================ */
function openLogin(){ document.getElementById('login-modal').classList.add('open'); setTimeout(()=>document.getElementById('adm-pw').focus(),300); }
function closeLogin(){ document.getElementById('login-modal').classList.remove('open'); document.getElementById('adm-pw').value=''; document.getElementById('login-err').style.display='none'; }
function doLogin(){
  const pw=document.getElementById('adm-pw').value;
  if(pw===siteData.adminPassword){ closeLogin(); openAdmin(); }
  else{ document.getElementById('login-err').style.display='block'; document.getElementById('adm-pw').value=''; document.getElementById('adm-pw').focus(); }
}

/* ================================================================
   ADMIN
   ================================================================ */
function openAdmin(){ document.getElementById('admin-dash').classList.add('open'); loadMessages(); }
function closeAdmin(){ document.getElementById('admin-dash').classList.remove('open'); }

function admTab(tab){
  const all=['profile','photo','social','stats','telegram','msgs'];
  document.querySelectorAll('.admin-tab').forEach((t,i)=>t.classList.toggle('active',all[i]===tab));
  document.querySelectorAll('.admin-section').forEach(s=>s.classList.remove('active'));
  const sec=document.getElementById(`tab-${tab}`); if(sec) sec.classList.add('active');
  if(tab==='msgs') loadMessages();
}

function showOK(fn){ const el=document.getElementById(`ok-${fn}`); if(!el)return; el.classList.add('show'); setTimeout(()=>el.classList.remove('show'),2800); }

async function saveProfile(){
  const pw=document.getElementById('ad-pw').value;
  const u={
    name:document.getElementById('ad-name').value,
    nameAr:document.getElementById('ad-namear').value,
    title:document.getElementById('ad-title').value,
    titleAr:document.getElementById('ad-titlear').value,
    bio:document.getElementById('ad-bio').value,
    roleCard1:document.getElementById('ad-rc1').value,
    roleCard2:document.getElementById('ad-rc2').value,
    roleCard3:document.getElementById('ad-rc3').value,
    roleCard4:document.getElementById('ad-rc4').value,
    ...(pw?{adminPassword:pw}:{}),
  };
  await saveToServer(u); showOK('saveProfile');
  showToast('تم حفظ الملف الشخصي وتحديث الموقع!','success');
  setTimeout(()=>{ renderApp(); openAdmin(); admTab('profile'); },700);
}

async function saveSocial(){
  const u={
    email:document.getElementById('ad-email').value,
    telegram:document.getElementById('ad-tg').value,
    whatsapp:document.getElementById('ad-wa').value,
    instagram:document.getElementById('ad-ig').value,
    facebook:document.getElementById('ad-fb').value,
    linkedin:document.getElementById('ad-li').value,
    github:document.getElementById('ad-gh').value,
    discord:document.getElementById('ad-dc').value,
    location:document.getElementById('ad-location').value,
  };
  await saveToServer(u); showOK('saveSocial');
  showToast('تم حفظ روابط التواصل الاجتماعي!','success');
  setTimeout(()=>{ renderApp(); openAdmin(); admTab('social'); },700);
}

async function saveStats(){
  const u={
    stat1Value:document.getElementById('st1v').value, stat1Label:document.getElementById('st1l').value,
    stat2Value:document.getElementById('st2v').value, stat2Label:document.getElementById('st2l').value,
    stat3Value:document.getElementById('st3v').value, stat3Label:document.getElementById('st3l').value,
    stat4Value:document.getElementById('st4v').value, stat4Label:document.getElementById('st4l').value,
  };
  await saveToServer(u); showOK('saveStats');
  showToast('تم تحديث الإحصائيات!','success');
  setTimeout(()=>{ renderApp(); openAdmin(); admTab('stats'); },700);
}

async function saveTelegram(){
  const u={
    tgChannelName:document.getElementById('ad-tg-ch-name').value,
    tgChannelUrl:document.getElementById('ad-tg-ch-url').value,
    tgChannelDesc:document.getElementById('ad-tg-ch-desc').value,
    tgCommunityName:document.getElementById('ad-tg-co-name').value,
    tgCommunityUrl:document.getElementById('ad-tg-co-url').value,
    tgCommunityDesc:document.getElementById('ad-tg-co-desc').value,
  };
  await saveToServer(u); showOK('saveTelegram');
  showToast('تم حفظ بيانات Telegram!','success');
  setTimeout(()=>{ renderApp(); openAdmin(); admTab('telegram'); },700);
}

function uploadPhoto(ev){
  const file=ev.target.files[0]; if(!file)return;
  if(file.size>5*1024*1024){ showToast('الصورة أكبر من الحد المسموح (5MB)','error'); return; }
  const reader=new FileReader();
  reader.onload=e2=>{
    const url=e2.target.result;
    const prev=document.getElementById('photo-prev'), ph=document.getElementById('hero-photo');
    if(prev) prev.src=url; if(ph) ph.src=url;
    saveToServer({photo:url});
    showToast('تم تحديث الصورة الشخصية!','success');
  };
  reader.readAsDataURL(file);
}

/* ================================================================
   MESSAGES
   ================================================================ */
async function loadMessages(){
  try{
    const res=await fetch(`${API}/api/messages`); const msgs=await res.json();
    renderMessages(msgs);
    const unread=msgs.filter(m=>!m.read).length;
    const inner=document.getElementById('msgs-tab-inner');
    if(inner) inner.innerHTML=unread>0
      ?`<i class="fas fa-bell" style="margin-left:4px"></i>Messages <span class="notif-dot">${unread}</span>`
      :`<i class="fas fa-bell" style="margin-left:4px"></i>Messages`;
  }catch{
    const c=document.getElementById('msgs-container');
    if(c) c.innerHTML='<p class="no-msgs">تعذّر تحميل الرسائل</p>';
  }
}

function renderMessages(msgs){
  const c=document.getElementById('msgs-container'); if(!c)return;
  if(!msgs.length){ c.innerHTML=`<p class="no-msgs"><i class="fas fa-inbox fa-2x" style="display:block;margin-bottom:12px;opacity:.4"></i>لا توجد رسائل بعد</p>`; return; }
  c.innerHTML=`<div class="msg-list">${msgs.map(m=>`
    <div class="msg-card ${m.read?'':'unread'}" id="msg-${m.id}">
      ${!m.read?'<div class="msg-unread-dot"></div>':''}
      <div class="msg-header">
        <span class="msg-from">${m.name} &lt;${m.email}&gt;</span>
        <span class="msg-date">${new Date(m.date).toLocaleString('ar-YE')}</span>
      </div>
      <div class="msg-subject">${m.subject}</div>
      <div class="msg-body">${m.message}</div>
      <div class="msg-actions">
        ${!m.read?`<button class="msg-btn read" onclick="markRead('${m.id}')"><i class="fas fa-check"></i> مقروء</button>`:''}
        <button class="msg-btn del" onclick="deleteMsg('${m.id}')"><i class="fas fa-trash"></i> حذف</button>
      </div>
    </div>`).join('')}
  </div>`;
}

async function markRead(id){ await fetch(`${API}/api/messages/${id}`,{method:'PATCH'}); loadMessages(); }
async function deleteMsg(id){
  if(!confirm('هل تريد حذف هذه الرسالة نهائياً؟')) return;
  await fetch(`${API}/api/messages/${id}`,{method:'DELETE'}); loadMessages();
}

/* ================================================================
   SMOOTH SCROLL
   ================================================================ */
document.addEventListener('click', ev=>{
  const a=ev.target.closest('a[href^="#"]');
  if(!a) return;
  const h=a.getAttribute('href');
  if(h==='#') return;
  ev.preventDefault();
  const el=document.getElementById(h.slice(1));
  if(el) el.scrollIntoView({behavior:'smooth',block:'start'});
  closeMobile();
});

/* ================================================================
   BOOT
   ================================================================ */
loadData();
