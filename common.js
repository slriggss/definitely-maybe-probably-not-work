// Shared header + tabs, injected on every page.
(function () {
  const page = location.pathname.split('/').pop() || 'index.html';
  const tabs = [
    ['index.html', '&lt;&gt; Code', ''],
    ['sportsballs.html', 'Sportsballs', '1'],
    ['ispy.html', 'I Spy', '2'],
    ['pacman.html', 'Pac-Prof', '3'],
    ['minesweeper.html', 'Minesweeper', '4'],
    ['blocks.html', 'Bad Blocks', '5'],
    ['404.html', 'Contact', ''],
  ];
  const html = `
  <div class="top">
    <div class="crumb">
      <span>📁</span><a href="index.html">pacheco</a><span class="muted">/</span><b><a href="index.html">definitely-maybe-probably-not-work</a></b>
      <span class="badge">Public</span><span class="spacer"></span>
      <button class="btn" onclick="this.textContent='⭐ Starred (thank you)'">⭐ Star</button>
      <button class="btn" onclick="this.textContent='🍴 Forked (why)'">🍴 Fork</button>
    </div>
    <nav class="tabs">${tabs.map(t => `<a href="${t[0]}" class="${page === t[0] ? 'on' : ''}">${t[1]}${t[2] ? `<span class="count">${t[2]}</span>` : ''}</a>`).join('')}</nav>
  </div>`;
  document.body.insertAdjacentHTML('afterbegin', html);
  document.body.insertAdjacentHTML('beforeend', '<div class="desk" role="alert"><span>🖥️</span><h1>This is serious enterprise software.</h1><p class="muted">Please find a desk.</p></div>');
  document.body.insertAdjacentHTML('beforeend', '<footer>© 2026 Totally Real Software, Inc. Not affiliated with any actual code-hosting website. Made with love and poor judgment. Press Esc to look busy.</footer>');
})();

// Fake achievements: each one pops up once per browser.
window.achieve = function (id, title) {
  const KEY = 'pacheco-achievements';
  let got = [];
  try { got = JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) {}
  if (got.includes(id)) return;
  try { localStorage.setItem(KEY, JSON.stringify([...got, id])); } catch (e) {}
  let stack = document.querySelector('.achs');
  if (!stack) { stack = document.createElement('div'); stack.className = 'achs'; stack.setAttribute('aria-live', 'polite'); document.body.appendChild(stack); }
  const a = document.createElement('div');
  a.className = 'ach';
  a.innerHTML = '<span>🏆</span><div><small>Achievement unlocked</small><b></b></div>';
  a.querySelector('b').textContent = title;
  stack.appendChild(a);
  setTimeout(() => a.remove(), 4500);
};

// Boss key: Esc swaps the site for a very dull spreadsheet. Games check window.bossMode and pause.
(function () {
  const rows = [['Department','Q1','Q2','Q3','Q4','Total','Variance','Notes']];
  const names = ['Staplers','Toner','Synergy','Meetings','Pre-meetings','Binders','Lanyards','Alignment','Coffee (decaf)','Misc.','Misc. (other)','Chairs','Training','Compliance','Printer repair','Follow-ups','Folders','Whiteboards'];
  names.forEach((n, i) => {
    const q = [1, 2, 3, 4].map(k => 1200 + ((i + 3) * (k + 7) * 137) % 7800);
    const t = q.reduce((a, b) => a + b);
    rows.push([n, ...q.map(v => v.toLocaleString('en-US')), t.toLocaleString('en-US'), (((i * 7) % 11) - 5) / 10 + '%', i % 4 ? '' : 'Pending review']);
  });
  const sheet = document.createElement('div');
  sheet.className = 'boss';
  sheet.hidden = true;
  sheet.innerHTML = '<div class="boss-bar">Q4_Budget_FINAL_v7(2).xlsx</div><div class="boss-fx">fx&nbsp;&nbsp;=SUM(B2:E19)</div><table><tr><th></th>' +
    [...'ABCDEFGH'].map(c => '<th>' + c + '</th>').join('') + '</tr>' +
    rows.map((r, i) => '<tr><th>' + (i + 1) + '</th>' + r.map(c => '<td>' + c + '</td>').join('') + '</tr>').join('') + '</table>';
  document.body.appendChild(sheet);
  const title = document.title;
  window.bossMode = false;
  addEventListener('keydown', e => {
    if (e.key !== 'Escape' || e.repeat) return;
    e.preventDefault();
    window.bossMode = !window.bossMode;
    sheet.hidden = !window.bossMode;
    document.documentElement.style.overflow = window.bossMode ? 'hidden' : '';
    document.title = window.bossMode ? 'Q4_Budget_FINAL_v7(2).xlsx' : title;
    if (document.activeElement) document.activeElement.blur();
    if (!window.bossMode) achieve('boss', 'Looked extremely busy');
  });
})();
