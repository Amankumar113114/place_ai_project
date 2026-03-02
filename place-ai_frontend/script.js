/* ============================================================
   DATA
============================================================ */
const FEATURES_DATA = [
  {icon:'🧠',title:'AI Mock Interviews',badge:'AI',cat:'ai',desc:'Voice-based AI interviewer adapts in real-time. Simulates FAANG-level pressure with follow-ups.',stats:[{n:'50K+',k:'Sessions'},{n:'98%',k:'Accuracy'}]},
  {icon:'⚡',title:'DSA Practice Arena',badge:'Practice',cat:'practice',desc:'3000+ curated problems with AI hints, complexity checker, and optimal solution comparison.',stats:[{n:'3K+',k:'Problems'},{n:'200+',k:'Topics'}]},
  {icon:'📊',title:'Aptitude Engine',badge:'Practice',cat:'practice',desc:'Adaptive IRT-based quizzes on quant, logical, and verbal. 3x faster than traditional prep.',stats:[{n:'5K+',k:'Questions'},{n:'3x',k:'Faster'}]},
  {icon:'🎯',title:'Resume ATS Scorer',badge:'Career',cat:'career',desc:'ATS compatibility score, keyword gap analysis, and AI-rewritten bullet points for any JD.',stats:[{n:'4.8x',k:'Callbacks'},{n:'Unlimited',k:'Scans'}]},
  {icon:'🔍',title:'Company Intel',badge:'Career',cat:'career',desc:'500+ company profiles with interview patterns, compensation benchmarks, and insider tips.',stats:[{n:'500+',k:'Companies'},{n:'10K+',k:'Reviews'}]},
  {icon:'📈',title:'Progress Analytics',badge:'Analytics',cat:'analytics',desc:'Heatmaps, streaks, percentile rankings, and predictive readiness scores. Know when you\'re ready.',stats:[{n:'87%',k:'Accuracy'},{n:'Real-time',k:'Dashboard'}]},
  {icon:'🗣️',title:'Group Discussion AI',badge:'AI',cat:'ai',desc:'Simulate GD rounds with 4 AI virtual participants. Scored on initiation, leadership, and clarity.',stats:[{n:'50+',k:'Topics'},{n:'4',k:'AI Panelists'}]},
  {icon:'💻',title:'Live Code Editor',badge:'Practice',cat:'practice',desc:'In-browser IDE with 20+ languages, real-time execution, and AI code review.',stats:[{n:'20+',k:'Languages'},{n:'<100ms',k:'Execution'}]},
  {icon:'🤖',title:'AI Study Planner',badge:'AI',cat:'ai',desc:'90-day personalized plan built from your skill gaps, target companies, and available hours.',stats:[{n:'90-day',k:'Plans'},{n:'AI',k:'Personalized'}]},
  {icon:'📉',title:'Weak Area Radar',badge:'Analytics',cat:'analytics',desc:'Visual skill radar across 12 dimensions. Weekly re-analysis with ranked improvement priorities.',stats:[{n:'12',k:'Dimensions'},{n:'Weekly',k:'Updates'}]},
  {icon:'🏆',title:'Peer Leaderboards',badge:'Analytics',cat:'analytics',desc:'Compete with your college batch, city, or national pool. Weekly challenges keep you sharp.',stats:[{n:'12K+',k:'Students'},{n:'Weekly',k:'Challenges'}]},
  {icon:'📱',title:'Mobile App',badge:'Career',cat:'career',desc:'Full iOS/Android app with offline flashcard mode and daily micro-challenges.',stats:[{n:'4.9★',k:'Rating'},{n:'Offline',k:'Mode'}]},
];

const TESTS_DATA = [
  {cat:'aptitude',type:'Aptitude',title:'Quantitative Fundamentals',desc:'Percentages, ratios, time & work, number systems.',diff:'easy',qs:20,mins:25,rating:'4.8',attempts:'18.4K'},
  {cat:'aptitude',type:'Aptitude',title:'Logical Reasoning Sprint',desc:'Syllogisms, seating, blood relations, coding-decoding.',diff:'medium',qs:25,mins:30,rating:'4.7',attempts:'12.1K'},
  {cat:'coding',type:'Coding',title:'Arrays & Strings Blitz',desc:'20 timed problems with AI code review and test cases.',diff:'easy',qs:20,mins:60,rating:'4.8',attempts:'22K'},
  {cat:'coding',type:'Coding',title:'Graph Algorithms Test',desc:'BFS, DFS, Dijkstra, topological sort under pressure.',diff:'hard',qs:10,mins:90,rating:'4.9',attempts:'6.8K'},
  {cat:'interview',type:'Interview',title:'HR Mock Round',desc:'45-min AI HR interview. STAR method, behavioral questions.',diff:'medium',qs:12,mins:45,rating:'4.7',attempts:'31K'},
  {cat:'interview',type:'Interview',title:'Technical Interview Sim',desc:'60-min end-to-end tech round with live coding + theory.',diff:'hard',qs:8,mins:60,rating:'4.9',attempts:'14.5K'},
  {cat:'company',type:'Company',title:'TCS NQT Full Mock',desc:'Exact TCS NQT replica — verbal, reasoning, quant, coding.',diff:'medium',qs:55,mins:90,rating:'4.8',attempts:'45K'},
  {cat:'company',type:'Company',title:'Google SWE Pack',desc:'LeetCode-style problems from real Google interview reports.',diff:'hard',qs:15,mins:120,rating:'4.9',attempts:'8.7K'},
];

const COMPANIES_DATA = [
  {emoji:'🔵',name:'Google',role:'SWE / SWE-II',tier:'FAANG',ctc:'₹35–55 LPA',diff:90,placed:847,qs:320,rounds:[{t:'Coding Round',d:'2 LeetCode Medium-Hard. 45 min each. Optimal solution required.'},{t:'Technical ×3',d:'Algorithms, system design, behavioral. 45 min each with a Googler.'},{t:'Hiring Committee',d:'All feedback reviewed. Strong positive signals needed.'}],asked:['Serialize/Deserialize Binary Tree','Word Ladder II','Design Google Drive','Explain CAP theorem']},
  {emoji:'🟠',name:'Amazon',role:'SDE-1 / SDE-2',tier:'FAANG',ctc:'₹32–50 LPA',diff:85,placed:1240,qs:450,rounds:[{t:'OA Round',d:'2 coding + Work Simulation. 105 minutes.'},{t:'Technical ×2',d:'DSA-heavy. Clean, production-ready code expected.'},{t:'Bar Raiser',d:'14 Leadership Principles deep dive. STAR answers required.'}],asked:['LRU Cache','Merge K Sorted Lists','Design Amazon Cart','Rate Limiter Design']},
  {emoji:'🟦',name:'Microsoft',role:'SWE / SDE',tier:'FAANG',ctc:'₹30–45 LPA',diff:80,placed:963,qs:380,rounds:[{t:'Phone Screen',d:'1 medium coding problem. Explain approach clearly.'},{t:'On-site ×4',d:'Coding, system design, behavioral, architecture.'},{t:'As-Appropriate Interview',d:'Senior leader. Culture and values focus.'}],asked:['Reverse Linked List','Clone Graph','Design Outlook','Azure architecture basics']},
  {emoji:'⬛',name:'Flipkart',role:'SDE-1',tier:'Product',ctc:'₹28–42 LPA',diff:75,placed:712,qs:290,rounds:[{t:'Coding Assessment',d:'2-3 DSA problems.'},{t:'Technical ×2',d:'Algorithms, OOPs, project deep dives.'},{t:'Hiring Manager',d:'Culture fit + system design.'}],asked:['Median from Data Stream','Top K Frequent Elements','Design Myntra Page','OOPs principles']},
  {emoji:'🏢',name:'TCS',role:'System Engineer',tier:'Service',ctc:'₹3.5–7 LPA',diff:35,placed:8200,qs:120,rounds:[{t:'NQT Online',d:'Verbal, Aptitude, Reasoning, Coding — 90 min.'},{t:'Technical Interview',d:'C/C++/Java basics, DBMS, OS concepts.'},{t:'HR Interview',d:'Standard HR, communication assessment.'}],asked:['OOPS concepts','DBMS normalization','Fibonacci program','SQL joins']},
  {emoji:'🔷',name:'Infosys',role:'Systems Engineer',tier:'Service',ctc:'₹3.6–6.5 LPA',diff:30,placed:6800,qs:90,rounds:[{t:'InfyTQ Test',d:'Online aptitude + coding. Python preferred.'},{t:'Technical Interview',d:'CS fundamentals, DBMS, OS, Python basics.'},{t:'HR Round',d:'Why Infosys, strengths, career goals.'}],asked:['Python list vs tuple','ACID properties','SDLC','Networking OSI layers']},
  {emoji:'🟢',name:'Razorpay',role:'SDE-1',tier:'Startup',ctc:'₹20–32 LPA',diff:68,placed:312,qs:150,rounds:[{t:'Take-home',d:'Build a backend feature in 48 hrs. Code quality matters.'},{t:'Technical Deep Dive',d:'Code walkthrough + DSA + system design.'},{t:'Culture Round',d:'Startup mindset, ownership, ambiguity.'}],asked:['Design payment gateway','Rate limiter','Database indexing','REST API design']},
  {emoji:'🟣',name:'CRED',role:'Software Engineer',tier:'Startup',ctc:'₹18–28 LPA',diff:65,placed:198,qs:130,rounds:[{t:'Coding Round',d:'Medium-Hard DSA. Clean code emphasis.'},{t:'Tech + Design',d:'Backend design + past project deep dive.'},{t:'Founder Round',d:'Vision alignment, product thinking.'}],asked:['Design CRED coins','Middleware implementation','Microservices vs monolith','Redis use cases']},
];

const QUIZ_QUESTIONS = [
  {q:'A train travels 240 km in 4 hours. What is its speed in km/h?',opts:['50','60','70','80'],ans:1,exp:'Speed = Distance / Time = 240 / 4 = 60 km/h'},
  {q:'If 15 workers complete a job in 12 days, how many days will 9 workers take?',opts:['16','18','20','22'],ans:2,exp:'M1×D1 = M2×D2 → 15×12 = 9×D2 → D2 = 20 days'},
  {q:'What is 35% of 480?',opts:['148','156','168','172'],ans:2,exp:'35/100 × 480 = 168'},
  {q:'In the sequence 2, 6, 18, 54, __, what is the next term?',opts:['108','162','216','180'],ans:1,exp:'Each term × 3: 54 × 3 = 162'},
  {q:'A and B can do a job in 20 and 30 days respectively. Together they finish in?',opts:['10','12','15','8'],ans:1,exp:'Rate = 1/20 + 1/30 = 5/60 = 1/12 → 12 days'},
];

const ROADMAP_DATA = {
  1: {
    title:'Foundation Phase', subtitle:'Weeks 1–4 · Build the base.',
    weeks:[
      {w:'Week 01',t:'Diagnostic & Setup',tasks:['Full diagnostic test','Review weak area radar','Set target companies','Configure AI plan','Resume ATS scan'],prog:100},
      {w:'Week 02',t:'Arrays & Strings',tasks:['Two-pointer techniques','Sliding window patterns','String manipulation','20 Easy LeetCode problems','Aptitude: Number systems'],prog:75},
      {w:'Week 03',t:'Sorting & Searching',tasks:['Binary search mastery','Merge sort & quick sort','Rotated array search','15 Medium problems','Aptitude: Percentages'],prog:45},
      {w:'Week 04',t:'Linked Lists & Stacks',tasks:['Singly/doubly linked lists','Stack & queue problems','Reverse & cycle detection','Mock aptitude test 1','First AI HR mock round'],prog:0},
    ],
    checks:['Diagnostic test done','Resume uploaded','Target companies set','AI plan generated','30 Easy DSA solved','Arrays & strings complete','Binary search mastered','Linked list problems done','Mock aptitude test 1','First HR mock done'],
  },
  2: {
    title:'Core Skills Phase', subtitle:'Weeks 5–8 · Go deeper.',
    weeks:[
      {w:'Week 05',t:'Trees & BSTs',tasks:['Binary tree traversals','BST operations','Height & diameter problems','LCA & path sum','Aptitude: Time & work'],prog:0},
      {w:'Week 06',t:'Graphs & BFS/DFS',tasks:['Graph representations','BFS & DFS deep dive','Topological sort','Dijkstra & shortest path','Mock technical #1'],prog:0},
      {w:'Week 07',t:'Dynamic Programming',tasks:['Memoization vs tabulation','Classic DP patterns','DP on strings & grids','20 DP Medium problems','Group Discussion practice'],prog:0},
      {w:'Week 08',t:'Heaps & Tries',tasks:['Priority queues','Trie data structure','Top K elements patterns','Mock aptitude test 2','Resume revision round 2'],prog:0},
    ],
    checks:['Trees chapter done','Graph algorithms mastered','BFS/DFS problems (20+)','DP patterns understood','50 Medium problems solved','Technical mock #1 done','GD session complete','Heaps & tries covered','Mock aptitude test 2','Resume revised'],
  },
  3: {
    title:'Interview Ready Phase', subtitle:'Weeks 9–12 · Apply with confidence.',
    weeks:[
      {w:'Week 09',t:'Company-Specific Prep',tasks:['Target company problem packs','Company culture deep dive','Compensation benchmarking','Referral network outreach','Full mock (all rounds)'],prog:0},
      {w:'Week 10',t:'System Design',tasks:['Scalability fundamentals','Load balancers & caching','DB design patterns','Design Twitter/Uber/WhatsApp','Technical mock #3'],prog:0},
      {w:'Week 11',t:'Full Simulation Week',tasks:['3 full mock interview days','GD practice (3 rounds)','Review all feedback','Hard problem sprint (30)','Final resume polish'],prog:0},
      {w:'Week 12',t:'Apply with Confidence',tasks:['Readiness score 85%+','Apply to all targets','Track applications','Light revision only','🎯 Placement-ready!'],prog:0},
    ],
    checks:['Company packs done','System design basics','3 full mock sessions','GD practice complete','30 Hard problems cracked','All feedback reviewed','Final resume polished','Readiness 85%+','Applications submitted','Offer received 🎉'],
  },
};

const PLANS_DATA = [
  {name:'Free',tag:'Start exploring at zero cost.',monthly:0,annual:0,btn:'Get Started',cls:'pb-outline',
   feats:[{t:'50 DSA problems/month',y:1},{t:'5 aptitude tests/month',y:1},{t:'Basic company profiles',y:1},{t:'Resume scanner (2 scans)',y:1},{t:'Progress dashboard',y:1},{t:'AI mock interviews',y:0},{t:'Full DSA library',y:0},{t:'Personalized study plan',y:0}]},
  {name:'Pro',tag:'Everything to crack top-tier placements.',monthly:799,annual:479,featured:true,btn:'Get Pro',cls:'pb-fill',
   feats:[{t:'Unlimited DSA problems',y:1},{t:'Unlimited aptitude tests',y:1},{t:'Full company intel (500+)',y:1},{t:'Resume scanner (unlimited)',y:1},{t:'Advanced analytics',y:1},{t:'AI mock interviews (unlimited)',y:1},{t:'Personalized 90-day plan',y:1},{t:'Group discussion AI',y:1}]},
  {name:'Team',tag:'For colleges and coaching institutes.',monthly:499,annual:299,btn:'Contact Sales',cls:'pb-sec',note:'per student/month (min. 20)',
   feats:[{t:'Everything in Pro',y:1},{t:'College leaderboards',y:1},{t:'Placement officer dashboard',y:1},{t:'Bulk student management',y:1},{t:'Custom company packs',y:1},{t:'Dedicated account manager',y:1},{t:'White-label option',y:1},{t:'24/7 priority support',y:1}]},
];

const PROBLEMS_DATA = [
  {diff:'easy',title:'Two Sum',company:'Google, Amazon',status:'✅'},
  {diff:'medium',title:'Longest Substring Without Repeating Characters',company:'Microsoft, Uber',status:'✅'},
  {diff:'easy',title:'Reverse Linked List',company:'TCS, Infosys',status:'✅'},
  {diff:'hard',title:'Word Ladder II',company:'Google',status:'⏳'},
  {diff:'medium',title:'Binary Tree Level Order Traversal',company:'Amazon, Flipkart',status:'⏳'},
  {diff:'medium',title:'Merge K Sorted Lists',company:'Amazon, LinkedIn',status:'⏳'},
  {diff:'hard',title:'Regular Expression Matching',company:'Google, Facebook',status:'⬜'},
  {diff:'medium',title:'Coin Change',company:'Amazon, Microsoft',status:'⬜'},
  {diff:'easy',title:'Valid Parentheses',company:'All Companies',status:'✅'},
  {diff:'hard',title:'Serialize and Deserialize Binary Tree',company:'Google, Facebook',status:'⬜'},
  {diff:'medium',title:'Product of Array Except Self',company:'Amazon, Apple',status:'✅'},
  {diff:'hard',title:'Sliding Window Maximum',company:'Amazon, Google',status:'⬜'},
];

const ACTIVITY_DATA = [
  {icon:'✅',desc:'Solved: Two Sum (Easy)',time:'2h ago',score:'Optimal'},
  {icon:'🎯',desc:'Mock HR round completed',time:'Yesterday',score:'82%'},
  {icon:'📊',desc:'Aptitude test: Quant Basics',time:'2 days ago',score:'74%'},
  {icon:'✅',desc:'Solved: Merge Intervals (Medium)',time:'3 days ago',score:'Optimal'},
  {icon:'🔍',desc:'Viewed: Google Company Profile',time:'3 days ago',score:''},
];

const TOPIC_DATA = [
  {name:'Arrays & Strings',pct:85,color:'var(--accent4)'},
  {name:'Sorting & Searching',pct:70,color:'var(--accent)'},
  {name:'Trees & Graphs',pct:52,color:'var(--accent)'},
  {name:'Dynamic Programming',pct:38,color:'var(--accent2)'},
  {name:'System Design',pct:25,color:'var(--accent2)'},
];

const FAQ_DATA = [
  {q:'Can I cancel anytime?',a:'Yes. Cancel with one click from account settings. You keep access until end of billing period. No questions asked.'},
  {q:'Is there a student discount?',a:'Students with a valid .ac.in or .edu email get an additional 20% off Pro plans on top of the annual discount. Applied at checkout.'},
  {q:'What payment methods are supported?',a:'All major credit/debit cards, UPI, NetBanking, and wallets (Paytm, PhonePe) via Razorpay.'},
  {q:'How does the Team plan work?',a:'Billed per student (min 20). Placement officer gets a dashboard to track all students. Contact us for a custom quote.'},
  {q:'Is my data safe?',a:'All data encrypted in transit and at rest. We never share your data with employers or third parties.'},
];

const MARQUEE_ITEMS = ['Google','Amazon','Microsoft','Flipkart','Infosys','TCS','Wipro','Razorpay','Adobe','Walmart','PhonePe','CRED','Zomato','Swiggy','Meesho','Salesforce','Oracle','IBM','Accenture','Cognizant'];

/* ============================================================
   STATE
============================================================ */
let state = {
  theme: 'dark',
  loggedIn: false,
  user: { firstName:'Rahul', lastName:'Sharma', email:'rahul@iitb.ac.in', role:'SDE' },
  annual: false,
  coFilter: 'all',
  coSearch: '',
  testFilter: 'all',
  featFilter: 'all',
  currentPhase: '1',
  quizState: { active:false, index:0, score:0, answered:false, timer:null },
};

/* ============================================================
   TOAST
============================================================ */
function showToast(msg, color) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.style.borderColor = color || 'var(--accent)';
  t.style.color = color || 'var(--accent)';
  t.classList.add('show');
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove('show'), 3500);
}

/* ============================================================
   THEME
============================================================ */
function setTheme(theme) {
  state.theme = theme;
  document.documentElement.setAttribute('data-theme', theme);
  document.getElementById('themeToggle').textContent = theme === 'dark' ? '🌙' : '☀️';
  localStorage.setItem('placeai-theme', theme);
}
document.getElementById('themeToggle').addEventListener('click', () => {
  setTheme(state.theme === 'dark' ? 'light' : 'dark');
  showToast(state.theme === 'light' ? '☀️ Light mode on' : '🌙 Dark mode on');
});
// Load saved theme
const savedTheme = localStorage.getItem('placeai-theme');
if (savedTheme) setTheme(savedTheme);

/* ============================================================
   PAGE NAVIGATION
============================================================ */
function showPage(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const pg = document.getElementById(pageId);
  if (pg) pg.classList.add('active');
  window.scrollTo(0,0);

  // Nav visibility
  const inDash = pageId === 'dashboard';
  const inAuth = ['loginPage','signupPage'].includes(pageId);
  document.getElementById('navCenter').style.display = inDash || inAuth ? 'none' : '';
  
  const nr = document.getElementById('navRight');
  if (state.loggedIn) {
    nr.innerHTML = `
      <button class="theme-btn" id="themeToggle2" title="Toggle theme">${state.theme === 'dark' ? '🌙' : '☀️'}</button>
      <div class="avatar-btn">${state.user.firstName[0]}${state.user.lastName[0]}</div>`;
    document.getElementById('themeToggle2').addEventListener('click', () => {
      setTheme(state.theme === 'dark' ? 'light' : 'dark');
    });
  } else {
    nr.innerHTML = `
      <button class="theme-btn" id="themeToggle" title="Toggle theme">${state.theme === 'dark' ? '🌙' : '☀️'}</button>
      <button class="btn-sm btn-sm-ghost" id="navLogin">Log In</button>
      <button class="btn-sm btn-sm-fill" id="navSignup">Sign Up</button>`;
    document.getElementById('themeToggle').addEventListener('click', () => setTheme(state.theme === 'dark' ? 'light' : 'dark'));
    document.getElementById('navLogin').addEventListener('click', () => showPage('loginPage'));
    document.getElementById('navSignup').addEventListener('click', () => showPage('signupPage'));
  }
}

function openPanel(panelId) {
  document.querySelectorAll('.sidebar-item').forEach(i => i.classList.remove('active'));
  const si = document.querySelector(`.sidebar-item[data-panel="${panelId}"]`);
  if (si) si.classList.add('active');
  document.querySelectorAll('.dash-panel').forEach(p => p.classList.remove('active'));
  const dp = document.getElementById(panelId);
  if (dp) dp.classList.add('active');
}

/* ============================================================
   AUTH
============================================================ */
function validateEmail(e) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e); }

document.getElementById('navLogin').addEventListener('click', () => showPage('loginPage'));
document.getElementById('navSignup').addEventListener('click', () => showPage('signupPage'));
document.getElementById('heroSignup').addEventListener('click', () => showPage('signupPage'));
document.getElementById('heroLogin').addEventListener('click', () => showPage('loginPage'));
document.getElementById('ctaSignup').addEventListener('click', () => showPage('signupPage'));
document.getElementById('ctaLogin').addEventListener('click', () => showPage('loginPage'));

document.getElementById('loginToSignup').addEventListener('click', () => showPage('signupPage'));
document.getElementById('loginToLanding').addEventListener('click', () => showPage('landing'));
document.getElementById('signupToLogin').addEventListener('click', () => showPage('loginPage'));
document.getElementById('signupToLanding').addEventListener('click', () => showPage('landing'));

document.getElementById('loginSubmit').addEventListener('click', () => {
  const email = document.getElementById('loginEmail').value.trim();
  const pass = document.getElementById('loginPass').value;
  let valid = true;
  if (!validateEmail(email)) { document.getElementById('loginEmailErr').classList.add('show'); valid=false; } else document.getElementById('loginEmailErr').classList.remove('show');
  if (pass.length < 6) { document.getElementById('loginPassErr').classList.add('show'); valid=false; } else document.getElementById('loginPassErr').classList.remove('show');
  if (!valid) return;
  // Simulate login
  const name = email.split('@')[0];
  state.user.firstName = name.charAt(0).toUpperCase() + name.slice(1);
  state.user.lastName = '';
  state.user.email = email;
  loginSuccess();
});

document.getElementById('signupSubmit').addEventListener('click', () => {
  const first = document.getElementById('signupFirst').value.trim();
  const email = document.getElementById('signupEmail').value.trim();
  const pass = document.getElementById('signupPass').value;
  let valid = true;
  if (!validateEmail(email)) { document.getElementById('signupEmailErr').classList.add('show'); valid=false; } else document.getElementById('signupEmailErr').classList.remove('show');
  if (pass.length < 8) { document.getElementById('signupPassErr').classList.add('show'); valid=false; } else document.getElementById('signupPassErr').classList.remove('show');
  if (!valid) return;
  state.user.firstName = first || 'User';
  state.user.lastName = document.getElementById('signupLast').value || '';
  state.user.email = email;
  loginSuccess();
});

function socialLogin(provider) {
  state.user.firstName = provider === 'Google' ? 'Google' : 'GitHub';
  state.user.lastName = 'User';
  state.user.email = provider.toLowerCase() + '@demo.com';
  loginSuccess();
}
window.socialLogin = socialLogin;

function loginSuccess() {
  state.loggedIn = true;
  initDashboard();
  showPage('dashboard');
  showToast(`🎉 Welcome, ${state.user.firstName}! Your dashboard is ready.`);
}

document.getElementById('logoutBtn').addEventListener('click', () => {
  state.loggedIn = false;
  showPage('landing');
  showToast('👋 Logged out successfully.');
});

/* ============================================================
   PASSWORD STRENGTH
============================================================ */
window.checkStrength = function(val) {
  const fill = document.getElementById('strengthFill');
  const label = document.getElementById('strengthLabel');
  if (!fill) return;
  const checks = [val.length >= 8, /[A-Z]/.test(val), /[0-9]/.test(val), /[^A-Za-z0-9]/.test(val)];
  const score = checks.filter(Boolean).length;
  const levels = [{w:'25%',c:'#ef4444',l:'Weak'},{w:'50%',c:'#f59e0b',l:'Fair'},{w:'75%',c:'#a78bfa',l:'Good'},{w:'100%',c:'#10b981',l:'Strong'}];
  const lv = levels[Math.max(0,score-1)] || levels[0];
  fill.style.width = val ? lv.w : '0%';
  fill.style.background = lv.c;
  label.textContent = val ? lv.l : '';
  label.style.color = lv.c;
};

/* ============================================================
   DASHBOARD INIT
============================================================ */
function initDashboard() {
  // Set user info
  const initials = (state.user.firstName[0] || 'U') + (state.user.lastName[0] || '');
  document.getElementById('sidebarAvatar').textContent = initials;
  document.getElementById('sidebarName').textContent = `${state.user.firstName} ${state.user.lastName}`.trim();
  document.getElementById('sidebarEmail').textContent = state.user.email;
  const hr = new Date().getHours();
  const greet = hr < 12 ? 'Good morning' : hr < 17 ? 'Good afternoon' : 'Good evening';
  document.getElementById('welcomeMsg').textContent = `${greet}, ${state.user.firstName}! 👋`;

  renderActivity();
  renderTopics();
  renderStreak();
  animateReadiness();
  renderFeaturesGrid();
  renderRoadmap();
  renderTests();
  renderCompanies();
  renderPricing();
  renderProblems();
  initFAQ();
  setupFeatFilter();
  setupTestFilter();
  setupCoFilters();
  setupPhaseNav();
  setupBilling();
  setupSidebarNav();
}

/* ============================================================
   SIDEBAR NAV
============================================================ */
function setupSidebarNav() {
  document.querySelectorAll('.sidebar-item[data-panel]').forEach(item => {
    item.addEventListener('click', () => openPanel(item.dataset.panel));
  });
}

/* ============================================================
   READINESS
============================================================ */
function animateReadiness() {
  const pctEl = document.getElementById('readinessPct');
  const barEl = document.getElementById('readinessBar');
  let n = 0;
  setTimeout(() => {
    barEl.style.width = '67%';
    const t = setInterval(() => {
      n++;
      pctEl.textContent = n + '%';
      if (n >= 67) clearInterval(t);
    }, 22);
  }, 500);
}

/* ============================================================
   ACTIVITY & TOPICS & STREAK
============================================================ */
function renderActivity() {
  document.getElementById('activityList').innerHTML = ACTIVITY_DATA.map(a => `
    <div class="activity-item">
      <div class="act-icon">${a.icon}</div>
      <div class="act-desc">${a.desc}</div>
      <div class="act-time">${a.time}</div>
      ${a.score ? `<div class="act-score">${a.score}</div>` : ''}
    </div>`).join('');
}

function renderTopics() {
  document.getElementById('topicList').innerHTML = TOPIC_DATA.map(t => `
    <div class="topic-item">
      <div class="topic-header"><span>${t.name}</span><span style="color:${t.color}">${t.pct}%</span></div>
      <div class="topic-bar"><div class="topic-fill" style="width:0%;background:${t.color}" data-w="${t.pct}"></div></div>
    </div>`).join('');
  setTimeout(() => {
    document.querySelectorAll('.topic-fill').forEach(f => { f.style.width = f.dataset.w + '%'; });
  }, 300);
}

function renderStreak() {
  const grid = document.getElementById('streakGrid');
  const levels = [0,0,0,1,0,2,3,0,4,5,3,2,1,0,0,3,4,5,4,3,2,0,1,2,3,4,5,5,4,3,2,1,0,5,5];
  grid.innerHTML = levels.map(l => `<div class="streak-cell s${l}" title="Activity: ${l}"></div>`).join('');
}

/* ============================================================
   FEATURES GRID (Dashboard)
============================================================ */
function renderFeaturesGrid() {
  const grid = document.getElementById('featuresGrid');
  const filter = state.featFilter;
  const filtered = filter === 'all' ? FEATURES_DATA : FEATURES_DATA.filter(f => f.cat === filter);
  grid.innerHTML = filtered.map(f => `
    <div class="fdcard" onclick="showToast('🚀 Opening ${f.title}...')">
      <div class="fdcard-badge">${f.badge}</div>
      <div class="fdcard-icon">${f.icon}</div>
      <div class="fdcard-title">${f.title}</div>
      <p class="fdcard-desc">${f.desc}</p>
      <div class="fdcard-stats">
        ${f.stats.map(s=>`<div class="fds"><span class="fds-val">${s.n}</span><span class="fds-key">${s.k}</span></div>`).join('')}
      </div>
    </div>`).join('');
}

function setupFeatFilter() {
  document.querySelectorAll('#featFilterTabs .ftab').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#featFilterTabs .ftab').forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');
      state.featFilter = btn.dataset.f;
      renderFeaturesGrid();
    });
  });
}

/* ============================================================
   ROADMAP (Dashboard)
============================================================ */
function renderRoadmap() {
  const container = document.getElementById('phaseContents');
  container.innerHTML = Object.keys(ROADMAP_DATA).map(ph => {
    const d = ROADMAP_DATA[ph];
    return `
    <div class="phase-content ${ph==='1'?'active':''}" id="phase-${ph}">
      <div class="weeks-grid">
        ${d.weeks.map(w=>`
          <div class="wcard">
            <div class="wcard-week">${w.w}</div>
            <div class="wcard-title">${w.t}</div>
            <div class="wcard-tasks">${w.tasks.map(t=>`<div class="wtask"><span class="wtask-dot"></span>${t}</div>`).join('')}</div>
            <div class="wcard-bar"><div class="wcard-fill" style="width:0%" data-w="${w.prog}"></div></div>
          </div>`).join('')}
      </div>
      <div class="checklist-section">
        <div class="cl-header">Phase ${ph} Checklist <span class="cl-pct" id="cl-pct-${ph}">0/${d.checks.length}</span></div>
        <div class="cl-bar"><div class="cl-fill" id="cl-fill-${ph}" style="width:0%"></div></div>
        <div class="cl-grid" id="cl-${ph}">
          ${d.checks.map((c,i)=>`<label class="cl-item" id="cli-${ph}-${i}"><input type="checkbox" onchange="updateChecklist('${ph}')"> ${c}</label>`).join('')}
        </div>
      </div>
    </div>`;
  }).join('');

  // Animate progress bars after render
  setTimeout(() => {
    document.querySelectorAll('.wcard-fill').forEach(b => { b.style.width = b.dataset.w + '%'; });
  }, 200);
}

function updateChecklist(ph) {
  const items = document.querySelectorAll(`#cl-${ph} input`);
  const done = Array.from(items).filter(i=>i.checked).length;
  document.getElementById(`cl-pct-${ph}`).textContent = `${done}/${items.length}`;
  document.getElementById(`cl-fill-${ph}`).style.width = (done/items.length*100)+'%';
  items.forEach((cb,i)=>{
    document.getElementById(`cli-${ph}-${i}`).classList.toggle('checked',cb.checked);
  });
}
window.updateChecklist = updateChecklist;

function setupPhaseNav() {
  document.querySelectorAll('.ptab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.ptab').forEach(t=>t.classList.remove('active'));
      tab.classList.add('active');
      document.querySelectorAll('.phase-content').forEach(c=>c.classList.remove('active'));
      const ph = document.getElementById('phase-'+tab.dataset.phase);
      if(ph){ ph.classList.add('active'); setTimeout(()=>{ ph.querySelectorAll('.wcard-fill').forEach(b=>{ b.style.width=b.dataset.w+'%'; }); },200); }
    });
  });
}

/* ============================================================
   MOCK TESTS
============================================================ */
function renderTests() {
  renderTestCards('all');
}

function renderTestCards(filter) {
  const grid = document.getElementById('testGrid');
  const data = filter === 'all' ? TESTS_DATA : TESTS_DATA.filter(t=>t.cat===filter);
  grid.innerHTML = data.map(t => `
    <div class="tcard">
      <div class="tcard-top">
        <span class="tcard-type">${t.type}</span>
        <span class="tcard-diff ${t.diff==='easy'?'easy-diff':t.diff==='medium'?'med-diff':'hard-diff'}">${t.diff.toUpperCase()}</span>
      </div>
      <div class="tcard-body">
        <div class="tcard-title">${t.title}</div>
        <p class="tcard-desc">${t.desc}</p>
        <div class="tcard-meta">
          <div class="tm-item"><div class="tm-val">${t.qs}</div><div class="tm-key">Questions</div></div>
          <div class="tm-item"><div class="tm-val">${t.mins} min</div><div class="tm-key">Duration</div></div>
          <div class="tm-item"><div class="tm-val">${t.rating}★</div><div class="tm-key">Rating</div></div>
          <div class="tm-item"><div class="tm-val">${t.attempts}</div><div class="tm-key">Attempts</div></div>
        </div>
        <button class="tcard-btn" onclick='startQuiz(${JSON.stringify(t)})'>Start Test →</button>
      </div>
    </div>`).join('');
}

function setupTestFilter() {
  document.querySelectorAll('#testFilterTabs .ftab').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#testFilterTabs .ftab').forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');
      renderTestCards(btn.dataset.cat);
    });
  });
}

/* ============================================================
   QUIZ MODAL
============================================================ */
let quizInterval;
window.startQuiz = function(test) {
  const qs = state.quizState;
  qs.index = 0; qs.score = 0; qs.answered = false;
  document.getElementById('quizTitle').textContent = test.title || 'Mock Test';
  document.getElementById('quizModal').classList.add('open');
  renderQuestion();
  startTimer(test.cat === 'aptitude' ? 120 : 90);
};

function renderQuestion() {
  const qs = state.quizState;
  qs.answered = false;
  const q = QUIZ_QUESTIONS[qs.index];
  document.getElementById('qCount').textContent = `Q ${qs.index+1}/${QUIZ_QUESTIONS.length}`;
  document.getElementById('quizProg').style.width = ((qs.index+1)/QUIZ_QUESTIONS.length*100)+'%';
  document.getElementById('quizNext').textContent = qs.index===QUIZ_QUESTIONS.length-1 ? 'Finish ✓' : 'Next →';
  document.getElementById('quizBody').innerHTML = `
    <div class="q-num">Question ${qs.index+1} of ${QUIZ_QUESTIONS.length}</div>
    <div class="q-text">${q.q}</div>
    <div class="q-options">
      ${q.opts.map((o,i)=>`<div class="q-opt" data-i="${i}"><span class="q-letter">${String.fromCharCode(65+i)}</span>${o}</div>`).join('')}
    </div>
    <div class="q-explain" id="qExplain">${q.exp}</div>`;
  document.querySelectorAll('.q-opt').forEach(opt => {
    opt.addEventListener('click', () => {
      if (qs.answered) return;
      qs.answered = true;
      const sel = parseInt(opt.dataset.i);
      const correct = QUIZ_QUESTIONS[qs.index].ans;
      document.querySelectorAll('.q-opt').forEach((o,i)=>{
        if(i===correct) o.classList.add('correct');
        else if(i===sel && sel!==correct) o.classList.add('wrong');
      });
      if(sel===correct) qs.score++;
      document.getElementById('qExplain').style.display='block';
    });
  });
}

function startTimer(seconds) {
  clearInterval(quizInterval);
  let rem = seconds;
  const el = document.getElementById('quizTimer');
  quizInterval = setInterval(() => {
    rem--;
    el.textContent = `${String(Math.floor(rem/60)).padStart(2,'0')}:${String(rem%60).padStart(2,'0')}`;
    el.style.color = rem<=10 ? '#ef4444' : 'var(--accent2)';
    if(rem<=0){clearInterval(quizInterval);showScore();}
  },1000);
}

function showScore() {
  clearInterval(quizInterval);
  const qs = state.quizState;
  const pct = Math.round(qs.score/QUIZ_QUESTIONS.length*100);
  const msg = pct>=80?'🎯 Excellent! Updated your AI plan.':pct>=60?'📈 Good effort. Review the explanations.':'🔁 Keep practicing. Weak areas updated.';
  document.getElementById('quizBody').innerHTML = `
    <div class="score-wrap">
      <div class="score-big">${pct}%</div>
      <div class="score-lbl">Your Score</div>
      <div class="score-stats">
        <div class="ss-item"><div class="ss-val" style="color:#10b981">${qs.score}</div><div class="ss-key">Correct</div></div>
        <div class="ss-item"><div class="ss-val" style="color:#ef4444">${QUIZ_QUESTIONS.length-qs.score}</div><div class="ss-key">Wrong</div></div>
        <div class="ss-item"><div class="ss-val" style="color:var(--accent2)">${pct>=80?'Great!':pct>=60?'Good':'Needs Work'}</div><div class="ss-key">Rating</div></div>
      </div>
      <p class="score-msg">${msg}</p>
    </div>`;
  document.getElementById('quizProg').style.width='100%';
}

document.getElementById('quizNext').addEventListener('click', () => {
  const qs = state.quizState;
  if(qs.index < QUIZ_QUESTIONS.length-1){qs.index++;renderQuestion();}else showScore();
});
document.getElementById('quizSkip').addEventListener('click', () => {
  const qs = state.quizState;
  if(qs.index < QUIZ_QUESTIONS.length-1){qs.index++;renderQuestion();}else showScore();
});
document.getElementById('quizClose').addEventListener('click', () => {
  clearInterval(quizInterval);
  document.getElementById('quizModal').classList.remove('open');
});
document.getElementById('quizModal').addEventListener('click', e=>{
  if(e.target===document.getElementById('quizModal')){clearInterval(quizInterval);document.getElementById('quizModal').classList.remove('open');}
});

/* ============================================================
   COMPANIES
============================================================ */
function renderCompanies() {
  document.getElementById('coSearch').addEventListener('input', e=>{
    state.coSearch=e.target.value.toLowerCase(); renderCoGrid();
  });
  renderCoGrid();
}

function setupCoFilters() {
  document.querySelectorAll('#tierBtns .tier-btn').forEach(btn=>{
    btn.addEventListener('click',()=>{
      document.querySelectorAll('#tierBtns .tier-btn').forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');
      state.coFilter=btn.dataset.tier;
      renderCoGrid();
    });
  });
}

function renderCoGrid() {
  const data = COMPANIES_DATA.filter(c=>{
    const matchTier = state.coFilter==='all'||c.tier===state.coFilter;
    const matchSearch = !state.coSearch||c.name.toLowerCase().includes(state.coSearch)||c.tier.toLowerCase().includes(state.coSearch)||c.role.toLowerCase().includes(state.coSearch);
    return matchTier&&matchSearch;
  });
  const tierColors = {FAANG:'color:#f59e0b;border-color:rgba(245,158,11,0.4)',Product:'color:#06b6d4;border-color:rgba(6,182,212,0.4)',Service:'color:#a78bfa;border-color:rgba(167,139,250,0.4)',Startup:'color:#10b981;border-color:rgba(16,185,129,0.4)'};
  document.getElementById('coGrid').innerHTML = data.length ? data.map(c=>`
    <div class="cocard" onclick='openCompanyPanel(${JSON.stringify(c).replace(/'/g,"&#39;")})'>
      <div class="cocard-top">
        <div class="co-logo">${c.emoji}</div>
        <span class="co-tier" style="${tierColors[c.tier]||''}">${c.tier}</span>
      </div>
      <div class="cocard-body">
        <div class="co-name">${c.name}</div>
        <div class="co-role">${c.role}</div>
        <div class="co-stats">
          <div class="cos-item"><div class="cos-val" style="color:var(--accent)">${c.ctc}</div><div class="cos-key">Avg CTC</div></div>
          <div class="cos-item"><div class="cos-val">${c.placed}+</div><div class="cos-key">Placed</div></div>
          <div class="cos-item"><div class="cos-val">${c.qs}</div><div class="cos-key">Questions</div></div>
          <div class="cos-item"><div class="cos-val">${c.rounds.length}</div><div class="cos-key">Rounds</div></div>
        </div>
        <div class="co-diff-label"><span>Difficulty</span><span>${c.diff}/100</span></div>
        <div class="co-diff-bar"><div class="co-diff-fill" style="width:${c.diff}%"></div></div>
      </div>
    </div>`).join('') : '<div style="color:var(--muted);font-size:0.85rem;padding:2rem;text-align:center;grid-column:1/-1">No companies match your search.</div>';
}

window.openCompanyPanel = function(c) {
  document.getElementById('spTitle').textContent = c.name;
  document.getElementById('spBody').innerHTML = `
    <div class="sp-section">
      <div class="sp-sec-title">Compensation</div>
      <div style="font-family:'Syne',sans-serif;font-weight:800;font-size:1.5rem;color:var(--accent);margin-bottom:0.3rem">${c.ctc}</div>
      <div style="font-size:0.72rem;color:var(--muted)">Average package for freshers (2024 data).</div>
    </div>
    <div class="sp-section">
      <div class="sp-sec-title">Interview Rounds</div>
      <div class="round-list">${c.rounds.map((r,i)=>`<div class="round-item"><div class="rnum">${i+1}</div><div class="rinfo"><h4>${r.t}</h4><p>${r.d}</p></div></div>`).join('')}</div>
    </div>
    <div class="sp-section">
      <div class="sp-sec-title">Most Asked Questions</div>
      <div class="qs-list">${c.asked.map(q=>`<div class="qs-item">${q}</div>`).join('')}</div>
    </div>
    <div class="sp-section">
      <div class="sp-sec-title">Key Stats</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:1rem">
        <div class="cos-item"><div class="cos-val" style="color:var(--accent);font-size:1.4rem">${c.placed}+</div><div class="cos-key">Students Placed</div></div>
        <div class="cos-item"><div class="cos-val" style="font-size:1.4rem">${c.qs}</div><div class="cos-key">Q&As in Bank</div></div>
        <div class="cos-item"><div class="cos-val" style="font-size:1.4rem">${c.diff}/100</div><div class="cos-key">Difficulty Score</div></div>
        <div class="cos-item"><div class="cos-val" style="font-size:1.4rem">${c.rounds.length}</div><div class="cos-key">Rounds</div></div>
      </div>
    </div>`;
  document.getElementById('slidePanel').classList.add('open');
  document.getElementById('panelOverlay').classList.add('open');
};

document.getElementById('spClose').addEventListener('click', closeSlidePanel);
document.getElementById('panelOverlay').addEventListener('click', closeSlidePanel);
function closeSlidePanel(){document.getElementById('slidePanel').classList.remove('open');document.getElementById('panelOverlay').classList.remove('open');}

/* ============================================================
   PRICING
============================================================ */
function renderPricing() {
  renderPriceCards();
}

function renderPriceCards() {
  const annual = state.annual;
  document.getElementById('priceRow').innerHTML = PLANS_DATA.map(p=>{
    const price = annual?p.annual:p.monthly;
    const orig = p.monthly;
    return `
    <div class="pcard ${p.featured?'featured':''}">
      ${p.featured?'<div class="feat-tag">🔥 Most Popular</div>':''}
      <div class="pcard-top">
        <div class="plan-name">${p.name}</div>
        <p class="plan-tag">${p.tag}</p>
        <div class="plan-price">
          ${price>0?`<span class="price-curr">₹</span><span class="price-amt">${price}</span><span class="price-per">/mo</span>`:`<span class="price-amt">Free</span>`}
        </div>
        <div class="price-orig">${annual&&orig>0?`₹${orig}/mo (billed annually)`:'&nbsp;'}</div>
        ${p.note?`<div style="font-size:0.65rem;color:var(--muted)">${p.note}</div>`:''}
      </div>
      <div class="pcard-body">
        <div class="plan-features">
          ${p.feats.map(f=>`<div class="pf-item ${f.y?'':'disabled'}"><span class="${f.y?'pf-yes':'pf-no'}">${f.y?'✓':'✗'}</span>${f.t}</div>`).join('')}
        </div>
        <button class="plan-btn ${p.cls}" onclick="showToast('${p.name==='Free'?'🚀 Redirecting to signup...':p.name==='Pro'?'⚡ Redirecting to checkout...':'📧 Our team will contact you!'}')">${p.btn}</button>
      </div>
    </div>`;
  }).join('');
}

function setupBilling() {
  const toggle = document.getElementById('billToggle');
  if(!toggle) return;
  toggle.addEventListener('click', () => {
    state.annual = !state.annual;
    toggle.classList.toggle('on', state.annual);
    document.getElementById('billMonthly').classList.toggle('active', !state.annual);
    document.getElementById('billAnnual').classList.toggle('active', state.annual);
    renderPriceCards();
  });
}

function initFAQ() {
  const box = document.getElementById('faqBox');
  if(!box) return;
  box.innerHTML = FAQ_DATA.map(f=>`
    <div class="faq-item">
      <div class="faq-q">${f.q}<span class="faq-arr">▾</span></div>
      <div class="faq-a">${f.a}</div>
    </div>`).join('');
  box.querySelectorAll('.faq-item').forEach(item=>{
    item.querySelector('.faq-q').addEventListener('click',()=>{
      const open=item.classList.contains('open');
      box.querySelectorAll('.faq-item').forEach(i=>i.classList.remove('open'));
      if(!open) item.classList.add('open');
    });
  });
}

/* ============================================================
   PROBLEMS
============================================================ */
function renderProblems() {
  document.getElementById('problemList').innerHTML = PROBLEMS_DATA.map(p=>`
    <div class="prob-item" onclick="showToast('🔓 Opening: ${p.title}')">
      <span class="prob-diff ${p.diff==='easy'?'easy-diff':p.diff==='medium'?'med-diff':'hard-diff'}">${p.diff}</span>
      <span class="prob-title">${p.title}</span>
      <span class="prob-company">${p.company}</span>
      <span class="prob-status">${p.status}</span>
    </div>`).join('');
}

/* ============================================================
   LANDING FEATURES GRID
============================================================ */
function renderLandingFeats() {
  document.getElementById('landingFeatsGrid').innerHTML = FEATURES_DATA.slice(0,6).map(f=>`
    <div class="feat-card">
      <div class="feat-icon">${f.icon}</div>
      <div class="feat-title">${f.title}</div>
      <p class="feat-desc">${f.desc}</p>
    </div>`).join('');
}

/* ============================================================
   MARQUEE
============================================================ */
function initMarquee() {
  const track = document.getElementById('marqueeTrack');
  const items = [...MARQUEE_ITEMS,...MARQUEE_ITEMS];
  track.innerHTML = items.map(i=>`<span class="marquee-item">${i}</span>`).join('');
}

/* ============================================================
   HERO COUNTERS
============================================================ */
function animateCounters() {
  document.querySelectorAll('.hstat-num').forEach(el=>{
    const target = +el.dataset.count;
    const suf = el.dataset.suf||'';
    let n = 0;
    const step = target/(1800/16);
    const t = setInterval(()=>{ n=Math.min(n+step,target); el.textContent=Math.floor(n).toLocaleString()+suf; if(n>=target)clearInterval(t); },16);
  });
}

/* ============================================================
   NAV LINKS (landing)
============================================================ */
document.querySelectorAll('.nav-center a[data-scroll]').forEach(a=>{
  a.addEventListener('click', e=>{
    e.preventDefault();
    const sec = document.getElementById(a.dataset.scroll);
    if(sec) sec.scrollIntoView({behavior:'smooth'});
  });
});
document.querySelectorAll('.nav-center a[data-page]').forEach(a=>{
  a.addEventListener('click', e=>{
    if(!a.dataset.scroll){ e.preventDefault(); showPage(a.dataset.page); }
  });
});

/* ============================================================
   SCROLL NAV SHRINK + SECTION HIGHLIGHT
============================================================ */
window.addEventListener('scroll', ()=>{
  document.getElementById('topnav').classList.toggle('scrolled', window.scrollY > 60);
});

/* ============================================================
   FILTER TABS (generic)
============================================================ */
document.addEventListener('click', e=>{
  const tab = e.target.closest('.ftab');
  if(!tab || tab.closest('#featFilterTabs') || tab.closest('#testFilterTabs')) return;
  const parent = tab.closest('.filter-tabs');
  if(!parent) return;
  parent.querySelectorAll('.ftab').forEach(t=>t.classList.remove('active'));
  tab.classList.add('active');
});

/* ============================================================
   INIT
============================================================ */
renderLandingFeats();
initMarquee();
animateCounters();
