import { scene } from './story.js';
import { exercise, witnessAccounts } from './uebungen.js';
import { cityMap } from './karte.js';
import { sources } from './quellen.js';

const game = document.querySelector('#game');
const panel = document.querySelector('#panel');
const journalButton = document.querySelector('#journal');
const key = 'pytales:stadtluft:weidenried:1';
const icons = {
  map: '<path d="m2 5 6-2 8 3 6-2v15l-6 2-8-3-6 2zM8 3v15m8-12v15"/>',
  book: '<path d="M12 5c-3-2-6-3-10-2v15c4-1 7 0 10 2 3-2 6-3 10-2V3c-4-1-7 0-10 2Zm0 0v15"/>',
  journal: '<path d="M6 3h13v18H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2ZM8 3v18m3-12h5m-5 4h5"/>',
  arrow: '<path d="M3 12h17m-6-6 6 6-6 6"/>',
  close: '<path d="m5 5 14 14m0-14L5 19"/>',
  pin: '<path d="M19 10c0 5-7 12-7 12S5 15 5 10a7 7 0 0 1 14 0Z"/><circle cx="12" cy="10" r="2"/>',
  feather: '<path d="M4 21 17 8M7 16C6 8 13 3 21 3c0 8-5 15-13 14"/>',
  expand: '<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/>',
};
function icon(id) {
  const box = document.createElement('span');
  box.className = 'icon';
  box.setAttribute('aria-hidden', 'true');
  box.innerHTML =
    '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">' +
    icons[id] +
    '</svg>';
  return box;
}
function el(tag, cls, value) {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (value !== undefined) node.textContent = value;
  return node;
}
function button(label, cls, act, arrow = false) {
  const b = el('button', cls);
  b.type = 'button';
  b.append(el('span', '', label));
  if (arrow) b.append(icon('arrow'));
  b.addEventListener('click', act);
  return b;
}
function inlineMeta(symbol, value) {
  const tag = el('span', 'inline-meta');
  tag.append(icon(symbol), document.createTextNode(value));
  return tag;
}
function fresh(name = 'Agnes') {
  return {
    node: 'morgen',
    name,
    promise: null,
    quote: '',
    cut: null,
    route: null,
    plan: [],
    late: false,
    corrected: false,
    visited: [],
    log: [],
  };
}
function load() {
  try {
    const s = JSON.parse(localStorage.getItem(key));
    if (
      s &&
      typeof s.name === 'string' &&
      Array.isArray(s.visited) &&
      Array.isArray(s.log) &&
      scene(s)?.title
    )
      return s;
  } catch {
    /* Das Spiel funktioniert auch ohne lokalen Speicher. */
  }
  return null;
}
let state = load();
let cover = !state;
let draftName = state?.name ?? 'Agnes';
let opener;
const artwork = {
  cover: [
    'szene-0.webp',
    'Eine junge Weberin blickt aus dem Werkstattfenster. Vor ihr steht ein Korb mit gefaltetem Leinen, hinter ihr liegt das Stadttor.',
    'Am Fenster von Gertruds Webstube',
  ],
  workshop: [
    'szene-2.webp',
    'Eine ältere und eine jüngere Weberin sehen einander über der gespannten Leinenbahn am Webstuhl an.',
    'Gertruds Webstube',
  ],
  quay: [
    'szene-1.webp',
    'Auf den Planken liegt der verschnürte Leinenballen. Hinter einem leeren Lastboot überspannt eine Steinbrücke den Fluss.',
    'Am Flusskai',
  ],
  house: [
    'szene-3.webp',
    'Eine Frau im grünen Umhang steht vor der schweren Holztür. Auf der Stufe wartet ein Korb mit Brot.',
    'Bertas Haustür',
  ],
  room: [
    'kammer.webp',
    'Peter blickt vom Bett zum offenen Fenster. Auf einem Hocker neben ihm liegen ein Holzlöffel und ein Leinentuch. Darauf steht ein Tonbecher.',
    'In Peters Kammer',
  ],
  bakery: [
    'backstube.webp',
    'Auf dem bemehlten Tisch liegen die beiden Hälften eines Kerbholzes neben einem aufgebrochenen Brotlaib. Im Hintergrund glüht der Backofen.',
    'Das Kerbholz in der Backstube',
  ],
  loom: [
    'werktisch.svg',
    'Auf der hölzernen Arbeitsplatte liegen Leinen, Maß und Schere.',
    'Auf dem Werktisch',
  ],
  morning: [
    'gasse-morgen.webp',
    'Gertrud öffnet links den ersten Werkstattladen. Gegenüber steht Berta in der Rundbogentür und hält mit beiden Händen einen Korb.',
    'Die Webergasse am Morgen',
  ],
  noon: [
    'gasse-mittag.webp',
    'In der offenen Werkstatt sitzt eine Weberin am Webstuhl. Gegenüber ist die Haustür zu, aus dem Fenster schaut eine Frau. Ein beladener Karren steht auf dem Weg zum Fluss.',
    'Die Webergasse am Mittag',
  ],
  evening: [
    'gasse-abend.webp',
    'Links ist ein Werkstattladen geschlossen. Am anderen Fenster wird Leinen zusammengelegt. Gegenüber nimmt eine Frau im Kerzenlicht ein Bündel entgegen.',
    'Die Webergasse am Abend',
  ],
};
function photo(id, caption, expandable = true) {
  const [file, alt, note] = artwork[id] || artwork.workshop;
  const figure = el('figure', 'plate plate-' + id);
  const img = el('img');
  img.src = 'bilder/' + file;
  img.alt = alt;
  const cap = el('figcaption');
  cap.append(icon('pin'), el('span', '', caption || note));
  if (expandable) {
    const zoom = button('', 'expand-picture', () => openPicture(note, img));
    zoom.setAttribute('aria-label', 'Bild vergrößern');
    zoom.replaceChildren(icon('expand'));
    cap.append(zoom);
  }
  figure.append(img, cap);
  return figure;
}
function openPicture(title, img) {
  const body = el('div', 'picture-detail');
  const viewport = el('div', 'picture-window');
  viewport.setAttribute('role', 'region');
  viewport.setAttribute('aria-label', 'Bildausschnitt mit Pfeiltasten verschieben');
  const full = el('img', 'full-picture');
  full.src = img.src;
  full.alt = img.alt;
  viewport.append(full);
  const toggle = button('Details vergrößern', 'text-button', () => {
    const enlarged = viewport.classList.toggle('enlarged');
    toggle.firstElementChild.textContent = enlarged ? 'Ganzes Bild zeigen' : 'Details vergrößern';
    viewport.tabIndex = enlarged ? 0 : -1;
    if (enlarged) {
      viewport.scrollLeft = (viewport.scrollWidth - viewport.clientWidth) / 2;
      viewport.scrollTop = (viewport.scrollHeight - viewport.clientHeight) / 2;
      viewport.focus({ preventScroll: true });
    }
  });
  body.append(viewport, toggle);
  openPanel(title, body);
}
function openPanel(title, content) {
  if (!panel.open) opener = document.activeElement;
  document.querySelector('#panelTitle').textContent = title;
  document.querySelector('#panelBody').replaceChildren(content);
  if (!panel.open) panel.showModal();
  panel.scrollTop = 0;
  document.querySelector('#close').focus({ preventScroll: true });
}
panel.addEventListener('close', () => {
  if (opener?.isConnected) opener.focus({ preventScroll: true });
});
function openMap(place) {
  const section = cityMap(cover ? fresh(draftName) : state, place);
  const known = cover
    ? []
    : ['morning', 'noon', 'evening'].filter(
        (id) => scene(state).art === id || state.log.some((entry) => entry.art === id),
      );
  if (known.length >= 2) {
    const gallery = el('details', 'street-views');
    gallery.append(el('summary', '', 'Die Webergasse im Tageslauf'));
    const controls = el('div', 'view-controls');
    const view = el('div', 'street-view');
    const times = { morning: 'Morgen', noon: 'Mittag', evening: 'Abend' };
    function select(id) {
      view.replaceChildren(photo(id, null, false));
      for (const b of controls.children)
        b.setAttribute('aria-pressed', String(b.dataset.view === id));
    }
    for (const id of known) {
      const b = button(times[id], 'time-choice', () => select(id));
      b.dataset.view = id;
      controls.append(b);
    }
    select(known.at(-1));
    gallery.append(controls, view);
    section.append(gallery);
  }
  openPanel('Stadtkarte', section);
}
function openSources() {
  openPanel('Quellen & Spielwelt', sources());
}
function openJournal() {
  const body = el('div', 'journal-body');
  body.append(el('p', 'eyebrow', 'WEGBUCH VON ' + state.name));
  if (state.quote) body.append(el('blockquote', 'quote', '„' + state.quote + '“'));
  const list = el('ol', 'entries');
  const entries = [...state.log];
  const current = scene(state);
  if (current.ending) entries.push(current);
  for (const entry of entries) {
    const item = el('li');
    item.append(
      el('small', '', 'Tag ' + entry.day + ' · ' + entry.place),
      el('h3', '', entry.title),
    );
    if (entry.text) item.append(el('p', '', entry.text));
    if (entry.paragraphs) {
      const details = el('details', 'reread');
      const summary = el('summary', '', 'Szene nachlesen');
      summary.setAttribute('aria-label', 'Szene nachlesen – ' + entry.title);
      details.append(summary);
      for (const line of entry.paragraphs) details.append(el('p', '', line));
      for (const [person, words] of entry.accounts || []) {
        details.append(el('h4', '', person), el('p', '', words));
      }
      item.append(details);
    }
    list.append(item);
  }
  if (state.log.length) body.append(list);
  else
    body.append(el('p', '', 'Hier findest du deine Zusagen und die Wege, die du gegangen bist.'));
  body.append(
    button('Von vorn beginnen', 'text-button', () => {
      const ask = el('div');
      ask.append(
        el(
          'p',
          '',
          'Eine neue Geschichte beginnt am ersten Morgen. Dein bisheriger Weg wird beim neuen Spielbeginn ersetzt.',
        ),
        button('Zur Namenswahl', 'primary', () => {
          panel.close();
          showCover();
        }),
        button('Weiter im Wegbuch', 'text-button', openJournal),
      );
      openPanel('Noch einmal beginnen?', ask);
    }),
  );
  openPanel('Dein Wegbuch', body);
}
for (const [id, symbol, action] of [
  ['map', 'map', openMap],
  ['journal', 'journal', openJournal],
  ['sources', 'book', openSources],
]) {
  const b = document.getElementById(id);
  b.prepend(icon(symbol));
  b.addEventListener('click', action);
}
document.getElementById('close').append(icon('close'));
document.getElementById('close').addEventListener('click', () => panel.close());

function store() {
  try {
    localStorage.setItem(key, JSON.stringify(state));
  } catch {
    /* Privater Modus ohne Speicher. */
  }
}
function saveDraft(draft) {
  state.draft = draft;
  store();
}
function remember(id) {
  if (id && !state.visited.includes(id)) state.visited.push(id);
}
function visit() {
  const place = scene(state).place.toLowerCase();
  if (place.includes('webstube') || place.includes('werkstatt') || state.node === 'morgen')
    remember('webstube');
  if (place.includes('kai') || place.includes('anleger')) remember('kai');
  if (place.includes('berta') || place.includes('haustür') || place.includes('peters kammer'))
    remember('haus');
  if (place.includes('waschhof')) remember('waschhof');
  if (place.includes('backstube')) remember('backstube');
}
function advance(node, patch, note) {
  const previous = scene(state);
  delete state.draft;
  state.log.push({
    paragraphs: previous.paragraphs,
    accounts: previous.task === 'witness' ? witnessAccounts(patch.corrected) : undefined,
    day: previous.day,
    place: previous.place,
    title: previous.title,
    art: previous.art,
    text: note,
  });
  Object.assign(state, patch, { node });
  if (patch.plan) for (const stop of patch.plan) remember(stop);
  if (patch.corrected) remember('haus');
  visit();
  store();
  render(true);
}
function showCover() {
  cover = true;
  draftName = state?.name || 'Agnes';
  render(true);
}
function start(name) {
  state = fresh(name);
  cover = false;
  visit();
  store();
  render(true);
}
function coverPage() {
  const spread = el('section', 'cover-spread');
  const copy = el('div', 'cover-copy');
  const date = el('p', 'eyebrow cover-kicker');
  date.append(el('span', 'red-rule'), document.createTextNode('Oberrhein · September 1349'));
  const title = el('h1', '', 'Stadtluft');
  const summary = el(
    'p',
    'lead',
    'Gertrud hat den letzten Ballen Leinen verkauft. Von dem Geld soll Else ihren Lohn bekommen. Jetzt steht Berta in der Tür. Ihr Bruder liegt im Fieber, und das Laken unter ihm ist nass.',
  );
  const form = el('form', 'start-form');
  const label = el('label', '', 'Dein Name in der Geschichte');
  label.htmlFor = 'player-name';
  const controls = el('div', 'start-controls');
  const inputWrap = el('div', 'name-wrap');
  const input = el('input');
  input.id = 'player-name';
  input.name = 'name';
  input.maxLength = 40;
  input.value = draftName;
  input.autocomplete = 'off';
  input.required = true;
  input.addEventListener('input', () => {
    draftName = input.value;
    input.setCustomValidity('');
  });
  inputWrap.append(icon('feather'), input);
  const submit = el('button', 'primary');
  submit.type = 'submit';
  submit.append(el('span', '', 'Geschichte beginnen'), icon('arrow'));
  controls.append(inputWrap, submit);
  form.append(label, controls);
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = input.value.trim();
    if (name) start(name);
    else {
      input.setCustomValidity('Gib deiner Figur einen Namen.');
      input.reportValidity();
    }
  });
  copy.append(
    date,
    title,
    el('p', 'subtitle', 'Ein Ballen Leinen'),
    el('div', 'thread-rule'),
    summary,
    form,
  );
  if (state)
    copy.append(
      button('Bisherigen Weg fortsetzen', 'text-button', () => {
        cover = false;
        render(true);
      }),
    );
  const image = photo('cover');
  image.classList.add('cover-plate');
  spread.append(copy, image);
  const section = el('section', 'places');
  const head = el('div', 'section-heading');
  head.append(
    el('h2', '', 'Schauplätze'),
    button('Stadtkarte öffnen', 'section-link', openMap, true),
  );
  const strip = el('div', 'location-grid');
  for (const [art, title, note] of [
    [
      'workshop',
      'Gertruds Webstube',
      'Der Webstuhl steht dicht am Fenster. Hier arbeitest du mit deiner Tante Gertrud.',
    ],
    [
      'house',
      'Bertas Haus',
      'Berta wohnt schräg gegenüber. Zur Gasse hat das Haus eine schwere Holztür.',
    ],
    [
      'quay',
      'Der Flusskai',
      'Bei den Lastkähnen werden die Ballen gewogen und von Hand über die Bordwand gehoben.',
    ],
  ]) {
    const card = el('button', 'location-card');
    card.type = 'button';
    const img = el('img');
    img.src = 'bilder/' + artwork[art][0];
    img.alt = '';
    const name = el('span', 'location-name', title);
    name.append(icon('arrow'));
    card.append(img, name);
    card.addEventListener('click', () => {
      const info = el('div', 'place-note');
      info.append(
        photo(art, null, false),
        el('p', '', note),
        button(
          'Auf der Stadtkarte ansehen',
          'text-button',
          () => openMap({ workshop: 'webstube', house: 'haus', quay: 'kai' }[art]),
          true,
        ),
      );
      openPanel(title, info);
    });
    strip.append(card);
  }
  section.append(head, strip);
  game.append(spread, section);
  return title;
}
function taskResult(kind, patch) {
  if (kind === 'loom') {
    const goesHome = patch.route === 'haus';
    advance(
      goesHome ? 'haus1' : 'handel1',
      patch,
      goesHome ? 'Vier Ellen für Berta, acht für Konrad.' : 'Der ganze Ballen geht an Konrad.',
    );
  } else if (kind === 'errand') {
    const names = { kai: 'Kai', waschhof: 'Waschhof', backstube: 'Backstube' };
    const order = patch.plan.map((p) => names[p] || p).join(' → ');
    advance(
      state.route + 'heim',
      patch,
      order +
        (patch.late
          ? ' · Beim zweiten Halt war schon geschlossen.'
          : ' · Beide Türen waren noch offen.'),
    );
  } else {
    advance(
      state.route + '4',
      patch,
      patch.corrected
        ? 'Du hast an der Hoftür selbst mit Berta gesprochen.'
        : 'Du hältst fest, was Lene und Mirjam jeweils selbst gesehen haben.',
    );
  }
}
function storyPage() {
  const current = scene(state);
  const above = el('div', 'scene-mast');
  const chapter = el('div', 'chapter-name');
  chapter.append(
    el('span', 'mini-title', 'Stadtluft'),
    el('span', 'chapter-divider', '/'),
    el('span', '', current.ending ? 'Epilog' : 'Tag ' + current.day + ' von 4'),
  );
  const days = el('ol', 'day-line');
  days.setAttribute('aria-label', 'Verlauf der vier Tage');
  for (let i = 1; i <= 4; i++) {
    const li = el('li', i <= current.day ? 'elapsed' : '');
    li.setAttribute('aria-label', 'Tag ' + i);
    if (i === current.day) li.setAttribute('aria-current', 'step');
    days.append(li);
  }
  above.append(chapter, days);
  const layout = el('div', 'scene-layout' + (current.task ? ' task-layout' : ''));
  const article = el('article', 'story-copy');
  const eyebrow = el('p', 'eyebrow scene-date');
  eyebrow.append(
    el('span', 'red-rule'),
    document.createTextNode('Tag ' + current.day + ' · ' + current.when),
  );
  const title = el('h1', 'scene-title', current.title);
  const place = el('div', 'place-line');
  place.append(inlineMeta('pin', current.place));
  article.append(eyebrow, title, place);
  for (const p of current.paragraphs) article.append(el('p', 'prose', p));
  const side = el('aside', 'scene-aside');
  if (current.task) {
    side.classList.add('exercise-aside');
    side.setAttribute('aria-label', 'Aufgabe zur Szene');
    side.append(
      exercise(current.task, state, (patch) => taskResult(current.task, patch), saveDraft),
    );
    if (current.task === 'errand')
      side.append(button('Wege auf der Stadtkarte ansehen', 'text-button', openMap, true));
    if (current.task !== 'loom') {
      const illustration = photo(current.art, current.caption);
      illustration.classList.add('task-plate');
      article.append(illustration);
    }
  } else {
    side.append(photo(current.art || 'morning', current.caption));
    if (state.quote) {
      const note = el('div', 'word-note');
      note.append(
        el('p', 'eyebrow', state.promise === 'haus' ? 'Dein Wort an Berta' : 'Dein Wort an Else'),
        el('p', 'pledge', '„' + state.quote + '“'),
      );
      side.append(note);
    }
  }
  layout.append(article, side);
  game.append(above, layout);
  if (current.ending) {
    const controls = el('div', 'ending-controls');
    controls.append(
      button('Einen anderen Weg spielen', 'primary', showCover, true),
      button('Meinen Weg nachlesen', 'text-button', openJournal),
    );
    article.append(controls);
  } else if (!current.task) {
    const choices = el('div', 'choices');
    for (const choice of current.choices)
      choices.append(
        button(
          choice.text,
          'choice',
          () => advance(choice.next, choice.set || {}, choice.text),
          true,
        ),
      );
    article.append(choices);
  }
  return title;
}
function render(focus = false) {
  game.replaceChildren();
  journalButton.hidden = cover;
  game.className = cover ? 'cover' : 'in-story';
  const title = cover ? coverPage() : storyPage();
  document.title = cover ? 'Stadtluft · PyTales' : title.textContent + ' · Stadtluft';
  if (focus) {
    title.tabIndex = -1;
    title.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: 'instant' });
  }
}
render();
if (location.hash === '#quellen') openSources();
