const places = [
  {
    id: 'webstube',
    name: 'Gertruds Webstube',
    short: 'Webstube',
    x: 24.7,
    y: 53.8,
    direction: 'Von der Werkstatttür siehst du über die Gasse auf Bertas Haus.',
  },
  {
    id: 'haus',
    name: 'Bertas Haus',
    short: 'Bertas Haus',
    x: 44.1,
    y: 65.2,
    direction: 'Die Vordertür liegt der Webstube gegenüber. Hinter dem Haus knickt die Gasse ab.',
  },
  {
    id: 'backstube',
    name: 'Die Backstube',
    short: 'Backstube',
    x: 45.7,
    y: 28.7,
    direction: 'Über der nördlichen Häuserzeile siehst du den Schornstein der Backstube.',
  },
  {
    id: 'kai',
    name: 'Der Kai',
    short: 'Kai',
    x: 78.9,
    y: 47.2,
    direction: 'Am Ende der Gasse im Osten reichen die Planken bis ans Rheinufer.',
  },
  {
    id: 'waschhof',
    name: 'Der Waschhof',
    short: 'Waschhof',
    x: 55,
    y: 85.2,
    direction: 'Der Hof liegt im Süden. Zwischen seinen Pfosten laufen die Leinen zum Trocknen.',
  },
];

// Landmarks and bends follow the roads in the 720 × 440 city illustration.
const roads = [
  { from: 'webstube', to: 'backstube', time: 2, path: 'M178 237 L204 233 263 191 307 143 344 123' },
  {
    from: 'webstube',
    to: 'kai',
    time: 2,
    path: 'M178 237 Q298 206 366 194 L452 179 525 176 568 207',
  },
  {
    from: 'webstube',
    to: 'waschhof',
    time: 2,
    path: 'M178 237 L203 235 244 271 296 295 329 332 390 371',
  },
  {
    from: 'backstube',
    to: 'kai',
    time: 3,
    path: 'M344 122 Q370 113 395 131 L452 179 525 176 568 207',
  },
  {
    from: 'backstube',
    to: 'waschhof',
    time: 2,
    path: 'M344 124 Q352 161 359 203 L350 256 374 311 390 371',
  },
];

export function roadBetween(a, b) {
  return roads.find(({ from, to }) => (a === from && b === to) || (a === to && b === from));
}

function placeById(id) {
  return places.find((place) => place.id === id);
}

function memory(place, state) {
  switch (place.id) {
    case 'webstube':
      if (state.cut === 4)
        return 'Hier hast du vier Ellen für Berta vom verkauften Ballen genommen. Auf der Bank blieben acht für Konrad.';
      if (state.cut === 0 && state.route === 'handel')
        return 'Hier hast du die zwölf Ellen zusammengelegt. Der Ballen sollte ungeteilt zu Konrad gehen.';
      if (state.quote)
        return (
          'Am Werktisch hast du ' +
          (state.promise === 'handel' ? 'Else' : 'Berta') +
          ' dein Wort gegeben. „' +
          state.quote +
          '“'
        );
      return 'Hier arbeitet deine Tante Gertrud. Auf dem Tisch liegt das Leinen, auf dessen Erlös Else wartet.';
    case 'haus':
      if (state.corrected)
        return 'An Bertas Hoftür hast du selbst nachgefragt. Wer nur an der Vordertür gewartet hatte, konnte die Übergabe im Hof nicht sehen.';
      if (state.node === 'ende-wache')
        return 'Else hat Berta am Kopfende abgelöst. Du hast Peter den Krug hingehalten.';
      if (state.hilfe === 'waesche')
        return 'Hier hast du Bertas Wäsche aufgehängt. Vom Bett aus sah Peter, wie du die Ecke noch einmal festgeknotet hast.';
      if (state.hilfe === 'schale')
        return 'Du hast Peter das Brot eingeweicht, während Berta schlief. Er wollte seine Suppe heute wieder genauso dünn.';
      if (state.route === 'haus')
        return 'Vier Ellen aus Gertruds Ballen hast du für Peter geschnitten. Von seinem Haus sind es nur ein paar Schritte zurück an deinen Werktisch.';
      return place.direction;
    case 'backstube':
      if (!state.plan?.length)
        return 'Du hast Mehl von den Kerben gewischt. Was nach einem tiefen Schnitt aussah, waren zwei Laibe Brot.';
      if (state.route === 'haus')
        return state.late
          ? 'Du kamst nach dem Waschhof an den Ofen. Der letzte Laib war schon vergeben.'
          : 'Hier hast du für Peters Brotsuppe einen warmen Laib bekommen. Dann ging es weiter zum Waschhof.';
      return state.late
        ? 'Du hast erst beim Bäcker nach Elses Schulden gefragt. Als du an den Kai kamst, war Konrad fort.'
        : 'Du hattest das Geld vom Kai schon bei dir, als du an der Backstube ankamst.';
    case 'kai':
      if (state.node === 'handelheim' && state.late)
        return 'An Konrads Platz hing nur noch das lose Seil. Sein Knecht will die Pfennige morgen bringen.';
      if (state.plan?.length)
        return state.late
          ? 'Konrads Schiff war schon fort. Else musste noch eine Nacht anschreiben lassen.'
          : 'Du hast das Geld gerade noch bekommen, bevor sich das Seil vom Pfosten löste.';
      return 'Über diese Planken kommt Konrads Leinen aufs Wasser. Seit dem Gang vom Werktisch kennst du den Weg zum Ufer.';
    case 'waschhof':
      return state.late
        ? 'Du hast auf die Wäscherin gewartet, um Bertas Tragtuch abzuholen. Inzwischen verkaufte der Bäcker die letzten Brote.'
        : 'Mit dem Brot im Arm hast du hier das gewaschene Tragtuch für Berta abgeholt.';
  }
}

function make(tag, className, value) {
  const node = document.createElement(tag);
  node.className = className;
  if (value) node.textContent = value;
  return node;
}

function position(pin, place) {
  pin.style.left = place.x + '%';
  pin.style.top = place.y + '%';
}

function mapBase(label) {
  const map = make('div', 'stadtkarte-plan');
  map.setAttribute('role', 'group');
  map.setAttribute('aria-label', label);
  const picture = make('img', 'stadtkarte-bild');
  picture.src = new URL('./bilder/weidenried.svg', import.meta.url).href;
  picture.width = 720;
  picture.height = 440;
  picture.alt =
    'Gezeichnete Ansicht von Weidenried. Am rechten Kartenrand fließt der Rhein. Die Backstube liegt im Norden, der Waschhof im Süden.';
  map.append(picture);
  return map;
}

function drawRoute(map, stops) {
  map.querySelector('.route-line')?.remove();
  if (!stops.length) return;
  const layer = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  layer.setAttribute('viewBox', '0 0 720 440');
  layer.setAttribute('aria-hidden', 'true');
  layer.classList.add('route-line');
  let previous = 'webstube';
  for (const id of stops) {
    const road = roadBetween(previous, id);
    if (!road) return;
    const line = document.createElementNS(layer.namespaceURI, 'path');
    line.setAttribute('d', road.path);
    layer.append(line);
    previous = id;
  }
  map.querySelector('img').after(layer);
}

export function errandMap(buttons) {
  const map = mapBase('Wähle die beiden Ziele in deiner Reihenfolge.');
  map.classList.add('route-plan');
  const start = make('span', 'route-start', 'Webstube');
  position(start, placeById('webstube'));
  map.append(start);
  for (const [id, button] of buttons) {
    position(button, placeById(id));
    map.append(button);
  }
  return {
    map,
    update(plan) {
      drawRoute(map, plan);
      for (const [id, button] of buttons) {
        const order = plan.indexOf(id) + 1;
        button.disabled = order > 0;
        button.textContent = (order ? order + '. ' : '') + placeById(id).short;
      }
    },
  };
}

export function cityMap(state, selectedPlace) {
  const known = new Set(state.visited || []);
  const section = make('section', 'stadtkarte');
  const map = mapBase('Orte auf der Karte von Weidenried');
  const planned = state.draft?.plan;
  const saved = Array.isArray(planned) ? planned : state.plan;
  const stops = Array.isArray(saved) && saved.every(placeById) ? saved : [];
  drawRoute(map, stops);

  const info = make('div', 'stadtkarte-notiz');
  info.setAttribute('aria-live', 'polite');
  info.setAttribute('aria-atomic', 'true');
  const pins = [];
  function select(index) {
    const place = places[index];
    const seen = known.has(place.id);
    pins.forEach((pin, number) => pin.setAttribute('aria-pressed', String(index === number)));
    const header = make('div', 'stadtkarte-ort');
    header.append(
      make('strong', '', place.name),
      make('span', 'stadtkarte-besuch', seen ? 'Schon besucht' : 'Noch unbesucht'),
    );
    info.replaceChildren(header, make('p', '', seen ? memory(place, state) : place.direction));
  }

  for (const [index, place] of places.entries()) {
    const seen = known.has(place.id);
    const pin = make('button', 'stadtkarte-pin' + (seen ? ' bekannt' : ''));
    pin.type = 'button';
    position(pin, place);
    pin.setAttribute('aria-label', place.name + (seen ? ', schon besucht' : ', noch unbesucht'));
    const symbol = make('span', 'stadtkarte-punkt');
    symbol.setAttribute('aria-hidden', 'true');
    pin.append(symbol, document.createTextNode(place.short));
    pin.addEventListener('click', () => select(index));
    pins.push(pin);
    map.append(pin);
  }
  const last = (state.visited || []).at(-1);
  select(
    Math.max(
      0,
      places.findIndex(
        (place) => place.id === (typeof selectedPlace === 'string' ? selectedPlace : last),
      ),
    ),
  );

  const paths = make('details', 'stadtkarte-wege');
  const summary = make('summary', '', 'Wegzeiten nachschlagen');
  const list = make('ul', '');
  for (const { from, to, time } of roads) {
    const item = make('li', '');
    const path = placeById(from).short + ' – ' + placeById(to).short;
    item.append(make('span', '', path), make('span', '', time + ' Wegzeiten'));
    list.append(item);
  }
  paths.append(
    summary,
    list,
    make(
      'p',
      'stadtkarte-hinweis',
      'Bertas Haus liegt direkt gegenüber. Karte und Wegzeiten gehören zur erfundenen Stadt Weidenried.',
    ),
  );
  section.append(map);
  if (stops.length) {
    const route = make('p', 'route-note');
    const label = planned ? 'Geplanter Botengang' : 'Dein Botengang';
    route.append(
      make('strong', '', label),
      ['webstube', ...stops].map((id) => placeById(id).short).join(' → '),
    );
    section.append(route);
  }
  section.append(info, paths);
  return section;
}
