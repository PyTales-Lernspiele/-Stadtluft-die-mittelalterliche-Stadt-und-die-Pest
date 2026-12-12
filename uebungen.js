import { errandMap, roadBetween } from './karte.js';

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

function worktable(root, s, done, saveDraft) {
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
    [4, '4 Ellen', 'Teilen'],
    [0, '12 Ellen', 'Ganz lassen'],
  ]) {
    const marker = action(
      '',
      () => {
        choose(cut);
        saveDraft({ cut });
      },
      {
        'data-cut': cut,
        'aria-pressed': 'false',
        'aria-label': cut ? 'Vier Ellen für Berta abschneiden' : 'Den Ballen ganz lassen',
      },
    );
    marker.classList.add('u-mark');
    marker.append(make('strong', length), make('span', label));
    picture.append(marker);
  }
  root.append(promise, question, status, finish);
  if ([0, 4].includes(s.draft?.cut)) choose(s.draft.cut);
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

function schedule(plan) {
  let time = 0;
  let previous = 'webstube';
  return plan.map((id) => {
    const stop = stops[id];
    const walk = roadBetween(previous, id).time;
    const arrival = time + walk;
    const service = Math.max(arrival, stop.opens);
    const missed = service > stop.shuts;
    time = service + 1;
    previous = id;
    return { id, walk, arrival, service, missed };
  });
}

function errand(root, s, done, saveDraft) {
  const trade = s.route === 'handel';
  const other = trade ? 'kai' : 'waschhof';
  const stations = [other, 'backstube'];
  const heading = make('h3', 'Zwischen Früh- und Mittagsglocke', 'u-question');
  const intro = make(
    'p',
    'Die Frühglocke ist dein Start (0). Bis Mittag hast du acht Wegzeiten. Die Zahlen zeigen, wann eine Übergabe beginnen kann. Sie dauert eine Wegzeit. Kommst du früher, musst du warten.',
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
    const label = make('dt', stop.label);
    const hoursText = make('span', 'Offen ' + stop.opens + '–' + stop.shuts);
    label.append(hoursText);
    item.append(label, make('dd', purpose));
    hours.append(item);
  }
  const paths = make(
    'p',
    'Von der Webstube aus sind es jeweils ' +
      roadBetween('webstube', other).time +
      ' Wegzeiten. Zwischen ' +
      stops[other].label +
      ' und Backstube liegen ' +
      roadBetween(other, 'backstube').time +
      ' Wegzeiten.',
    'u-paths',
  );
  const saved = s.draft?.plan;
  let plan = Array.isArray(saved) ? [...new Set(saved.filter((id) => stations.includes(id)))] : [];
  const prompt = focusHeading('Wohin gehst du zuerst?');
  const timeline = make('ol', '', 'u-timeline');
  const status = statusLine();
  const reset = action(
    'Reihenfolge ändern',
    () => {
      plan = [];
      saveDraft({ plan: [] });
      paint();
      buttons.get(other).focus();
    },
    { 'data-reset-plan': '' },
  );
  const finish = commit('Diesen Weg gehen', () => {
    if (plan.length !== 2) return;
    done({ late: schedule(plan).some((step) => step.missed), plan: [...plan] });
  });
  const foot = make('div', '', 'u-options');
  foot.append(finish, reset);
  const buttons = new Map(
    stations.map((id) => [
      id,
      action(
        stops[id].label,
        () => {
          if (plan.includes(id)) return;
          plan.push(id);
          saveDraft({ plan: [...plan] });
          paint();
          foot.scrollIntoView({ block: 'nearest' });
          if (plan.length === 2) finish.focus();
          else buttons.get(stations.find((otherId) => !plan.includes(otherId))).focus();
        },
        { 'data-stop': id },
      ),
    ]),
  );
  const route = errandMap(buttons);

  function paint() {
    prompt.textContent = ['Wohin gehst du zuerst?', 'Wohin gehst du danach?', 'Dein Botengang'][
      plan.length
    ];
    const full = plan.length === 2;
    route.update(plan);
    reset.hidden = !plan.length;
    finish.hidden = !full;
    timeline.replaceChildren();
    const steps = schedule(plan);
    for (const step of steps) {
      const row = make('li');
      let result = 'Übergabe bis ' + (step.service + 1) + '.';
      if (step.missed) result = 'Schon geschlossen.';
      else if (step.arrival < step.service) result = 'Warten bis ' + step.service + '. ' + result;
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
  root.append(heading, intro, hours, paths, prompt, route.map, timeline, status, foot);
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

const atTheDoor =
  '„Wenn ich bei Peter sitze, höre ich das Klopfen vorn kaum. Am Hoffenster kann ich sehen, wer kommt.“';

export function witnessAccounts(corrected) {
  const accounts = Object.values(reports).flatMap((report) => [
    [report.speaker, report.hearsay],
    [report.witness, report.observation],
  ]);
  if (corrected) accounts.push(['Berta an der Hoftür', atTheDoor]);
  return accounts;
}

function witness(root, s, done, saveDraft) {
  const draft = s.draft ?? {};
  const known = Array.isArray(draft.verified) ? draft.verified : [];
  const verified = new Set(Object.keys(reports).filter((id) => known.includes(id)));
  const cards = make('div', '', 'u-reports');
  const next = make('div', '', 'u-inquiry');
  const announce = statusLine();
  let corrected;
  const finish = commit('Die Nachricht mitnehmen', () => {
    if (corrected !== undefined) done({ corrected, clarificationDelay: corrected ? 1 : 0 });
  });
  finish.hidden = true;
  root.append(cards, next, announce, finish);

  function remember(stage) {
    saveDraft({ verified: [...verified], ...stage });
  }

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
        card.append(
          action(
            report.speaker + ' befragen',
            () => {
              inspect(id);
              remember({ trace: id });
            },
            { 'data-trace': id },
          ),
        );
      cards.append(card);
    }
    if (verified.size === 1) {
      const [first] = verified;
      announce.textContent =
        'Diese Spur führt zu ' + reports[first].witness + '. Verfolge die andere Nachricht.';
    }
  }

  function focusInquiry(heading) {
    announce.textContent = '';
    if (!next.isConnected) return;
    next.scrollIntoView({ block: 'nearest' });
    heading.focus();
  }

  function replaceInquiry(title, quote, instruction, controls) {
    const heading = focusHeading(title);
    next.replaceChildren(
      heading,
      make('blockquote', quote, 'u-testimony'),
      make('p', instruction, 'u-instruction'),
      controls,
    );
    focusInquiry(heading);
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
            if (person === report.person) {
              inspectObservation(id);
              remember({ trace: id, observation: true });
              return;
            }
            announce.textContent =
              person === id
                ? report.speaker +
                  ' war bei der Übergabe oder an der Haustür nicht dabei. Frag nach der Person, auf die sich diese Nachricht stützt.'
                : name +
                  ' kann von einer anderen Tür erzählen. Von wem hat ' +
                  report.speaker +
                  ' diese Nachricht?';
            announce.scrollIntoView({ block: 'nearest' });
            remember({ trace: id, feedback: announce.textContent });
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
              announce.scrollIntoView({ block: 'nearest' });
              remember({ trace: id, observation: true, feedback: announce.textContent });
              return;
            }
            verified.add(id);
            next.replaceChildren();
            showReports();
            if (verified.size === 2) clarify();
            else cards.querySelector('button').focus();
            remember({});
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

  function clarify(previousChoice) {
    const heading = focusHeading('Zwei Türen, zwei Beobachtungen');
    const decision = make('div', '', 'u-options');
    const talk = action('An der Hoftür nachfragen', () => decide(true), {
      'data-clarify': 'yes',
      'aria-pressed': 'false',
    });
    const leave = action('Beide Beobachtungen weitergeben', () => decide(false), {
      'data-clarify': 'no',
      'aria-pressed': 'false',
    });
    decision.append(talk, leave);
    next.replaceChildren(
      heading,
      make('p', 'Der Gang zu Berta und zurück kostet eine weitere Wegzeit.', 'u-instruction'),
      decision,
    );
    focusInquiry(heading);
    if (typeof previousChoice === 'boolean') choose(previousChoice);
    function decide(visit) {
      choose(visit);
      remember({ corrected: visit });
    }
    function choose(visit) {
      corrected = visit;
      talk.disabled = true;
      leave.disabled = true;
      talk.setAttribute('aria-pressed', String(visit));
      leave.setAttribute('aria-pressed', String(!visit));
      announce.textContent = visit
        ? 'Berta öffnet die Hoftür. ' +
          atTheDoor +
          ' Als du zurückgehst, liegt die Gasse schon im Schatten.'
        : 'Du nimmst Lenes und Mirjams Worte mit. Warum Berta nur die Hoftür geöffnet hat, bleibt für dich offen.';
      finish.hidden = false;
      if (finish.isConnected) {
        finish.scrollIntoView({ block: 'nearest' });
        finish.focus();
      }
    }
  }
  showReports();
  if (verified.size === 2) clarify(draft.corrected);
  else if (Object.keys(reports).includes(draft.trace) && !verified.has(draft.trace)) {
    if (draft.observation) inspectObservation(draft.trace);
    else inspect(draft.trace);
    if (typeof draft.feedback === 'string') announce.textContent = draft.feedback;
  }
}

export function exercise(kind, state, done, saveDraft = () => {}) {
  const root = make('section', '', 'u-task u-' + kind);
  const builder = { loom: worktable, errand, witness }[kind];
  if (!builder) throw new Error('Unbekannte Aufgabe: ' + kind);
  builder(root, state, done, saveDraft);
  return root;
}
