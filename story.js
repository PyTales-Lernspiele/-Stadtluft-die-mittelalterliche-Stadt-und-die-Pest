const kaufwort = 'Ich bringe Konrad alle zwölf Ellen.';
const hauswort = 'Ich bringe dir vier Ellen für Peter.';

function wahl(text, next, set) {
  return set ? { text, next, set } : { text, next };
}

function blatt(day, when, place, title, art, paragraphs, action) {
  return { day, when, place, title, art, paragraphs, ...action };
}

function begegnet(s) {
  if (s.route === 'handel' && s.promise === 'haus') {
    return `Berta legt dir die Hand auf den Ärmel. „${s.name}, du hast gesagt: ‚${s.quote}‘ Ich hab das nasse Tuch schon abgezogen. Dann musste ich es ihm wieder unterlegen.“ Sie wartet. „Ich hätte dir gleich sagen müssen, dass ich mit dem ganzen Ballen zum Kai gehe“, sagst du.`;
  }
  if (s.route === 'haus' && s.promise === 'handel') {
    return `Else sieht auf deine Finger. „Weißt du noch, ${s.name}? ‚${s.quote}‘ Genau so hast du es gesagt. Ich bin mit diesem Satz im Kopf zum Bäcker gegangen.“ Du erinnerst dich, wie leicht dir das Versprechen über die Lippen kam. „Ja“, sagst du. „Du hast zwölf gehört. Bekommen hat er acht.“`;
  }
  if (s.route === 'handel') {
    return `„${s.name}, ich hab noch deine Stimme im Ohr“, sagt Else. „‚${s.quote}‘ Ich hab den Ballen selber auf Konrads Brett gesehen. Da konnte ich Käthe endlich sagen, wie viel für sie kommt.“`;
  }
  return `„‚${s.quote}‘“, sagt Berta. „Bei der vierten Elle hab ich an dich gedacht, ${s.name}. Die hat gerade gereicht, dass ich den Saum unter Peters Schulter schieben konnte.“`;
}

function lohnnachricht(s) {
  return s.room === 'kerbe'
    ? 'Du legst Elses Kerbholz auf den Ladentisch. Der Bäcker schneidet die bezahlten Kerben an beiden Hölzern glatt. Else fährt über die helle Stelle, wo sie gestern mit dem Fingernagel noch hängen blieb.'
    : 'Else öffnet ihren kleinen Beutel selbst. Du hörst die Münzen aneinanderschlagen. Sie zählt sie, bindet den dunklen Faden wieder zu und nimmt den Beutel mit dem hellen Faden für Käthe mit.';
}

function wache(s) {
  return s.room === 'stuhl'
    ? 'Peter hat sich gemerkt, auf welcher Diele dein Stuhl gescharrt hat. Er zeigt auf die Stelle. „Da kannst du sitzen. Von da sehe ich dich auch, wenn ich den Kopf nicht hebe.“'
    : 'Berta zieht das trockene Tuch an der doppelt umgelegten Ecke heraus. „So haben wir es zusammen gefaltet“, sagt sie. „Das hab ich heute Nacht sogar ohne Licht gefunden.“';
}

function hofgang(s) {
  return s.corrected
    ? 'Der Gang um das Haus hat euch das letzte Tageslicht gekostet. Du hast Bertas Arm an der Hoftür selbst gesehen. Als du bei Gertrud eintrittst, muss sie die Lampe noch einmal anzünden.'
    : 'Vom Hof hast du Mirjams Aussage, von der Vorderseite Lenes. Wo die Körbe an diesem Nachmittag angenommen wurden, hast du selbst nicht gesehen. Als Gertrud fragt, nennst du ihr die beiden Frauen, von denen du es weißt.';
}

function zeugen(s, handel) {
  const einstieg = handel
    ? 'Du kommst wegen eines leeren Brotkorbs in die Gasse. Der Fährknecht Lorenz will ihn gar nicht erst über die Schwelle tragen. Berta nehme heute keinen Korb an, sagt er. Gertrud zieht ihn am Henkel zu sich. Gerade heute nehme Berta Körbe an.'
    : 'Als du von Peters Bett aufstehst, fehlt der Korb für seine Schale. Draußen schickt der Fährknecht Lorenz einen Jungen damit weg. Berta nehme heute keinen Korb an. Gertrud hält den Jungen auf. Gerade heute nehme Berta Körbe an.';
  return blatt(
    3,
    'Später Nachmittag',
    'Webergasse',
    'Zwei Türen, ein Haus',
    'evening',
    [
      einstieg,
      'Mirjam hat mit Gertrud gesprochen. Du kennst ihre Hände an den hellen Weidenruten ihrer Körbe. Einen Korb mit zwei Henkeln hat sie nie verkauft. Den hat sie für ihre Schwester in Straßburg geflochten. Dort trieben Christen am Valentinstag die jüdischen Einwohner zusammen und ermordeten viele von ihnen. Seither fehlt Mirjam jedes Wort von ihrer Schwester. Wenn ein Schiff anlegt, fragt sie die Reisenden selbst.',
      `„${s.name}, wenn du mich nach meinem Korb fragst, kann ich dir antworten“, sagt Mirjam. „Wer hat denn auf der anderen Seite der Gasse gestanden?“`,
    ],
    { task: 'witness' },
  );
}

export function scene(s) {
  switch (s.node) {
    case 'morgen':
      return blatt(
        1,
        'Früher Morgen',
        'Gertruds Webstube',
        'Die zwölfte Elle',
        'morning',
        [
          `Beim Öffnen der Tür streifst du den Ballen. Das kurze Ende der roten Schnur sticht dich in den Daumen. „Lass den Knoten, ${s.name}“, sagt deine Tante Gertrud. „Der ist verkauft.“ Gestern hat sie Konrad die Hand gegeben. Alle zwölf Ellen gehen an den Kai. Aus seinem Geld bekommen die Spinnerinnen ihren Lohn.`,
          'Else sitzt noch auf der Webbank. Aus ihrem Ärmel zieht sie ein Kerbholz, auf dem der Bäcker das Brot für ihre Kinder anschreibt. „Heute will ich ihm das Holz hinlegen und einen Laib mit heimnehmen, der mir gehört.“',
          'Hinter ihr steht Berta, eure Nachbarin, in Strümpfen. „Peter liegt ganz nass. Gib mir vier Ellen. Zwei Stücke, eins unter meinem Bruder, eins auf der Leine.“ Keiner weiß, ob Peter die Pest hat, die den Oberrhein erreicht hat. Gertrud hält den Ballen mit beiden Armen. Berta hat die Schuhe vor Eile in der Hand behalten.',
        ],
        {
          choices: [
            wahl('Zu Else: „' + kaufwort + '“', 'schnitt', { promise: 'handel', quote: kaufwort }),
            wahl('Zu Berta: „' + hauswort + '“', 'schnitt', { promise: 'haus', quote: hauswort }),
          ],
        },
      );
    case 'schnitt':
      return blatt(
        1,
        'Am Morgen',
        'Gertruds Werktisch',
        'Wo die Schere ansetzt',
        'loom',
        [
          'Du lockerst die rote Schnur. Gertrud lässt Konrad von nebenan holen. Er fährt mit dem Ellenstab über die Bahn. „Zwölf habe ich gekauft. Wenn vier hier gebraucht werden, nehme ich auch acht. Bezahlen kann ich euch dann nur acht.“ Er legt den Stab quer über die vierte Elle und tritt einen Schritt zurück.',
          'Gertrud rechnet auf dem Tisch mit drei Spulen. Bei acht Ellen kann sie Käthes älteren Lohn ganz auszahlen, Elses jüngeren nur zum Teil. Den Rest schuldet sie Else weiter. Die Schere liegt jetzt auf deiner Seite des Tischs.',
        ],
        { task: 'loom' },
      );
    case 'handel1':
      return blatt(
        1,
        'Gegen Mittag',
        'Am Kai',
        'Das Gewicht in deinen Armen',
        'quay',
        [
          s.promise === 'haus'
            ? 'Als du mit dem ganzen Ballen aus der Tür gehst, hält Berta dir noch einen Augenblick die Arme hin. Du musst ihr im Vorbeigehen sagen, dass du ihr nichts mitbringst.'
            : 'Else wartet, bis du mit dem Ballen aus der Tür bist. Dann kommt sie mit dir. Sie will sehen, an wen die Wochen gehen, die sie am Rocken saß.',
          'Der volle Ballen passt kaum zwischen Pfosten und Schiffswand hindurch. Konrad nimmt ihn dir ab. Wo die rote Schnur in deinem Arm lag, bleibt ein weißer Strich. Vor Else misst er die zwölf Ellen nach und wickelt sie auf ein Brett für die Fahrt. Morgen früh, ehe er ablegt, zahlt er Gertrud aus.',
          `Else holt zwei angenähte Säckchen aus ihrem Rock. „Eins für Käthe, eins für mich. Wenn du das Geld holst, ${s.name}, möchte ich neben dir stehen.“ Sie dreht ihr Kerbholz zwischen den Fingern. „Oder du fragst heute schon den Bäcker, was von meinem Lohn für das angeschriebene Brot weggeht.“`,
        ],
        {
          choices: [
            wahl('Mit Else die beiden Löhne einzeln ausrechnen', 'handelbeutel', {
              room: 'beutel',
            }),
            wahl('Mit Elses Kerbholz zur Backstube gehen', 'handelkerbe', { room: 'kerbe' }),
          ],
        },
      );
    case 'handelbeutel':
      return blatt(
        1,
        'Am Nachmittag',
        'Gertruds Webstube',
        'Zwei Beutel',
        'workshop',
        [
          'Else legt für jede Spinnwoche einen Kirschkern auf die Bank. Als du Käthes Reihe zählst, fehlt ein Kern. „Die Woche, wo ich mir den Finger geklemmt hab“, sagt Else. „Da hat sie meinen Rocken zu Ende gesponnen.“ Du schiebst einen Kern aus Elses Reihe zu Käthe.',
          'Gertrud prüft die Rechnung. Konrad darf euch morgen die Pfennige für beide Frauen vom Kaufpreis abzählen. Beim Bäcker sollst du anschließend wegen Elses Schulden vorsprechen. Else bindet Käthes Beutel an den helleren Faden. „Wenn ich ihn ihr bringe“, sagt sie, „soll sie ihn selber aufmachen.“',
        ],
        { choices: [wahl('Am nächsten Morgen die beiden Gänge planen', 'handel2')] },
      );
    case 'handelkerbe':
      return blatt(
        1,
        'Am Nachmittag',
        'Backstube',
        'Die andere Hälfte',
        'noon',
        [
          'Der Bäcker legt Elses Holz an seinen Gegenstock. Die Kerben passen ineinander. Die tiefe am Ende zählt er als zwei Laibe. Du siehst ihn noch einmal beide Hölzer zusammendrücken. Unter dem Mehl kommen zwei schmale Schnitte zum Vorschein.',
          '„Dann sag ihr das so“, meint er. Zu Hause ziehst du Else den Abstand der beiden Striche auf der Handfläche nach. Sie war mit einem einzigen Laib weniger in die Rechnung gegangen. Sie gibt dir das Holz für morgen wieder mit. Mit ihrem Geld darfst du genau diese Striche bezahlen.',
        ],
        { choices: [wahl('Am nächsten Morgen die beiden Gänge planen', 'handel2')] },
      );
    case 'handel2':
      return blatt(
        2,
        'Frühglocke',
        'Gertruds Webstube',
        'Ehe das Seil loskommt',
        'morning',
        [
          s.room === 'kerbe'
            ? 'Else steckt dir ihr Kerbholz zu. Am Kai wartet Konrad vor der Abfahrt mit dem Kaufpreis. In der Backstube will der Bäcker von dir hören, wann er Elses Geld bekommt.'
            : 'Else steht mit den beiden Beuteln auf der Schwelle. Konrad will vor der Abfahrt zahlen. Beim Bäcker sollst du nach Elses offenen Laiben fragen. Beide Türen gehen nur für eine Weile auf.',
          'Gertrud breitet ein Stück Packleinen aus. Mit dem Finger ziehst du die Wege darauf nach. Vom Kai bis zum Ofen führt der kürzere Weg unten an der Gasse entlang.',
        ],
        { task: 'errand' },
      );
    case 'handel3':
      return blatt(
        3,
        'Am Morgen',
        'Bei der Backstube',
        'Was von den Münzen bleibt',
        'noon',
        [
          s.late
            ? 'Gestern am Kai war das Brett mit dem Leinen schon an Bord und das Schiff fort. Else musste noch eine Nacht anschreiben lassen. Erst heute bringt Konrads Knecht die ausstehenden Pfennige. Auf dem Kerbholz steht jetzt ein Schnitt mehr.'
            : 'Am Kai hattest du die Hand gerade ausgestreckt, als drüben das Seil vom Pfosten glitt. Noch am selben Morgen war das Geld bei Else. Heute am Ofen hat sie ihren Laib bis auf den dunklen Knust aufgegessen.',
          lohnnachricht(s),
          'An der Ofentür hing gestern noch Bertas altes Tragtuch. Der Bäcker hat es abgenommen. „Mirjam hat es für sie ausgekocht“, sagt er. „So lang hat ihr Bruder auf Bertas Schürze gelegen.“ Du warst die ganze Zeit bloß zwei Gassen weiter.',
        ],
        { choices: [wahl('Den Brotkorb in Bertas Gasse zurücktragen', 'handelzeug')] },
      );
    case 'haus1':
      return blatt(
        1,
        'Gegen Mittag',
        'Bertas Haus',
        'Wie man ein Bett frisch bezieht',
        'noon',
        [
          s.promise === 'handel'
            ? 'Else hat dir in der Werkstatt beim Schneiden zugesehen. Den Beutel, den sie sich für ihren Lohn an den Gürtel gebunden hatte, hat sie wieder abgenommen.'
            : 'Berta hört den ersten Schnitt und zieht im Sitzen ihre Schuhe an. „Jetzt kann ich die Hände brauchen“, sagt sie und nimmt dir den Stoff ab.',
          'Berta hält die Tür mit der Schulter auf. Eure vier Ellen hat sie vor dir hergetragen. Die anderen acht hat Konrad am Werktisch wieder zusammengerollt. Berta schneidet die Bahn in der Mitte durch. Peter nimmt eine Ecke zwischen die Zähne, damit du das Ende unter seiner Hüfte hindurchziehen kannst.',
          `Als ihr fertig seid, hängt Bertas Haar bis in die Wasserschüssel. „Du kannst hier eine Weile die Augen zumachen“, sagst du. Sie schüttelt den Kopf. Auf dem Boden liegt noch das nasse Zeug. Peter spuckt einen Faden aus. „${s.name} kann bei mir sitzen. Aber gebt mir etwas, womit ich auf Holz klopfen kann.“`,
        ],
        {
          choices: [
            wahl('Peters Stuhl ans Bett ziehen, damit Berta schlafen kann', 'hausstuhl', {
              room: 'stuhl',
            }),
            wahl('Mit Berta am Waschzuber den nächsten Wechsel vorbereiten', 'haussaum', {
              room: 'saum',
            }),
          ],
          caption:
            'Mittags in der Webergasse. Mit vier Ellen Leinen ist Berta über die Straße nach Hause gegangen.',
        },
      );
    case 'hausstuhl':
      return blatt(
        1,
        'Am Nachmittag',
        'Peters Kammer',
        'Zwei Schläge',
        'house',
        [
          'Du gibst Peter den hölzernen Löffel vom Bord. Ein Schlag soll bedeuten, dass er trinken will. Zwei, dass du ihm beim Drehen helfen sollst. Während Berta schläft, schlägt er zweimal. Du greifst nach dem Tuch. „Andersherum“, flüstert er. „Ich möchte das Fenster sehen.“',
          'Als du gehst, kniet Else in der Werkstatt bei Gertrud. Du hörst, wie sie den Lohnrest in einen bestimmten Satz fassen lässt. „Von deinem nächsten Verkauf, Gertrud. Bevor du neues Garn nimmst.“ Gertrud gibt ihr die Hand darauf.',
        ],
        { choices: [wahl('Am nächsten Morgen zu Berta zurückkommen', 'haus2')] },
      );
    case 'haussaum':
      return blatt(
        1,
        'Am Nachmittag',
        'Hof hinter Bertas Haus',
        'Die doppelte Ecke',
        'house',
        [
          'Am Zuber rollt Berta das saubere Leinen der Länge nach auf. Eine Ecke legt sie doppelt. Du schließt die Augen und findest sie mit zwei Fingern. Wenn es dunkel wird, kann sie das Stück von dort aus unter Peter abrollen. Aus der Kammer kommt ein schwaches „Seid ihr noch da?“ Berta geht sofort.',
          'Daheim stehst du auf der Schwelle, während Gertrud Else den fehlenden Teil ihres Lohns nennt. Else bittet um den allerersten Pfennig vom nächsten Verkauf. Gertrud streicht mit dem Daumen die Leinstaubspur auf dem Tisch glatt und gibt ihr die Hand darauf.',
        ],
        { choices: [wahl('Am nächsten Morgen zu Berta zurückkommen', 'haus2')] },
      );
    case 'haus2':
      return blatt(
        2,
        'Frühglocke',
        'Gertruds Webstube',
        'Für eine Schale Brotsuppe',
        'morning',
        [
          s.room === 'stuhl'
            ? 'Peter hat mit seinem Löffel Berta geweckt. Er würde etwas essen. Sie bittet dich um Brot zum Einweichen. Vom Waschhof brauchst du das trockene Tragtuch zurück, das sie gestern noch zum Waschen gegeben hat.'
            : 'Berta hat die doppelte Ecke in der Nacht gefunden. Jetzt fehlen ihr Brot für Peters Schale und das alte Tragtuch, das im Waschhof zum Trocknen hing.',
          'Wenn die Brote verkauft sind, macht der Bäcker für heute zu. Auch im Waschhof wartet niemand den ganzen Vormittag auf dich. Du legst den Finger auf die Gasse zwischen den beiden Türen.',
        ],
        { task: 'errand' },
      );
    case 'haus3':
      return blatt(
        3,
        'Am Morgen',
        'Peters Kammer',
        'Ein Löffel voll',
        'house',
        [
          s.late
            ? 'Als du gestern den Waschhof hinter dir hattest, war der Brotkorb in der Backstube leer. Zum Abendessen hat Berta den letzten Zwieback klein geklopft und lange eingeweicht. Erst heute riecht es in Peters Schale nach frischem Brot.'
            : 'Das Brot hast du gestern gerade noch warm an dich gedrückt, bevor es weiter zum Waschhof ging. Berta konnte Peter davon eine Schale einweichen und die andere Hälfte bis heute aufsparen.',
          wache(s),
          'Auf der Treppe begegnest du Käthe. Vom Geld für die acht Ellen hat Gertrud ihr den ganzen alten Lohn bezahlt. „Else hat mich mit zum Bäcker genommen“, sagt Käthe. „Und dann hat sie mich allein eintreten lassen. Ihr Geld reicht diese Woche wieder nicht.“',
        ],
        { choices: [wahl('Nach dem Korb für Peters Schale sehen', 'hauszeug')] },
      );
    case 'handelzeug':
    case 'hauszeug':
      return zeugen(s, s.node === 'handelzeug');
    case 'handel4':
      return blatt(
        3,
        'Am Abend',
        'Gertruds Webstube',
        'Wer die Tür aufmacht',
        'evening',
        [
          hofgang(s),
          'Else kommt mit leeren Händen herein. „Käthe hat jetzt ihren ganzen Lohn“, sagt sie. „Morgen früh kann ich eine Weile bei Peter sitzen.“ Sie stellt sich ans offene Fenster und überlegt. „Oder ich komme her, und wir rechnen mit Käthe auf derselben Bank ab, auf der sie arbeitet. Sie hat noch nie gesehen, wie aus ihrer Woche ein Lohn wird.“',
          'Für beides reicht Elses Morgen nicht. Du stellst den Webschemel aufrecht und sagst ihr, wo du sie erwartest.',
        ],
        {
          choices: [
            wahl('Mit Käthe die Wochen auf der Webbank nachzählen', 'ende-beutel'),
            wahl('Mit Else die erste Wache bei Peter übernehmen', 'ende-wache'),
          ],
        },
      );
    case 'haus4':
      return blatt(
        3,
        'Am Abend',
        'Gertruds Webstube',
        'Die Hand auf dem Tisch',
        'evening',
        [
          hofgang(s),
          'Gertrud schiebt dir die Schere aus dem Weg. „Am ersten Abend hat Else mich gefragt, ob sie den Rest gleich nach meinem nächsten Verkauf bekommt. Sie hat mir den Unterschied zwischen morgen und irgendwann noch einmal erklärt.“',
          'Berta bittet um den frühen Morgen für sich. Während sie einmal allein zum Fluss geht, soll jemand bei Peter bleiben. Zur gleichen Stunde will Else mit Gertrud ihre Forderung an einer Kerbe festhalten. Du kannst einer von beiden die Hand reichen.',
        ],
        {
          choices: [
            wahl('Für Berta den Morgen bei Peter freihalten', 'ende-loeffel'),
            wahl('Else beim Abrechnen zur Seite stehen', 'ende-kerbe'),
          ],
        },
      );
    case 'ende-beutel':
      return blatt(
        4,
        'Früher Morgen',
        'Gertruds Webstube',
        'Auf derselben Bank',
        'workshop',
        [
          'Käthe streckt die rote Ballenschnur auf der Bank aus. Das kurze Ende sticht noch, als du es mit dem Daumen festhältst. Längs der Schnur legt sie für jede Woche einen Kirschkern aufs Holz. An der Stelle, wo sie Elses Rocken übernahm, hält Gertrud die Hand auf. Käthe legt den letzten Kern selbst hinein.',
          'Berta bringt Peters Hemd zum Flicken. Er hat die Nacht auf ihrer Schürze gelegen, bis Mirjam mit dem gewaschenen Tragtuch kam. Heute kann er sich aufsetzen, erzählt sie. Diesmal klopft sie beim Eintreten den Dreck von den Schuhsohlen.',
          begegnet(s),
          'Als die Frauen gehen, sitzt Käthe noch immer auf der Bank. Mit der Spitze eines Kirschkerns zeichnet sie ihre Woche in den Leinstaub.',
        ],
        { ending: true },
      );
    case 'ende-wache':
      return blatt(
        4,
        'Früher Morgen',
        'Von der Webstube zu Bertas Haus',
        'Der Platz am Kopfende',
        'house',
        [
          'Vor der Werkstatttür hat Else ein Stück der roten Ballenschnur um den Henkel ihres Krugs gebunden. Du greifst hinein und spürst wieder die störrische Spitze. Käthe hat ihren Lohn, sagt Else, und für heute hat sie auch Elses Rocken genommen. Gemeinsam tragt ihr den Krug hinüber.',
          'Berta trägt ihre Schuhe diesmal an den Füßen. Die ganze Nacht hat sie am Kopfende gesessen. Peters erstes frisches Tuch war ein altes Tragtuch, das Mirjam ihr ausgekocht hat. Nun steht Berta auf, und Else setzt sich auf den warmen Platz.',
          begegnet(s),
          'Peter möchte, dass du ihm den Krug hinhältst. „Nur halten“, sagt er. Er fasst mit beiden Händen um den Hals und trinkt selbst.',
        ],
        { ending: true },
      );
    case 'ende-loeffel':
      return blatt(
        4,
        'Früher Morgen',
        'Zwischen den beiden Haustüren',
        'Bertas Schuhe',
        'morning',
        [
          'Du triffst Berta auf der Webbank, den Rücken gegen den leeren Platz, auf dem vor drei Tagen der Ballen lag. Endlich hat sie beide Hände frei, um ihre Schuhe fest zu binden. Am Haken hängt Peters trockenes Leinen. Am Rand steht ein Faden ab. Du siehst Peter wieder vor dir, wie er beim ersten Wechsel eine Ecke zwischen den Zähnen hielt.',
          'Else kommt mit einer Spindel unter dem Arm vorbei. Käthes Brot ist bezahlt. Else selbst hat ihren Laib wieder anschreiben lassen. „Gertrud hat mir den Rest für die nächste Einnahme zugesagt“, sagt sie. „Bis dahin hat der Bäcker immer noch mein Holz.“',
          begegnet(s),
          'Du gehst über die Gasse. Peter hebt den Löffel, als die Tür aufgeht. Von draußen hörst du Bertas Schuhe, erst auf den drei Stufen, dann leiser auf dem Weg zum Wasser. „Lass sie“, sagt er, obwohl du noch gar nichts gesagt hast.',
        ],
        { ending: true },
      );
    case 'ende-kerbe':
      return blatt(
        4,
        'Früher Morgen',
        'Gertruds Webstube',
        'Zwei Hälften Holz',
        'workshop',
        [
          'Else sitzt wieder auf der Webbank. Die rote Schnur liegt in der Tischfuge. Else zieht sie heraus und rollt sie mit dem Zeigefinger auf. Die steife Spitze hinterlässt einen hellen Halbmond auf ihrer Haut. Für ihren eigenen Lohnrest hat Gertrud einen Haselspan zurechtgeschnitten. Else sieht zu, wie sie die ausstehenden Pfennige einkerbt, ehe sie das Holz spaltet. Eine Hälfte steckt Else ein.',
          'An der offenen Tür klopft Berta mit Peters Löffel auf den Pfosten. Heute Morgen hat Mirjam die erste Stunde am Bett übernommen. „Er hat nach einem zweiten Löffel Brot gefragt“, sagt Berta. „Den ersten hat er selber gehalten.“',
          begegnet(s),
          'Du streichst mit Elses Erlaubnis über die frischen Kerben. Da, wo am ersten Morgen die steife Schnur in deinen Daumen stach, bleibt ein wenig Haselrinde hängen. Else schließt deine Finger und nimmt das Holz wieder an sich.',
        ],
        { ending: true },
      );
    default:
      throw new Error('Unbekannte Szene: ' + s.node);
  }
}
