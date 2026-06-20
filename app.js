const $ = (s, root = document) => (typeof root === 'string' ? document.querySelector(root) : root).querySelector(s);
const $$ = (s, root = document) => [...(typeof root === 'string' ? document.querySelector(root) : root).querySelectorAll(s)];

const state = {
  scheme: '2022', page: 'dashboard', branch: 'CSE', semester: '5', saved: new Set(),
  resources: [
    {id:1,type:'notes',title:'Database Management Systems — Complete Notes',subject:'DBMS',branch:'CSE',sem:'5',unit:'All units',by:'Prof. A. Rao',downloads:'12.4K',rating:'4.9'},
    {id:2,type:'notes',title:'Computer Networks — Module-wise Notes',subject:'CN',branch:'CSE',sem:'5',unit:'5 modules',by:'Active Catalyst',downloads:'9.8K',rating:'4.8'},
    {id:3,type:'notes',title:'Automata Theory & Computability',subject:'ATC',branch:'CSE',sem:'5',unit:'All units',by:'Dr. N. Kumar',downloads:'7.2K',rating:'4.9'},
    {id:4,type:'notes',title:'Signals and Systems — Complete Notes',subject:'SS',branch:'ECE',sem:'4',unit:'5 modules',by:'Prof. S. Kini',downloads:'8.1K',rating:'4.7'},
    {id:5,type:'notes',title:'Engineering Mathematics IV',subject:'MATH',branch:'CSE',sem:'4',unit:'All units',by:'Active Catalyst',downloads:'15.6K',rating:'4.9'},
    {id:6,type:'notes',title:'Operating Systems — Illustrated Notes',subject:'OS',branch:'CSE',sem:'5',unit:'5 modules',by:'Campus Topper',downloads:'11.3K',rating:'4.8'},
    {id:7,type:'pyq',title:'DBMS 2025 Question Paper + Key',subject:'DBMS',branch:'CSE',sem:'5',unit:'2025',by:'VTU',downloads:'6.3K',rating:'4.8'},
    {id:8,type:'pyq',title:'Computer Networks 2024 PYQ',subject:'CN',branch:'CSE',sem:'5',unit:'2024',by:'VTU',downloads:'5.7K',rating:'4.7'},
    {id:9,type:'pyq',title:'Automata Theory 2023 Question Paper',subject:'ATC',branch:'CSE',sem:'5',unit:'2023',by:'VTU',downloads:'4.9K',rating:'4.8'},
    {id:10,type:'short',title:'DBMS in 18 Pages — Quick Revision',subject:'DBMS',branch:'CSE',sem:'5',unit:'All units',by:'Active Catalyst Editorial',downloads:'10.2K',rating:'4.9'},
    {id:11,type:'short',title:'CN Last-Minute Formula Sheet',subject:'CN',branch:'CSE',sem:'5',unit:'Units 1–5',by:'Active Catalyst Editorial',downloads:'8.5K',rating:'4.8'},
    {id:12,type:'short',title:'Operating Systems — 50 Key Concepts',subject:'OS',branch:'CSE',sem:'5',unit:'All units',by:'Active Catalyst Editorial',downloads:'7.9K',rating:'4.9'}
  ],
  opportunities: [
    {logo:'F',title:'Frontend Engineering Intern',company:'FinBox',location:'Bengaluru · Hybrid',kind:'Internship',skills:['React','JavaScript'],match:'94% match',posted:'2 days ago'},
    {logo:'Z',title:'Graduate Software Engineer',company:'Zoho',location:'Chennai · On-site',kind:'Fresher role',skills:['Java','DSA'],match:'91% match',posted:'Today'},
    {logo:'G',title:'Girl Hackathon 2026',company:'Google India',location:'India · Online',kind:'Hackathon',skills:['Any stack','Team'],match:'88% match',posted:'Closes in 8 days'},
    {logo:'I',title:'Research Intern — Computer Vision',company:'IIIT Bangalore',location:'Bengaluru · On-site',kind:'Research',skills:['Python','ML'],match:'86% match',posted:'3 days ago'},
    {logo:'R',title:'Cloud Engineering Intern',company:'Razorpay',location:'Bengaluru · Hybrid',kind:'Internship',skills:['Cloud','Linux'],match:'83% match',posted:'Yesterday'},
    {logo:'T',title:'Graduate Engineer Trainee',company:'Tata Elxsi',location:'Mysuru · On-site',kind:'Campus drive',skills:['C++','Embedded'],match:'79% match',posted:'5 days ago'}
  ]
};

const navItems = [
  ['dashboard','⌂','Overview'], ['notes','▤','Free Notes'], ['pyqs','▱','Question Papers'],
  ['short','≡','Short Notes'], ['tracker','✦','AI Study Tracker'], ['opportunities','⌁','Internships & Jobs'],
  ['certifications','◇','Certifications'], ['calculator','∑','SGPA / CGPA'], ['mentorship','♧','Mentorship'],
  ['bookmarks','♡','Saved Items']
];

function toast(message) {
  const el = $('#toast'); el.textContent = message; el.classList.add('show');
  clearTimeout(window.toastTimer); window.toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
}

function openModal(id) { $$('.modal-backdrop').forEach(x => x.classList.add('hidden')); $(id).classList.remove('hidden'); }
function closeModals() { $$('.modal-backdrop').forEach(x => x.classList.add('hidden')); }

function setupLanding() {
  $$('[data-action="scheme"]').forEach(b => b.addEventListener('click', () => openModal('#schemeModal')));
  $$('[data-action="login"]').forEach(b => b.addEventListener('click', () => openModal('#loginModal')));
  $$('[data-action="demo"]').forEach(b => b.addEventListener('click', () => openModal('#demoModal')));
  $$('[data-action="close"]').forEach(b => b.addEventListener('click', closeModals));
  $$('[data-action="buy"]').forEach(b => b.addEventListener('click', () => toast('Premium checkout is ready for payment gateway integration.')));
  $$('.modal-backdrop').forEach(m => m.addEventListener('click', e => { if (e.target === m) closeModals(); }));
  $$('.scheme-option').forEach(o => o.addEventListener('click', () => { $$('.scheme-option').forEach(x => x.classList.remove('selected')); o.classList.add('selected'); state.scheme = o.dataset.scheme; }));
  $('#continueScheme').addEventListener('click', enterApp);
  $('#emailLogin').addEventListener('click', () => { const value = $('#emailInput').value; if (!value.includes('@')) return toast('Enter a valid email address.'); closeModals(); openModal('#schemeModal'); toast('Email verified — welcome back!'); });
  $('#googleLogin').addEventListener('click', () => { closeModals(); openModal('#schemeModal'); toast('Google sign-in connected.'); });
  $('#demoPlay').addEventListener('click', e => { e.currentTarget.textContent = '✓'; toast('That was the speedy version. The full product is even better.'); });
}

function enterApp() {
  closeModals(); $('#landing').classList.add('hidden'); $('#app').classList.remove('hidden');
  $('.scheme-pill span').textContent = `${state.scheme} Scheme`;
  renderNav(); navigate('dashboard'); window.scrollTo(0,0);
}

function renderNav() {
  $('#sideNav').innerHTML = navItems.map(([id,icon,label]) => `<button class="nav-item ${state.page===id?'active':''}" data-page="${id}"><span>${icon}</span><span>${label}</span></button>`).join('');
  $$('.nav-item').forEach(b => b.onclick = () => navigate(b.dataset.page));
}

function navigate(page) {
  state.page = page; renderNav(); $('.sidebar').classList.remove('open');
  const renders = {dashboard:renderDashboard, notes:()=>renderLibrary('notes'), pyqs:()=>renderLibrary('pyq'), short:()=>renderLibrary('short'), tracker:renderTracker, opportunities:renderOpportunities, certifications:renderCertifications, calculator:renderCalculator, mentorship:renderMentorship, bookmarks:renderBookmarks};
  (renders[page] || renderDashboard)(); window.scrollTo(0,0);
}

const pageHead = (title,desc,action='') => `<div class="page-head"><div><h1>${title}</h1><p>${desc}</p></div>${action?`<div class="page-actions">${action}</div>`:''}</div>`;

function renderDashboard() {
  const el = $('#appContent');
  el.innerHTML = `
    <div class="dashboard-welcome"><div><h1>Good morning, Aarav 👋</h1><p>Small steps today. Strong results tomorrow.</p></div><div class="date-chip">◷ Friday, 20 June</div></div>
    <div class="dashboard-grid">
      <section class="dash-card dash-hero"><span class="kicker light">ACTIVE CATALYST STUDY PLAN</span><h2>You’re 3 focused sessions away from this week’s goal.</h2><p>Continue DBMS Unit 4 today and your readiness score could move above 72%.</p><button class="btn btn-primary" data-go="tracker">View today’s plan →</button><div class="dash-hero-art"><b>✦</b></div></section>
      <section class="dash-card score-card"><div class="readiness"><b>68%</b></div><div class="score-copy"><small>EXAM READINESS</small><h3>On the right track</h3><p>+6% from last week<br />Next exam: DBMS · 12 days</p></div></section>
    </div>
    <div class="metric-row"><div class="metric"><span class="metric-icon mint">✓</span><div><b>12 / 18</b><small>Units completed</small></div></div><div class="metric"><span class="metric-icon yellow">◎</span><div><b>4h 25m</b><small>Focused this week</small></div></div><div class="metric"><span class="metric-icon blue">▤</span><div><b>27</b><small>Saved resources</small></div></div></div>
    <div class="lower-grid">
      <section class="dash-card"><div class="card-title"><h3>Today’s goals</h3><button data-go="tracker">Open full plan →</button></div>
        ${goal(true,'Review DBMS normalization','Unit 3 · 30 min','Done')}${goal(false,'Practice Computer Networks PYQs','Module 2 · 45 min','4:00 PM')}${goal(false,'Watch OS process scheduling recap','Unit 2 · 25 min','6:30 PM')}${goal(false,'Complete 10 ATC practice questions','Module 1 · 30 min','8:00 PM')}
      </section>
      <section class="dash-card"><div class="card-title"><h3>Matched for you</h3><button data-go="opportunities">See all →</button></div>
        ${miniOpp('F','Frontend Intern','FinBox · Bengaluru','94% match')}${miniOpp('Z','Graduate Engineer','Zoho · Chennai','91% match')}${miniOpp('G','Girl Hackathon 2026','Google · Online','88% match')}
      </section>
    </div>`;
  $$('[data-go]',el).forEach(b => b.onclick = () => navigate(b.dataset.go));
  bindGoals();
}

function goal(done,title,meta,time){return `<div class="goal-item"><button class="goal-check ${done?'done':''}">${done?'✓':''}</button><div><b>${title}</b><small>${meta}</small></div><span>${time}</span></div>`}
function miniOpp(logo,title,company,match){return `<div class="opp-mini"><span class="opp-logo">${logo}</span><div><b>${title}</b><small>${company}</small><small class="match">${match}</small></div></div>`}
function bindGoals(){ $$('.goal-check').forEach(b => b.onclick=()=>{b.classList.toggle('done'); b.textContent=b.classList.contains('done')?'✓':''; toast(b.classList.contains('done')?'Goal complete — nicely done!':'Goal moved back to your list.');}); }

function renderLibrary(type) {
  const map={notes:['Free Notes','Verified, syllabus-aligned notes contributed by faculty and top students.'],pyq:['Previous Year Question Papers','Practice with authentic VTU papers and answer keys.'],short:['Short Notes','Fast, focused revision for the final stretch.']};
  const [title,desc]=map[type];
  $('#appContent').innerHTML = `${pageHead(title,desc,`<button class="btn btn-outline" id="savedView">♡ Saved</button><button class="btn btn-dark" id="contribute">＋ Contribute notes</button>`)}
    <div class="filter-bar"><input id="resourceSearch" placeholder="⌕  Search ${type==='pyq'?'question papers':'notes'}..."/><select id="branchFilter"><option value="all">All branches</option><option>CSE</option><option>ECE</option><option>ME</option><option>CV</option></select><select id="semFilter"><option value="all">All semesters</option>${[1,2,3,4,5,6,7,8].map(x=>`<option>${x}</option>`).join('')}</select><select id="subjectFilter"><option value="all">All subjects</option><option>DBMS</option><option>CN</option><option>ATC</option><option>OS</option><option>MATH</option></select>${type==='pyq'?'<select id="yearFilter"><option value="all">All years</option><option>2025</option><option>2024</option><option>2023</option></select>':''}<span id="resultCount"></span></div><div id="resourceGrid" class="resource-grid"></div>`;
  const update=()=>renderResourceCards(type); ['#resourceSearch','#branchFilter','#semFilter','#subjectFilter','#yearFilter'].forEach(s=>{const n=$(s);if(n)n.addEventListener(n.tagName==='INPUT'?'input':'change',update)}); update();
  $('#savedView').onclick=()=>navigate('bookmarks'); $('#contribute').onclick=()=>toast('Contributor marketplace applications open soon!');
}

function renderResourceCards(type, onlySaved=false) {
  const search=$('#resourceSearch')?.value.toLowerCase()||''; const branch=$('#branchFilter')?.value||'all'; const sem=$('#semFilter')?.value||'all'; const subject=$('#subjectFilter')?.value||'all'; const year=$('#yearFilter')?.value||'all';
  let list=state.resources.filter(r=>(onlySaved?state.saved.has(r.id):r.type===type)&&[r.title,r.subject,r.by,r.unit].join(' ').toLowerCase().includes(search)&&(branch==='all'||r.branch===branch)&&(sem==='all'||r.sem===sem)&&(subject==='all'||r.subject===subject)&&(year==='all'||r.unit===year));
  if($('#resultCount')) $('#resultCount').textContent=`${list.length} resources`;
  const grid=$('#resourceGrid'); if(!grid)return;
  grid.innerHTML=list.length?list.map(resourceCard).join(''):`<div class="empty-state" style="grid-column:1/-1"><span>⌕</span><h2>No resources found</h2><p>Try clearing a filter or using a broader search.</p></div>`;
  bindResourceActions();
}

function resourceCard(r){return `<article class="resource-card"><div class="resource-thumb ${r.type}"><span class="resource-type">${r.type==='pyq'?'QUESTION PAPER':r.type==='short'?'QUICK REVISION':'VERIFIED NOTES'}</span><button class="bookmark ${state.saved.has(r.id)?'saved':''}" data-save="${r.id}">${state.saved.has(r.id)?'♥':'♡'}</button></div><h3>${r.title}</h3><div class="resource-meta"><span>${r.branch}</span><span>·</span><span>Sem ${r.sem}</span><span>·</span><span>${r.unit}</span></div><div class="resource-stats"><span>★ ${r.rating}</span><span>↓ ${r.downloads}</span><span>by ${r.by}</span></div><div class="resource-actions"><button data-preview="${r.id}">Preview</button><button data-download="${r.id}">↓ Download</button></div></article>`}
function bindResourceActions(){
  $$('[data-save]').forEach(b=>b.onclick=()=>{const id=+b.dataset.save; state.saved.has(id)?state.saved.delete(id):state.saved.add(id); b.classList.toggle('saved'); b.textContent=state.saved.has(id)?'♥':'♡'; toast(state.saved.has(id)?'Saved to your library.':'Removed from saved items.'); if(state.page==='bookmarks')renderBookmarks();});
  $$('[data-preview]').forEach(b=>b.onclick=()=>toast('Opening secure document preview…'));
  $$('[data-download]').forEach(b=>b.onclick=()=>toast('Your PDF download has started.'));
}

function renderTracker(){
  $('#appContent').innerHTML=`${pageHead('AI Study Tracker','Turn your syllabus into a focused plan that adapts as you learn.',`<button class="btn btn-outline">Revision reminders: On</button>`)}
    <section class="tracker-upload"><div><span class="kicker light">POWERED BY ACTIVE CATALYST AI</span><h2>Upload it. We’ll make sense of it.</h2><p>Add your syllabus, notes, or internal paper. Active Catalyst identifies topics, estimates coverage, and builds a realistic plan around your exam date.</p></div><div class="dropzone"><label for="studyFile"><b>⇧ Drop PDFs here or browse</b><small>PDF · up to 20 MB · private by default</small></label><input id="studyFile" type="file" accept=".pdf"/></div></section>
    <div class="tracker-stats"><div class="tracker-stat"><span>STUDY PROGRESS</span><b>68%</b><div class="mini-progress"><i style="width:68%"></i></div></div><div class="tracker-stat"><span>COMPLETED UNITS</span><b>12 / 18</b><div class="mini-progress"><i style="width:67%"></i></div></div><div class="tracker-stat"><span>TOPICS REMAINING</span><b>23</b><div class="mini-progress"><i style="width:42%;background:#f7c95c"></i></div></div><div class="tracker-stat"><span>WEEKLY GOAL</span><b>4h 25m</b><div class="mini-progress"><i style="width:74%;background:#7ba7d8"></i></div></div></div>
    <div class="schedule"><section class="dash-card"><div class="card-title"><h3>Your plan · 16–22 June</h3><button>Adjust plan</button></div><div class="week-days"><span>MON<br>16</span><span>TUE<br>17</span><span>WED<br>18</span><span>THU<br>19</span><span class="today">FRI<br>20</span><span>SAT<br>21</span><span>SUN<br>22</span></div>${scheduleTask('09:30','DBMS · Normalization','30 min','done')}${scheduleTask('16:00','Computer Networks · PYQs','45 min','')}${scheduleTask('18:30','Operating Systems · Recap','25 min','')}${scheduleTask('20:00','ATC · Practice set','30 min','')}</section><aside class="dash-card ai-insight"><span>✦</span><h3>Active Catalyst insight</h3><p>Your DBMS performance is strong, but Computer Networks needs two more practice sessions. I’ve kept Saturday lighter so you can catch up without burning out.</p><button id="replan">Rebalance my plan</button></aside></div>`;
  $('#studyFile').onchange=e=>{if(e.target.files[0]){toast(`Analyzing ${e.target.files[0].name}…`);setTimeout(()=>toast('38 topics found. Your plan has been updated!'),1800)}}; $('#replan').onclick=()=>toast('Plan rebalanced around your current pace.'); bindGoals();
}
function scheduleTask(time,title,duration,done){return `<div class="schedule-task"><small>${time}</small><b>${title}</b><button class="goal-check ${done?'done':''}">${done?'✓':''}</button></div>`}

function renderOpportunities(){
  $('#appContent').innerHTML=`${pageHead('Internships & Jobs','AI-matched opportunities, minus the endless scrolling.',`<button class="btn btn-dark">✦ Refresh matches</button>`)}<div class="filter-bar"><input id="oppSearch" placeholder="⌕  Search roles or companies..."/><select id="kindFilter"><option value="all">All opportunities</option><option>Internship</option><option>Fresher role</option><option>Hackathon</option><option>Research</option><option>Campus drive</option></select><select><option>All locations</option><option>Bengaluru</option><option>Remote</option><option>Chennai</option></select><span>Updated 12 min ago</span></div><div id="oppGrid" class="opp-grid"></div>`;
  const update=()=>{const q=$('#oppSearch').value.toLowerCase(),kind=$('#kindFilter').value; const list=state.opportunities.filter(o=>(o.title+o.company).toLowerCase().includes(q)&&(kind==='all'||o.kind===kind)); $('#oppGrid').innerHTML=list.map(o=>`<article class="opportunity-card"><div class="opportunity-top"><span class="company-logo">${o.logo}</span><div><h3>${o.title}</h3><p>${o.company} · ${o.location}</p></div><button class="bookmark">♡</button></div><div class="pill-row"><span class="pill">${o.kind}</span>${o.skills.map(x=>`<span class="pill">${x}</span>`).join('')}</div><div class="opportunity-bottom"><span>✦ ${o.match} · ${o.posted}</span><button data-apply>View & apply ↗</button></div></article>`).join('')||'<div class="empty-state"><h2>No matching roles yet</h2></div>'; $$('[data-apply]').forEach(b=>b.onclick=()=>toast('Opening the verified external application page…')); $$('.opportunity-card .bookmark').forEach(b=>b.onclick=()=>{b.classList.toggle('saved');b.textContent=b.classList.contains('saved')?'♥':'♡';toast('Opportunity saved.');});}; $('#oppSearch').oninput=update;$('#kindFilter').onchange=update;update();
}

function renderCertifications(){
  const certs=[['G','Google','Google Cloud Computing Foundations','Cloud · Beginner','12 hours'],['M','Microsoft','Career Essentials in Generative AI','AI · Beginner','6 hours'],['I','Infosys','Python Programming Fundamentals','Development · Beginner','10 hours'],['N','NPTEL','Data Science for Engineers','Data · Intermediate','8 weeks'],['A','AWS','Cloud Practitioner Essentials','Cloud · Beginner','7 hours'],['S','Skill India','Cybersecurity Basics','Security · Beginner','5 hours']];
  $('#appContent').innerHTML=`${pageHead('Free Certifications','Build career-ready skills with genuinely free courses and credentials.')}<div class="filter-bar"><input id="certSearch" placeholder="⌕  Search certifications..."/><select><option>All domains</option><option>AI & ML</option><option>Cloud</option><option>Development</option></select><select><option>All providers</option><option>Google</option><option>Microsoft</option><option>NPTEL</option></select><select><option>All levels</option><option>Beginner</option><option>Intermediate</option></select><span>42 free credentials</span></div><div class="cert-grid">${certs.map((c,i)=>`<article class="cert-card"><div class="cert-cover"><span class="provider-logo">${c[0]}</span><span>${i%2?'FREE COURSE':'FREE CERTIFICATE'}</span></div><div class="cert-body"><small>${c[1]}</small><h3>${c[2]}</h3><p>${c[3]} · ${c[4]}</p><button data-cert>View course ↗</button></div></article>`).join('')}</div>`; $$('[data-cert]').forEach(b=>b.onclick=()=>toast('Opening the official course page…'));
}

function renderCalculator(){
  $('#appContent').innerHTML=`${pageHead('SGPA / CGPA Calculator','Made for VTU and autonomous grading systems.',`<button class="btn btn-outline" id="exportCalc">⇩ Export PDF</button>`)}<div class="calculator-layout"><section class="calc-card"><div class="calc-tabs"><button class="active">VTU SGPA</button><button>VTU CGPA</button><button>Autonomous</button></div><div class="course-row"><b style="font-size:9px">Course</b><b style="font-size:9px">Credits</b><b style="font-size:9px">Grade</b><span></span></div><div id="courseRows"></div><button id="addCourse" class="add-course">＋ Add another course</button></section><aside class="result-card"><small>YOUR ESTIMATED SGPA</small><b id="sgpaResult">0.00</b><p id="resultNote">Add your grades to see the result.</p><button id="calcButton">Calculate SGPA</button></aside></div>`;
  for(let i=0;i<6;i++)addCourseRow(i); $$('.calc-tabs button').forEach(b=>b.onclick=()=>{$$('.calc-tabs button').forEach(x=>x.classList.remove('active'));b.classList.add('active');toast(`${b.textContent} mode selected.`)}); $('#addCourse').onclick=()=>addCourseRow($$('.course-row','#courseRows').length); $('#calcButton').onclick=calculateSGPA; $('#exportCalc').onclick=()=>toast('Your calculator report is ready to export as PDF.');
}
function addCourseRow(i){const row=document.createElement('div');row.className='course-row';row.innerHTML=`<input placeholder="Course ${i+1}"/><input class="credits" type="number" min="1" max="6" value="4"/><select class="grade"><option value="10">O · 10</option><option value="9">A+ · 9</option><option value="8">A · 8</option><option value="7">B+ · 7</option><option value="6">B · 6</option><option value="5">C · 5</option><option value="4">P · 4</option><option value="0">F · 0</option></select><button title="Remove">×</button>`;row.querySelector('button').onclick=()=>row.remove();$('#courseRows').appendChild(row)}
function calculateSGPA(){let points=0,credits=0;$$('.course-row','#courseRows').forEach(r=>{const c=+$('.credits',r).value||0,g=+$('.grade',r).value;points+=c*g;credits+=c});const result=credits?points/credits:0;$('#sgpaResult').textContent=result.toFixed(2);$('#resultNote').textContent=result>=8.5?'Excellent work — you’re in distinction territory.':result>=7?'Solid standing. A small lift can move you above 8.0.':'Keep going — use the study tracker to strengthen key subjects.';toast('SGPA calculated successfully.');}

function renderMentorship(){
  const mentors=[['PM','Priya Menon','Software Engineer · Atlassian','Placements, DSA, career direction',['Placement prep','Career'],'₹299'],['AS','Arjun Shetty','MS @ Georgia Tech · VTU Alum','Higher studies, SOPs, research',['MS abroad','Research'],'₹349'],['RK','Rashmi Kulkarni','Assistant Professor · 9 yrs','Academics, CSE concepts, exam prep',['Academics','CSE'],'₹199'],['VN','Vikram Nair','Product Designer · Razorpay','Portfolio, design careers, interviews',['UX design','Portfolio'],'₹299'],['SM','Sneha Murthy','Data Scientist · Microsoft','AI/ML roadmap, projects, placements',['AI & ML','Projects'],'₹399'],['KD','Karthik Desai','GATE AIR 184 · IISc','GATE strategy, higher studies',['GATE','Higher studies'],'₹249']];
  $('#appContent').innerHTML=`${pageHead('1:1 Mentorship','Talk to people who’ve already navigated the road ahead.')}<div class="filter-bar"><input placeholder="⌕  Search by name or expertise..."/><select><option>All expertise</option><option>Career guidance</option><option>Academic guidance</option><option>Higher studies</option><option>Research</option></select><select><option>Available this week</option><option>Available today</option></select><span>120+ verified mentors</span></div><div class="mentor-grid">${mentors.map((m,i)=>`<article class="mentor-card"><div class="mentor-head" style="background:${['#e3eee9','#e9edf5','#f2e9df'][i%3]}"><span class="mentor-photo">${m[0]}</span><span class="mentor-status">● Available</span></div><div class="mentor-body"><h3>${m[1]}</h3><small>${m[2]}</small><p>${m[3]}</p><div class="mentor-tags">${m[4].map(x=>`<span>${x}</span>`).join('')}</div><div class="mentor-foot"><b>${m[5]} <small>/ 30 min</small></b><button data-book="${m[1]}">View slots →</button></div></div></article>`).join('')}</div>`; $$('[data-book]').forEach(b=>b.onclick=()=>toast(`${b.dataset.book}'s next slots are ready to book.`));
}

function renderBookmarks(){
  $('#appContent').innerHTML=`${pageHead('Saved Items','Everything you bookmarked, ready when you are.')}<div id="resourceGrid" class="resource-grid"></div>`;
  const grid=$('#resourceGrid'); const list=state.resources.filter(r=>state.saved.has(r.id)); grid.innerHTML=list.length?list.map(resourceCard).join(''):`<div class="empty-state" style="grid-column:1/-1"><span>♡</span><h2>Your saved library is empty</h2><p>Bookmark notes and question papers to find them here.</p><button class="btn btn-dark" id="browseNotes">Browse notes</button></div>`; if($('#browseNotes'))$('#browseNotes').onclick=()=>navigate('notes');bindResourceActions();
}

function setupApp(){
  $('#mobileNav').onclick=()=>$('.sidebar').classList.toggle('open'); $('#changeScheme').onclick=()=>openModal('#schemeModal');
  $('#notifications').onclick=()=>toast('You’re all caught up — 3 new DBMS notes were added this week.');
  $('.ask-ai').onclick=()=>toast('Active Catalyst AI is ready. Full conversational mode connects with your chosen model.');
  $('#globalSearch').addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.value.trim()){navigate('notes');setTimeout(()=>{$('#resourceSearch').value=e.target.value;$('#resourceSearch').dispatchEvent(new Event('input'));},0)}});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModals();if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();$('#globalSearch').focus();}});
}

setupLanding(); setupApp();
