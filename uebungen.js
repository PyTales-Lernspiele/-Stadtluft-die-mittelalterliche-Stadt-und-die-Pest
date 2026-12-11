const make = (tag, text, klass) => {
  const item = document.createElement(tag);
  if (text !== null && text !== undefined) item.textContent = text;
  if (klass) item.className = klass;
  return item;
};

function action(text, use, attributes = {}) {
  const button = make('button', text, 'u-button');
  button.type = 'button';
  for (const [attribute, value] of Object.entries(attributes))
    button.setAttribute(attribute, value);
  button.addEventListener('click', use);
  return button;
}

function statusLine() {
  const item = make('p', '', 'u-status');
  item.setAttribute('role', 'status');
  return item;
}

function focusHeading(text) {
  const title = make('h3', text, 'u-question');
  title.tabIndex = -1;
  return title;
}

function commit(label, run) {
  const button = action(label, run, { 'data-complete': '' });
  button.classList.add('u-commit');
  return button;
}

function worktable(root, s, done) {
  const promise = make('blockquote', '', 'u-quote');
  promise.append(
    make('span', 'Dein Wort an ' + (s.promise === 'haus' ? 'Berta' : 'Else'), 'u-attribution'),
    make('p', '„' + s.quote + '“'),
  );
  const picture = make('figure', '', 'u-worktable');
  const drawing = make('img');
  drawing.src = new URL('./bilder/werktisch.svg', import.meta.url).href;
  drawing.width = 800;
  drawing.height = 330;
  drawing.alt =
    'Auf Gertruds Werktisch liegt der Ballen neben einer Bügelschere. Zwölf Kerben teilen den Stoff am Maßstab ein.';
  const fabric = make('span', '', 'u-cut-piece');
  fabric.setAttribute('aria-hidden', 'true');
  fabric.hidden = true;
  const left = make('span', '', 'u-fabric-label u-left-label');
  const right = make('span', '', 'u-fabric-label u-right-label');
  for (const label of [left, right]) {
    label.setAttribute('aria-hidden', 'true');
    label.hidden = true;
  }
  picture.append(drawing, fabric, left, right);

  const question = make('fieldset', '', 'u-field');
  question.append(make('legend', 'Wo setzt du die Schere an?'), picture);
  const status = statusLine();
  let chosen = null;
  const finish = commit('Die Aufteilung festlegen', () => {
    if (chosen !== null) done({ cut: chosen, route: chosen === 4 ? 'haus' : 'handel' });
  });
  finish.disabled = true;

  function choose(cut) {
    chosen = cut;
    for (const button of picture.querySelectorAll('[data-cut]')) {
      button.setAttribute('aria-pressed', Number(button.dataset.cut) === cut);
    }
    fabric.hidden = cut !== 4;
    left.hidden = cut !== 4;
    right.hidden = false;
    right.classList.toggle('u-whole', cut === 0);
    left.replaceChildren(make('strong', 'Berta'), make('span', '4 Ellen'));
    right.replaceChildren(make('strong', 'Konrad'), make('span', 12 - cut + ' Ellen'));
    finish.disabled = false;
    const kept = s.promise === (cut === 4 ? 'haus' : 'handel');
    const wages =
      cut === 4
        ? 'Berta bekommt vier Ellen. Konrad zahlt für acht Ellen. Für Else bleibt ein Lohnrest offen.'
        : 'Konrad zahlt für alle zwölf Ellen. Elses ganzer Lohn ist gedeckt. Berta geht ohne frisches Leinen heim.';
    const addressee = s.promise === 'haus' ? 'Berta' : 'Else';
    status.textContent =
      wages +
      ' ' +
      (kept ? 'Damit hältst du dein Wort an ' : 'Damit brichst du dein Wort an ') +
      addressee +
      '.';
  }
  for (const [cut, length, label] of [
    [4, '4 Ellen', 'Abschneiden'],
    [0, '12 Ellen', 'Ganz lassen'],
  ]) {
    const marker = action('', () => choose(cut), {
      'data-cut': cut,
      'aria-pressed': 'false',
      'aria-label': cut ? 'Vier Ellen für Berta abschneiden' : 'Den Ballen ganz lassen',
    });
    marker.classList.add('u-mark');
    marker.append(make('strong', length), make('span', label));
    picture.append(marker);
  }
  root.append(promise, question, status, finish);
}

const stops = {
  kai: { label: 'Kai', opens: 2, shuts: 4, purpose: 'Konrad zahlt am Steg aus.' },
  waschhof: {
    label: 'Waschhof',
    opens: 5,
    shuts: 7,
    purpose: 'Die Wäscherin gibt dir Bertas trockenes Tragtuch.',
  },
  backstube: { label: 'Backstube', opens: 4, shuts: 7 },
};

function distance(a, b) {
  return [a, b].includes('kai') && [a, b].includes('backstube') ? 3 : 2;
}

function schedule(plan) {
  let time = 0;
  let previous = 'webstube';
  return plan.map((id) => {
    const stop = stops[id];
    const walk = distance(previous, id);
    const arrival = time + walk;
    const service = Math.max(arrival, stop.opens);
    const missed = service > stop.shuts;
    time = service + 1;
    previous = id;
    return { id, walk, arrival, service, missed };
  });
}

function errand(root, s, done) {
  const trade = s.route === 'handel';
  const other = trade ? 'kai' : 'waschhof';
  const stations = [other, 'backstube'];
  const heading = make('h3', 'Zwischen Früh- und Mittagsglocke', 'u-question');
  const intro = make(
    'p',
    'Du gehst bei der Frühglocke los (0). Bis zur Mittagsglocke (8) rechnet Gertrud mit acht gleich langen Wegzeiten. Eine Übergabe braucht eine davon. Kommst du zu früh, wartest du.',
    'u-instruction',
  );
  const hours = make('dl', '', 'u-hours');
  for (const id of stations) {
    const stop = stops[id];
    const item = make('div');
    const purpose =
      id === 'backstube'
        ? trade
          ? 'Der Bäcker hat Elses offene Brotrechnung zur Hand.'
          : 'Der Bäcker gibt die frischen Laibe aus.'
        : stop.purpose;
    item.append(
      make('dt', stop.label),
      make('dd', 'Offen von ' + stop.opens + ' bis einschließlich ' + stop.shuts + '. ' + purpose),
    );
    hours.append(item);
  }
  const paths = make(
    'p',
    'Von der Webstube zu jedem Ziel: 2 Wegzeiten. Zwischen ' +
      stops[other].label +
      ' und Backstube: ' +
      distance(other, 'backstube') +
      ' Wegzeiten.',
    'u-paths',
  );
  let plan = [];
  const prompt = focusHeading('Wohin gehst du zuerst?');
  const controls = make('div', '', 'u-options');
  const timeline = make('ol', '', 'u-timeline');
  const status = statusLine();
  const reset = action(
    'Reihenfolge ändern',
    () => {
      plan = [];
      paint();
      controls.firstElementChild.focus();
    },
    { 'data-reset-plan': '' },
  );
  const finish = commit('Diesen Weg gehen', () => {
    if (plan.length !== 2) return;
    done({ late: schedule(plan).some((step) => step.missed), plan: [...plan] });
  });
  const foot = make('div', '', 'u-options');
  foot.append(finish, reset);
  const directions = { kai: 'Zum Kai', waschhof: 'Zum Waschhof', backstube: 'Zur Backstube' };
  const buttons = new Map(
    stations.map((id) => [
      id,
      action(
        directions[id],
        () => {
          if (plan.includes(id)) return;
          plan.push(id);
          paint();
          if (plan.length === 2) finish.focus();
          else buttons.get(stations.find((otherId) => !plan.includes(otherId))).focus();
        },
        { 'data-stop': id },
      ),
    ]),
  );
  controls.append(...buttons.values());

  function paint() {
    prompt.textContent = ['Wohin gehst du zuerst?', 'Wohin gehst du danach?', 'Dein Botengang'][
      plan.length
    ];
    const full = plan.length === 2;
    for (const [id, b] of buttons) b.disabled = plan.includes(id);
    controls.hidden = full;
    reset.hidden = !plan.length;
    finish.hidden = !full;
    timeline.replaceChildren();
    const steps = schedule(plan);
    for (const step of steps) {
      const row = make('li');
      let result = 'Die Tür steht offen.';
      if (step.missed) result = 'Schon geschlossen.';
      else if (step.arrival < step.service) result = 'Du wartest bis ' + step.service + '.';
      row.append(
        make('strong', stops[step.id].label),
        make('span', 'Ankunft bei ' + step.arrival + '. ' + result),
      );
      timeline.append(row);
    }
    const missed = steps.find((step) => step.missed);
    if (!full)
      status.textContent = plan.length ? 'Ein Halt ist eingetragen. Wähle den zweiten.' : '';
    else if (!missed) status.textContent = 'Beide Türen sind zur Übergabe offen.';
    else if (trade)
      status.textContent =
        'Als du am Kai eintriffst, ist Konrad mit dem Schiff fort. Else muss bis morgen auf das Geld warten.';
    else
      status.textContent =
        'Als du an den Ofen kommst, ist der letzte Laib vergeben. Für heute bleibt der Korb leer.';
  }
  root.append(heading, intro, hours, paths, prompt, controls, timeline, status, foot);
  paint();
}

const reports = {
  lorenz: {
    speaker: 'Lorenz',
    where: 'Fährknecht am Kai',
    claim: 'Berta nimmt heute keinen Korb an.',
    hearsay:
      '„Marthas Tochter kam mit ihrem Korb wieder an den Kai. Sie hat an Bertas Tür gewartet. Ich musste beim Boot bleiben.“',
    person: 'lene',
    witness: 'Marthas Tochter Lene',
    observation:
      '„Unser Korb stand leer vor der verriegelten Vordertür. Ich habe geklopft, bis mir die Knöchel wehtaten. Hinten am Haus war ich nicht.“',
    fact: 'leer',
    finding: 'Lene sah den leeren Korb vor der verriegelten Vordertür.',
  },
  gertrud: {
    speaker: 'Gertrud',
    where: 'Weberin in der Gasse',
    claim: 'Berta nimmt heute Körbe an.',
    hearsay:
      '„Ich habe Mirjam mit leeren Händen zurückkommen sehen. Sie hatte den Korb durch den Hof getragen. An der Tür war ich nicht dabei.“',
    person: 'mirjam',
    witness: 'Mirjam',
    observation:
      '„Berta hat die Hoftür mit dem Fuß aufgehalten. Ich habe ihr den Korb in die Arme gelegt. Ich konnte die Vordertür von dort nicht sehen.“',
    fact: 'uebergabe',
    finding: 'Mirjam gab Berta einen Korb durch die Hoftür.',
  },
};

function witness(root, s, done) {
  const verified = new Set();
  const cards = make('div', '', 'u-reports');
  const next = make('div', '', 'u-inquiry');
  const announce = statusLine();
  let corrected;
  const finish = commit('Die Nachricht mitnehmen', () => {
    if (corrected !== undefined) done({ corrected, clarificationDelay: corrected ? 1 : 0 });
  });
  finish.hidden = true;
  root.append(cards, next, announce, finish);

  function showReports() {
    cards.replaceChildren();
    for (const [id, report] of Object.entries(reports)) {
      const card = make('section', '', 'u-report');
      card.append(make('p', report.where, 'u-attribution'), make('h3', '„' + report.claim + '“'));
      if (verified.has(id))
        card.append(
          make(
            'p',
            report.speaker +
              ' hörte es von ' +
              (id === 'lorenz' ? 'Lene' : 'Mirjam') +
              '. ' +
              report.finding,
            'u-found',
          ),
        );
      else
        card.append(action(report.speaker + ' befragen', () => inspect(id), { 'data-trace': id }));
      cards.append(card);
    }
  }

  function replaceInquiry(title, quote, instruction, controls) {
    const heading = focusHeading(title);
    next.replaceChildren(
      heading,
      make('blockquote', quote, 'u-testimony'),
      make('p', instruction, 'u-instruction'),
      controls,
    );
    announce.textContent = '';
    heading.focus();
  }

  function inspect(id) {
    const report = reports[id];
    const choices = make('div', '', 'u-options');
    const people = { lene: 'Marthas Tochter Lene', mirjam: 'Mirjam', [id]: report.speaker };
    for (const [person, name] of Object.entries(people)) {
      choices.append(
        action(
          name,
          () => {
            if (person === report.person) inspectObservation(id);
            else if (person === id)
              announce.textContent =
                report.speaker +
                ' war bei der Übergabe oder an der Haustür nicht dabei. Frag nach der Person, auf die sich diese Nachricht stützt.';
            else
              announce.textContent =
                name +
                ' kann von einer anderen Tür erzählen. Von wem hat ' +
                report.speaker +
                ' diese Nachricht?';
          },
          { 'data-person': person },
        ),
      );
    }
    replaceInquiry(
      report.speaker + ' erinnert sich',
      report.hearsay,
      'Zu wem führt diese Nachricht?',
      choices,
    );
  }

  function inspectObservation(id) {
    const report = reports[id];
    const options = make('div', '', 'u-options u-evidence');
    for (const [fact, label] of [
      ['leer', 'Der Korb vor der Vordertür war leer.'],
      ['uebergabe', 'Berta nahm an der Hoftür einen Korb entgegen.'],
      ['schluss', 'Berta hat den ganzen Tag niemandem die Tür geöffnet.'],
    ]) {
      options.append(
        action(
          label,
          () => {
            if (fact !== report.fact) {
              announce.textContent =
                fact === 'schluss'
                  ? 'Dafür hätte die Zeugin beide Türen den ganzen Tag beobachten müssen.'
                  : 'Das hat die andere Zeugin gesehen. Lies noch einmal, wo diese Frau stand.';
              return;
            }
            verified.add(id);
            next.replaceChildren();
            showReports();
            if (verified.size === 2) clarify();
            else {
              announce.textContent =
                'Diese Spur führt zu ' + report.witness + '. Verfolge die andere Nachricht.';
              cards.querySelector('button').focus();
            }
          },
          { 'data-evidence': fact },
        ),
      );
    }
    replaceInquiry(
      report.witness + ' erzählt',
      report.observation,
      'Was hat sie selbst beobachtet?',
      options,
    );
  }

  function clarify() {
    const heading = focusHeading('Zwei Türen, zwei Beobachtungen');
    const decision = make('div', '', 'u-options');
    const talk = action('An der Hoftür nachfragen', () => choose(true), {
      'data-clarify': 'yes',
      'aria-pressed': 'false',
    });
    const leave = action('Beide Beobachtungen weitergeben', () => choose(false), {
      'data-clarify': 'no',
      'aria-pressed': 'false',
    });
    decision.append(talk, leave);
    next.replaceChildren(
      heading,
      make('p', 'Der Gang zu Berta und zurück kostet eine weitere Wegzeit.', 'u-instruction'),
      decision,
    );
    announce.textContent = '';
    heading.focus();
    function choose(visit) {
      corrected = visit;
      talk.disabled = true;
      leave.disabled = true;
      talk.setAttribute('aria-pressed', String(visit));
      leave.setAttribute('aria-pressed', String(!visit));
      announce.textContent = visit
        ? 'An der Hoftür sagt Berta: „Wenn ich bei Peter sitze, höre ich das Klopfen vorn kaum. Am Hoffenster kann ich sehen, wer kommt.“ Als du zurückgehst, liegt die Gasse schon im Schatten.'
        : 'Du nimmst Lenes und Mirjams Worte mit. Warum Berta nur die Hoftür geöffnet hat, bleibt für dich offen.';
      finish.hidden = false;
      finish.focus();
    }
  }
  showReports();
}

export function exercise(kind, state, done) {
  const root = make('section', '', 'u-task u-' + kind);
  const builder = { loom: worktable, errand, witness }[kind];
  if (!builder) throw new Error('Unbekannte Aufgabe: ' + kind);
  builder(root, state, done);
  return root;
}
