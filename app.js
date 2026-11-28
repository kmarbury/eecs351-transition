// FLAT = true when every file sits in one folder (no pages/, figures/ or audio/ subfolders).
const FLAT = true;
const url = f => FLAT ? `${f}.html` : `pages/${f}.html`;
const fix = t => FLAT ? t.replace(/(src|href)="(figures|audio)\//g, '$1="') : t;
// Page list: each page is built from one or more files in pages/. Add a file name here to add a section.
const PAGES = {
  home: ['home'],
  dataset: ['dataset-intro', 'dataset-tempo', 'dataset-key', 'dataset-spectrum', 'dataset-energy', 'dataset-output'],
  updates: ['updates'],
  'updates-tempo': ['updates-tempo'], 'updates-key': ['updates-key'], 'updates-spectrum': ['updates-spectrum'],
  'updates-energy': ['updates-energy'], 'updates-scoring': ['updates-scoring'], 'updates-transition': ['updates-transition'],
  dsp: ['dsp'], results: ['results']
};
const SUB = [['updates','Overview'],['updates-tempo','Tempo'],['updates-key','Key'],['updates-spectrum','Spectrum'],['updates-energy','Energy &amp; Structure'],['updates-scoring','Scoring'],['updates-transition','How the Transition Works']];
async function route() {
  let h = (location.hash || '#home').slice(1);
  if (!PAGES[h]) h = 'home';
  const top = h.split('-')[0];
  const subnav = top === 'updates' ? '<div class="sub">' + SUB.map(([k, n]) => `<a href="#${k}" class="${k === h ? 'on' : ''}">${n}</a>`).join('') + '</div>' : '';
  const parts = await Promise.all(PAGES[h].map(f => fetch(url(f)).then(r => r.ok ? r.text().then(fix) : `<div class="todo">Could not load ${url(f)}</div>`).catch(() => `<div class="todo">Could not load ${url(f)}</div>`)));
  const app = document.getElementById('app');
  app.innerHTML = subnav + parts.join('\n');
  document.querySelectorAll('nav a').forEach(a => a.classList.toggle('on', a.dataset.p === top));
  document.title = top[0].toUpperCase() + top.slice(1) + ' – Song Transition System';
  scrollTo(0, 0);
}
addEventListener('hashchange', route); route();
