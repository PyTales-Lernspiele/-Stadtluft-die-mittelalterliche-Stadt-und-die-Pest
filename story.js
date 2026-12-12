const kaufwort = 'Ich bringe Konrad alle zwölf Ellen.';
const hauswort = 'Ich bringe dir vier Ellen für Peter.';
const abend = {
  fenster: 'Ich bleibe mit Grete am Fenster.',
  garn: 'Ich wickle das Garn für dich ab.',
  schale: 'Ich richte Peter die Schale her.',
  waesche: 'Ich hänge die Wäsche für dich auf.',
};

function wahl(text, next, set) {
  return set ? { text, next, set } : { text, next };
}

function abendwort(hilfe, next) {
  return wahl('„' + abend[hilfe] + '“', next, { hilfe });
}

function rueckblick(s) {
  switch (s.hilfe) {
    case 'fenster':
      return (
        '„‚' +
        abend.fenster +
        '‘ So hast du gesagt“, ruft Grete vom Bäckerladen herüber. Gestern habt ihr gezählt, wie viele Menschen mit einem Korb vorbeikamen. Bis sieben ging es gut. Heute zeigt sie dir, wie man an beiden Händen weiterzählt.'
      );
    case 'garn':
      return (
        'Käthe wartet vor dem Backofen auf dich. „‚' +
        abend.garn +
        '‘ Weißt du, was Grete gemacht hat, als du mir die Spindel abgenommen hast? Sie ist auf meinem Schoß eingeschlafen. Bis zur Abendglocke.“'
      );
    case 'schale':
      return (
        '„‚' +
        abend.schale +
        '‘ Das hab ich gestern noch gehört“, sagt Berta. „Dann bin ich auf der Bank eingenickt.“ Peter schiebt dir seine Schale hin. „Heute auch wieder so dünn, ja?“'
      );
    case 'waesche':
      return (
        '„‚' +
        abend.waesche +
        '‘ Das war das Letzte, was ich vor dem Einschlafen gehört hab“, sagt Berta. Vom Bett aus sieht Peter die lange Bahn draußen im Wind. „An der einen Ecke hast du zwei Knoten gemacht. Der erste hat nicht gehalten.“'
      );
    default:
      return null;
  }
}

function blatt(day, when, place, title, art, paragraphs, action) {
  return { day, when, place, title, art, paragraphs, ...action };
}

function begegnet(s) {
  if (s.route === 'handel' && s.promise === 'haus') {
    return `Berta legt dir die Hand auf den Ärmel. „${s.name}, du hast gesagt: ‚${s.quote}‘ Ich hab das nasse Tuch schon abgezogen. Dann musste ich es ihm wieder unterlegen.“ Sie wartet. „Ich hätte dir gleich sagen müssen, dass ich mit dem ganzen Ballen zum Kai gehe“, sagst du.`;
  }
  if (s.route === 'haus' && s.promise === 'handel') {
    return `Else sieht auf deine Finger. „Weißt du noch, ${s.name}? ‚${s.quote}‘ Genau so hast du es gesagt. Ich bin mit diesem Satz im Kopf zum Bäcker gegangen.“ Du erinnerst dich, wie leicht dir das Versprechen über die Lippen kam. „Ja“, sagst du. „Ich hab dir zwölf versprochen und ihm acht gegeben.“`;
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
    ? '„Geh morgen bis ans Hoffenster, Lene. Berta hat mir eben erzählt, dass sie dich von Peters Bett aus sehen kann.“ In der Webstube tastest du nach dem gerissenen Faden. Im Dämmerlicht sehen alle gleich aus. Gertrud schiebt die Bank zurück. „Dann brauch ich dich morgen beim ersten Licht.“'
    : 'Du erzählst Lene, wie Mirjam ihren Korb abgegeben hat. „Zeigst du mir morgen den Weg?“, fragt Lene sie. Mirjam nickt. Am Fenster reicht das Licht noch, um beide Enden des gerissenen Fadens zu finden. Gertrud hält sie dir hin. Du knüpfst.';
}

function lenesKorb(s) {
  return s.corrected
    ? 'Beim ersten Licht sitzt du schon mit Gertrud am Webstuhl. Kaum ist der Faden angeknüpft, winkt Lene mit dem leeren Korb. „Berta hat mich gleich gesehen! Die Suppe steht bei Peter.“ Ihr Daumen streicht über die glatte Stelle, die Mirjam gestern geflickt hat.'
    : 'Der Webstuhl klappert schon, als Mirjam Lene abholt. Vom Fenster aus siehst du die beiden mit dem Korb hinter Bertas Haus verschwinden. Lene kommt allein zurück. „Die Suppe ist drüben“, ruft sie. „Und morgen finde ich den Weg selber.“';
}

function zeugen(s, handel) {
  const einstieg = handel
    ? 'Du hast den leeren Brotkorb unter dem Arm, als dich der Fährknecht Lorenz vor Bertas Tür anhält. „Den kannst du gleich wieder mitnehmen. Berta nimmt heute keinen Korb an.“ Von drüben ruft Gertrud, gerade heute nehme Berta Körbe an.'
    : 'Als du von Peters Bett aufstehst, fehlt der Korb für seine Schale. Draußen schickt der Fährknecht Lorenz einen Jungen damit weg. Berta nehme heute keinen Korb an. Gertrud hält den Jungen auf. Gerade heute nehme Berta Körbe an.';
  return blatt(
    3,
    'Später Nachmittag',
    'Webergasse',
    'Zwei Türen, ein Haus',
    'evening',
    [
      einstieg,
      'Auf der Schwelle flicht Mirjam eine frische Weidenrute um den gesplitterten Henkel von Lenes Korb. Einen Korb mit zwei Henkeln hat sie nie verkauft. Den hat sie für ihre Schwester in Straßburg geflochten. Dort trieben Christen am Valentinstag die jüdischen Einwohner zusammen und ermordeten viele von ihnen. Seither fehlt Mirjam jedes Wort von ihrer Schwester. Wenn ein Schiff anlegt, fragt sie die Reisenden selbst.',
      '„Morgen bringe ich Peter Suppe“, sagt Lene. „Wo soll ich denn jetzt klopfen?“ Mirjam sieht zu dir auf. „Wer hat eigentlich an welcher Tür gestanden?“',
      `Gertrud ruft dir nach. „${s.name}, denk an den gerissenen Kettfaden. Zum Anknüpfen brauchen wir noch Licht.“`,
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
          'Du lockerst die rote Schnur. Gertrud lässt Konrad von nebenan holen. „Zwölf habe ich gekauft. Dafür gibt’s morgen früh das Geld am Kai. Wenn ihr hier vier braucht, nehme ich auch acht.“ Er wiegt seinen Beutel in der Hand. „Die acht kann ich euch gleich bezahlen.“ Dann legt er den Ellenstab quer über die vierte Elle.',
          'Gertrud schiebt drei Spulen über den Tisch. „Eine für Käthe. Auf die wartet sie schon seit letzter Woche. Die beiden hier für Else.“ Sie nimmt eine von Elses Spulen weg. „So viel bleibe ich dir schuldig, wenn er nur acht Ellen nimmt.“ Die Schere liegt jetzt auf deiner Seite des Tischs.',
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
            ? 'Auf der Treppe kommt dir Berta wieder entgegen. Sie hält dir beide Arme hin. „Ich muss mit dem ganzen Ballen an den Kai“, sagst du. Else geht hinter dir her. Bis zum Schiff hörst du nur eure Schritte.'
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
        'bakery',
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
    case 'handelheim':
      return blatt(
        2,
        'Mittagsglocke',
        'Webergasse',
        'Grete lässt nicht los',
        'noon',
        [
          s.late
            ? 'An der Backstube hast du gewartet, bis die ersten Laibe aus dem Ofen kamen. Am Kai hing dann nur noch ein loses Seil im Wasser. Konrads Knecht hat dir über die Planken nachgerufen, morgen bringe er die Pfennige selbst. Jetzt steht Käthe vor der Webstube. Du musst es ihr sagen.'
            : 'Als du am Kai die Hand ausgestreckt hast, löste einer schon das Seil vom Pfosten. Du hast die Pfennige, und vom Bäcker weißt du, wie viele davon für Elses Brot draufgehen. Vor der Webstube sieht Käthe den Beutel unter deinem Arm.',
          s.late
            ? '„Also noch eine Nacht.“ Käthe hebt ihre Tochter vom Mäuerchen. „Grete, lass ' +
              s.name +
              ' durch.“ Die Kleine bleibt vor dir stehen. Sie kennt deinen Namen. Sie hat ihn den ganzen Vormittag rufen hören.'
            : '„Da bist du ja, ' +
              s.name +
              '!“ Käthes kleine Tochter springt vom Mäuerchen. „Grete, lass sie erst zu Else durch“, sagt Käthe. „Die zählt uns das Geld ab.“',
          'Käthe muss bis zum Abend eine Spindel leer wickeln. Grete hat sich in ihrem Rock festgedreht. Wenn Käthe sich auch nur ein bisschen bückt, lacht die Kleine und lässt sich mit dem ganzen Gewicht nach hinten fallen.',
        ],
        { choices: [abendwort('fenster', 'handel3'), abendwort('garn', 'handel3')] },
      );
    case 'handel3':
      return blatt(
        3,
        'Am Morgen',
        'Bei der Backstube',
        'Was von den Münzen bleibt',
        'bakery',
        [
          rueckblick(s),
          s.late
            ? 'Else hat gestern noch einmal Brot anschreiben lassen. Auf dem Holz ist ein Schnitt mehr. Jetzt endlich kommt Konrads Knecht mit dem Geld. Gertrud nimmt den Kaufpreis entgegen und zählt den Lohn ab.'
            : 'Seit gestern Mittag hat Else das Geld. Heute am Ofen hat sie ihren Laib bis auf den dunklen Knust aufgegessen.',
          lohnnachricht(s),
          'An der Ofentür hing gestern noch Bertas altes Tragtuch. Der Bäcker hat es abgenommen. „Mirjam hat es für sie ausgekocht“, sagt er. „So lang hat ihr Bruder auf Bertas Schürze gelegen.“ Du warst die ganze Zeit bloß zwei Gassen weiter.',
        ].filter(Boolean),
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
            ? 'Else war gleich nach deinem Versprechen zum Bäcker gelaufen. Als sie zurückkam, hattest du schon geschnitten. Sie hat den leeren Beutel wieder vom Gürtel gelöst und ist neben Gertrud sitzen geblieben.'
            : 'Berta hört den ersten Schnitt und zieht im Sitzen ihre Schuhe an. „Jetzt kann ich die Hände brauchen“, sagt sie und nimmt dir den Stoff ab.',
          'Berta hält die Tür mit der Schulter auf. Die vier Ellen hat sie vor dir hergetragen. Die anderen acht hat Konrad gleich am Werktisch bezahlt. Berta schneidet die Bahn in der Mitte durch. Peter nimmt eine Ecke zwischen die Zähne, damit du das Ende unter seiner Hüfte hindurchziehen kannst.',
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
        'room',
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
    case 'hausheim':
      return blatt(
        2,
        'Mittagsglocke',
        'Bertas Haus',
        'Auf der untersten Stufe',
        'house',
        [
          s.late
            ? 'Im Waschhof hast du auf die Wäscherin gewartet. Dann bist du mit dem Tragtuch zur Backstube gelaufen. Der Bäcker hat den Korb über dem Tisch umgedreht. Ein paar Krümel sind auf das Mehl gefallen.'
            : 'Den Laib hast du in der Backstube noch warm in die Arme genommen. Im Waschhof war die Wäscherin schon beim Aufbruch. Sie hat dir Bertas Tragtuch vom letzten Pflock geholt. Jetzt duftet es nach Brot.',
          s.late
            ? 'Berta hört dir zu, ohne aufzustehen. „Oben im Topf ist noch Zwieback. Den kann man klein klopfen.“ Sie rückt auf der untersten Treppenstufe ein Stück zur Seite, damit du dich zu ihr setzen kannst.'
            : 'Berta bricht den Laib auf. „Die Hälfte heben wir für morgen auf.“ Sie rückt auf der untersten Treppenstufe ein Stück zur Seite. Ihr teilt euch die erste Kruste.',
          'Über dem Rand des Zubers hängt das nasse Leinen. Von der Ecke tropft es in den Hof. Oben klopft Peter mit dem Löffel. „Ich komme ja“, ruft Berta. Sie hat es so leise gesagt, dass selbst du es kaum gehört hast.',
        ],
        { choices: [abendwort('schale', 'haus3'), abendwort('waesche', 'haus3')] },
      );
    case 'haus3':
      return blatt(
        3,
        'Am Morgen',
        'Peters Kammer',
        'Ein Löffel voll',
        'room',
        [
          rueckblick(s),
          s.late
            ? 'Gestern musste der hart gewordene Zwieback lange im Wasser liegen. Erst heute riecht es in Peters Schale nach frischem Brot.'
            : 'Berta schneidet dünne Scheiben von dem halben Laib, der von gestern übrig ist. Die erste zerfällt in der warmen Brühe.',
          wache(s),
          'Auf der Treppe begegnest du Käthe. Vom Geld für die acht Ellen hat Gertrud ihr den ganzen alten Lohn bezahlt. „Else hat mich mit zum Bäcker genommen“, sagt Käthe. „Und dann hat sie mich allein eintreten lassen. Ihr Geld reicht diese Woche wieder nicht.“',
        ].filter(Boolean),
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
          lenesKorb(s),
          'Käthe streckt die rote Ballenschnur auf der Bank aus. Das kurze Ende sticht noch, als du es mit dem Daumen festhältst. Längs der Schnur legt sie für jede Woche einen Kirschkern aufs Holz. „Und die Woche, in der ich Elses Garn fertig gesponnen hab?“ Gertrud hält die Hand auf. Käthe legt den letzten Kern selbst hinein.',
          'Berta bringt Peters Hemd zum Flicken. In der ersten Nacht hat er auf ihrer Schürze gelegen, bis Mirjam mit dem gewaschenen Tragtuch kam. Heute kann er sich aufsetzen, erzählt sie. Diesmal klopft sie beim Eintreten den Dreck von den Schuhsohlen.',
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
        'room',
        [
          lenesKorb(s),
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
          lenesKorb(s),
          'Berta kommt herüber und setzt sich auf die Webbank, genau dahin, wo vor drei Tagen der Ballen lag. Endlich hat sie beide Hände frei, um ihre Schuhe fest zu binden. Am Haken hängt Peters trockenes Leinen. Am Rand steht ein Faden ab. Du siehst Peter wieder vor dir, wie er beim ersten Wechsel eine Ecke zwischen den Zähnen hielt.',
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
          lenesKorb(s),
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
