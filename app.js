// FLAT = true when every file sits in one folder (no pages/, figures/ or audio/ subfolders).
const FLAT = true;
const url = f => FLAT ? `${f}.html` : `pages/${f}.html`;
const fix = t => FLAT ? t.replace(/(src|href)="(figures|audio)\//g, '$1="') : t;
// Page list: each page is built from one or more files in pages/. Add a file name here to add a section.
const PAGES = {
  home: ['home'],
  data: ['data'],
  analysis: ['analysis-intro', 'analysis-tempo', 'analysis-key', 'analysis-spectrum', 'analysis-energy', 'analysis-output'],
  methods: ['updates'],
  'methods-tempo': ['updates-tempo'], 'methods-key': ['updates-key'], 'methods-spectrum': ['updates-spectrum'],
  'methods-energy': ['updates-energy'], 'methods-scoring': ['updates-scoring'], 'methods-transition': ['updates-transition'],
  dsp: ['dsp'], results: ['results'], conclusions: ['conclusions'], team: ['team']
};
const SUB = [['methods','Overview'],['methods-tempo','Tempo'],['methods-key','Key'],['methods-spectrum','Spectrum'],['methods-energy','Energy &amp; Structure'],['methods-scoring','Scoring'],['methods-transition','How the Transition Works']];
const ALIASES = {
  dataset: 'analysis',
  updates: 'methods',
  'updates-tempo': 'methods-tempo',
  'updates-key': 'methods-key',
  'updates-spectrum': 'methods-spectrum',
  'updates-energy': 'methods-energy',
  'updates-scoring': 'methods-scoring',
  'updates-transition': 'methods-transition'
};
async function route() {
  let h = (location.hash || '#home').slice(1);
  h = ALIASES[h] || h;
  if (!PAGES[h]) h = 'home';
  const top = h.split('-')[0];
  const subnav = top === 'methods' ? '<div class="sub">' + SUB.map(([k, n]) => `<a href="#${k}" class="${k === h ? 'on' : ''}">${n}</a>`).join('') + '</div>' : '';
  const parts = await Promise.all(PAGES[h].map(f => fetch(url(f)).then(r => r.ok ? r.text().then(fix) : `<div class="todo">Could not load ${url(f)}</div>`).catch(() => `<div class="todo">Could not load ${url(f)}</div>`)));
  const app = document.getElementById('app');
  app.innerHTML = subnav + parts.join('\n');
  document.querySelectorAll('nav a').forEach(a => a.classList.toggle('on', a.dataset.p === top));
  const title = { methods: 'Methods', analysis: 'Analysis', team: 'Team Members' }[top] || top[0].toUpperCase() + top.slice(1);
  document.title = title + ' – Song Transition System';
  scrollTo(0, 0);
}
addEventListener('hashchange', route); route();
