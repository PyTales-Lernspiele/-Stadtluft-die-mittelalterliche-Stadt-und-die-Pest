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
      if (state.route === 'haus')
        return 'Vier Ellen aus Gertruds Ballen hast du für Peter geschnitten. Von seinem Haus sind es nur ein paar Schritte zurück an deinen Werktisch.';
      return place.direction;
    case 'backstube':
      return 'Auf deinem Botengang bist du bis zur Backstube gekommen. Von hier führt ein Weg zum Kai und einer zum Waschhof.';
    case 'kai':
      return 'Über diese Planken kommt Konrads Leinen aufs Wasser. Seit dem Gang vom Werktisch kennst du den Weg zum Ufer.';
    case 'waschhof':
      return 'Am Waschhof endet einer deiner Botengänge. Von hier kennst du den kurzen Weg zurück zu Gertruds Webstube.';
  }
}

function make(tag, className, value) {
  const node = document.createElement(tag);
  node.className = className;
  if (value) node.textContent = value;
  return node;
}

export function cityMap(state, selectedPlace) {
  const known = new Set(state.visited || []);
  const section = make('section', 'stadtkarte');
  const map = make('div', 'stadtkarte-plan');
  map.setAttribute('role', 'group');
  map.setAttribute('aria-label', 'Orte auf der Karte von Weidenried');
  const picture = make('img', 'stadtkarte-bild');
  picture.src = new URL('./bilder/weidenried.svg', import.meta.url).href;
  picture.width = 720;
  picture.height = 440;
  picture.alt =
    'Gezeichnete Ansicht von Weidenried. Am rechten Kartenrand fließt der Rhein. Die Backstube liegt im Norden, der Waschhof im Süden.';
  map.append(picture);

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
    pin.style.left = place.x + '%';
    pin.style.top = place.y + '%';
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
  const distances = [
    ['Webstube – Backstube', '2 Wegstücke'],
    ['Webstube – Kai', '2 Wegstücke'],
    ['Webstube – Waschhof', '2 Wegstücke'],
    ['Backstube – Kai', '3 Wegstücke'],
    ['Backstube – Waschhof', '2 Wegstücke'],
  ];
  for (const [path, duration] of distances) {
    const item = make('li', '');
    item.append(make('span', '', path), make('span', '', duration));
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
  section.append(map, info, paths);
  return section;
}
