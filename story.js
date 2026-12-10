const story = {
  "title": "Stadtluft",
  "subtitle": "Ein Leinentuch für den Oberrhein",
  "period": "Oberrhein · 1349",
  "intro": "Als die ersten Häuser am Fluss ihre Türen schließen, hat Gertruds Webstube noch einen einzigen Ballen Leinen. Er soll den Winterlohn sichern. Dann bittet die Nachbarin um Stoff für die Kranken.",
  "role": "Du spielst Agnes, eine junge Weberin in der Werkstatt deiner Tante Gertrud. Eure Stadt ist erfunden. Ihre Gassen, ihr Markt und ihr Rat folgen Vorbildern am Oberrhein.",
  "images": [
    "Agnes trägt Leinen durch die Gasse zum Stadttor.",
    "Tuchballen am Flusskai einer Stadt am Oberrhein.",
    "Zwei Frauen arbeiten am hölzernen Webstuhl.",
    "Eine Nachbarin bringt Brot an eine Haustür.",
    "Stadtbewohner stehen auf den Stufen vor dem Rat.",
    "Licht fällt aus einer geöffneten Werkstatt auf die Gasse."
  ],
  "sources": [
    [
      "Historisches Lexikon der Schweiz",
      "Pest in der Schweiz und am Oberrhein",
      "https://hls-dhs-dss.ch/de/",
      "Suchwort „Pest“. Die erste große Pestwelle erreichte die Region 1348/49."
    ],
    [
      "United States Holocaust Memorial Museum",
      "Antisemitismus und Verfolgung im Mittelalter",
      "https://encyclopedia.ushmm.org/content/de/article/antisemitism-in-history-the-early-years-of-christianity",
      "Religiöse Ausgrenzung und falsche Beschuldigungen gefährdeten jüdische Gemeinden lange vor der Pest."
    ],
    [
      "Institut für Geschichtliche Landeskunde Rheinland-Pfalz",
      "Stadtgeschichte und regionale Quellen",
      "https://www.regionalgeschichte.net/",
      "Marktrechte, Zünfte und politische Mitbestimmung unterschieden sich von Stadt zu Stadt."
    ]
  ],
  "scenes": {
    "start": {
      "chapter": 1,
      "place": "Am Stadttor",
      "title": "Ein Ballen, zwei Versprechen",
      "art": 0,
      "text": "„Vor der Abendglocke will ich wissen, was wir dafür bekommen“, sagt Gertrud. Du trägst eine Probe eures Leinens zum Tor. Dort wartet der Kaufmann Konrad auf Nachricht vom Schiff. Aus der Gasse winkt Berta. Sie pflegt ihren fiebernden Bruder und braucht frisches Tuch. Für beide Zusagen zusammen reicht der Ballen kaum.",
      "note": "Tuche wurden auf Märkten, über Händler und auf Bestellung verkauft. Eine Werkstatt musste Material, Arbeit und Absatz selbst organisieren.",
      "choices": [
        {
          "label": "Erst Konrads Angebot anhören",
          "result": "Du gibst Konrad die Probe. Er lädt dich an den Kai, wo er dir zeigen will, warum er beim Preis zögert.",
          "target": "kai"
        },
        {
          "label": "Zuerst zu Berta gehen",
          "result": "Du lässt Konrad warten. Berta führt dich zu ihrem Haus. Jetzt sollst du selbst sehen, wie viel Stoff gebraucht wird.",
          "target": "haus"
        }
      ],
      "recalls": {}
    },
    "kai": {
      "chapter": 2,
      "place": "Am Flusskai",
      "title": "Ein Preis bis zur Glocke",
      "art": 1,
      "text": "Unter dem Vordach liegen fremde Tuchballen. Weniger Käufer als sonst sind vom Umland gekommen. Konrad bietet dir vier Pfennige Vorschuss, wenn er morgen zuerst wählen darf. Für den Vorschuss bekämt ihr heute Brot. Doch das beste Stück wäre schon versprochen.",
      "note": "Kredit beruhte oft auf persönlichen Beziehungen. Ein Vorschuss half sofort und band die spätere Lieferung.",
      "choices": [
        {
          "label": "Den Vorschuss nehmen",
          "result": "Konrad zählt vier Pfennige ab. In deiner Hand wiegen sie wenig. Für Gertrud bedeuten sie Brot und für Konrad das Recht auf das beste Tuch.",
          "target": "webstube"
        },
        {
          "label": "Nur einen Preis vereinbaren",
          "result": "Konrad behält seine Münzen. Ihr vereinbart einen Preis für das, was du ihm morgen tatsächlich bringen kannst.",
          "target": "webstube"
        }
      ],
      "recalls": {}
    },
    "haus": {
      "chapter": 2,
      "place": "Bertas Tür",
      "title": "Eine Handbreit Stoff",
      "art": 3,
      "text": "Neben dem Strohsack liegt ein einziges verschmutztes Tuch. Berta will es waschen, hat aber nichts zum Wechseln. Die Probe in deiner Tasche reicht für einen kleinen Lappen. Ein ganzer Streifen vom Ballen würde auch der Nachbarin nebenan helfen.",
      "note": "Viele Kranke wurden zu Hause versorgt. Auch Spitäler, religiöse Gemeinschaften und Nachbarschaften halfen.",
      "choices": [
        {
          "label": "Berta einen ganzen Streifen zusagen",
          "result": "Berta klemmt einen Holzspan in der zugesagten Länge unter deinen Gürtel. So kannst du Gertrud zeigen, was du versprochen hast.",
          "target": "webstube"
        },
        {
          "label": "Die Probe dalassen und erst rechnen",
          "result": "Berta nimmt die Probe und hängt das alte Tuch zum Waschen ab. Über den restlichen Ballen willst du mit Gertrud sprechen.",
          "target": "webstube"
        }
      ],
      "recalls": {}
    },
    "webstube": {
      "chapter": 3,
      "place": "Gertruds Webstube",
      "title": "Wo die Schere ansetzt",
      "art": 2,
      "text": "Gertrud rollt das Leinen über den Tisch. Am Rand zieht sich ein Webfehler durch die letzten Ellen. Für einen Käufer mindert das den Preis. Für waschbare Tücher spielt der Fehler kaum eine Rolle. Gertrud reicht dir die Schere.",
      "note": "Eine Elle war ein örtliches Längenmaß. Ihre Länge war zwischen verschiedenen Städten keineswegs einheitlich.",
      "choices": [
        {
          "label": "Den fehlerhaften Rand für die Gasse schneiden",
          "result": "Du bündelst schmale Tücher mit einem Faden. Das gute Mittelstück bleibt für den Handel. Für jede Tür reicht nur wenig.",
          "target": "gasse"
        },
        {
          "label": "Einen breiten Streifen von der ganzen Bahn schneiden",
          "result": "Du schneidest quer durch das gute Stück. Du kannst mehr Häuser versorgen. Der verbleibende Stoff ist für den Handel weniger wert.",
          "target": "gasse"
        }
      ],
      "recalls": {
        "kai:0": "Die vier Pfennige liegen auf dem Tisch. Konrad hat Anspruch auf das beste Stück.",
        "kai:1": "Ohne Vorschuss könnt ihr frei schneiden, doch heute Abend braucht ihr Geld für Brot.",
        "haus:0": "Du legst Bertas Holzspan auf das Tuch. Gertrud sieht, wie viel du zugesagt hast.",
        "haus:1": "Die Probe fehlt am Rand. Als Gertrud danach fragt, erzählst du von Bertas Bruder."
      }
    },
    "gasse": {
      "chapter": 4,
      "place": "Bei den geschlossenen Türen",
      "title": "Wer trägt das Brot?",
      "art": 3,
      "text": "Als du mit den Tüchern zurückkommst, steht ein Korb Brot auf Bertas Schwelle. Zwei weitere Haushalte haben um Hilfe gebeten. Der Bäcker liefert noch einmal, wenn jemand für die Bezahlung einsteht. Berta kann die Kranken kaum allein lassen.",
      "note": "Was die Krankheit auslöste, wussten die Menschen 1349 nicht. Heute kennen wir das Bakterium Yersinia pestis. Die Spielfiguren handeln nach dem Wissen ihrer Zeit.",
      "choices": [
        {
          "label": "Beim Bäcker für die Lieferung einstehen",
          "result": "Der Bäcker schreibt deinen Namen auf seine Tafel. Er schickt einen Jungen mit Brot. Bis zum Markttag musst du die Schuld decken.",
          "target": "backhaus"
        },
        {
          "label": "Nachbarn für einen gemeinsamen Gang gewinnen",
          "result": "Du klopfst an drei Türen. Zwei Nachbarinnen bringen Körbe und etwas Geld. Die dritte Tür bleibt zu. Gemeinsam müsst ihr festlegen, wie ihr verteilt.",
          "target": "hof"
        }
      ],
      "recalls": {
        "webstube:0": "Dein schmales Bündel ist leicht. Für Bertas Gasse suchst du nun auch etwas zu essen.",
        "webstube:1": "Die breiten Streifen reichen für mehrere Betten. Berta fragt dich, wovon die Kranken leben sollen, wenn niemand einkaufen kann."
      }
    },
    "backhaus": {
      "chapter": 5,
      "place": "Vor dem Backhaus",
      "title": "Kredit mit Zeugen",
      "art": 4,
      "text": "Beim zweiten Gang zum Bäcker hörst du einen Kunden gegen die jüdische Gemeinde hetzen. Ohne jeden Beleg gibt er ihr die Schuld an der Pest. Der Bäcker will vor allem wissen, ob er auf deiner Rechnung sitzen bleibt. Wenn du die Menge der gelieferten Brote offenlegst, könnten Nachbarn für einen Teil einstehen.",
      "note": "Die Brunnenvergiftung war eine erfundene Anschuldigung. In zahlreichen Städten wurden jüdische Gemeinden 1348/49 verfolgt und ermordet. Auch Amtsträger beteiligten sich daran.",
      "choices": [
        {
          "label": "Die Lieferungen vor Zeugen nennen",
          "result": "Eine Nachbarin bestätigt die Zahl der Brote. Zwei Käufer widersprechen dem Gerücht. Gemeinsam geht ihr zum Rat, damit er von der Drohung erfährt.",
          "target": "rat"
        },
        {
          "label": "Berta und die bedrohten Nachbarn sofort warnen",
          "result": "Du lässt die Rechnung beim Bäcker stehen und gehst von Tür zu Tür. Berta begleitet dich zum Rat. Dort soll die Drohung zu Protokoll kommen.",
          "target": "rat"
        }
      ],
      "recalls": {}
    },
    "hof": {
      "chapter": 5,
      "place": "Im Hof der Nachbarschaft",
      "title": "Die fehlende Tür",
      "art": 4,
      "text": "Beim Aufteilen der Körbe streicht ein Mann das Haus einer jüdischen Familie aus eurer Reihe. Er wiederholt die Lüge, Juden hätten das Wasser vergiftet. Berta hält ihren Korb fest. „Gestern“, sagt sie, „haben wir an dieselben Türen geliefert.“",
      "note": "Jüdische Familien waren Teil des städtischen Lebens. Die Verfolgungen während der Pest waren von Menschen ausgeübte Gewalt. Krankheit erklärt oder rechtfertigt sie nicht.",
      "choices": [
        {
          "label": "Den Korb mit Berta zur gestrichenen Tür tragen",
          "result": "Zu zweit liefert ihr das Brot ab. Die Familie bittet euch, die Drohung beim Rat ausdrücklich zu nennen.",
          "target": "rat"
        },
        {
          "label": "Die anderen um ein gemeinsames Zeugnis bitten",
          "result": "Zwei Nachbarinnen bleiben und wollen bezeugen, was gesagt wurde. Ihr nehmt die Verteilungsliste mit zum Rat.",
          "target": "rat"
        }
      ],
      "recalls": {}
    },
    "rat": {
      "chapter": 6,
      "place": "An der Ratsstube",
      "title": "Was ins Buch kommt",
      "art": 4,
      "text": "Der Schreiber öffnet nur einen Flügel der Tür. Du kannst eine Bitte vorbringen. Eine zuverlässige Versorgung würde den Kranken morgen helfen. Eine namentliche Zeugenaussage hält fest, wer bedroht wurde. Einige Ratsleute wollen die Sache rasch beenden. Du musst entscheiden, wofür du deinen Namen einsetzt.",
      "note": "In vielen Städten blieb der Zugang zum Rat wenigen Bürgern vorbehalten. Eine Bitte oder Zeugenaussage war noch kein Stimmrecht und garantierte keinen Schutz.",
      "choices": [
        {
          "label": "Für feste Brotlieferungen bürgen",
          "result": "Der Schreiber hält die Menge und den vereinbarten Tag fest. Mit diesem Eintrag kannst du zum Bäcker zurück. Die bedrohten Familien brauchen weiterhin Menschen an ihrer Seite.",
          "target": "ende-brot"
        },
        {
          "label": "Die Drohung und die Zeugen eintragen lassen",
          "result": "Du bleibst, bis der Schreiber die Aussage vorgelesen hat. Berta hört mit. Die Versorgung müsst ihr weiter in der Gasse organisieren.",
          "target": "ende-zeugnis"
        }
      ],
      "recalls": {
        "backhaus:0": "Mit dir warten Menschen, die den Streit beim Brotkauf gehört haben.",
        "backhaus:1": "Berta steht neben dir. Die gewarnten Nachbarn wissen, wohin ihr gegangen seid.",
        "hof:0": "Die Bitte der Familie begleitet dich bis an die Tür der Ratsstube.",
        "hof:1": "Neben dir halten die beiden Zeuginnen die Verteilungsliste."
      }
    }
  },
  "endings": {
    "ende-brot": {
      "title": "Der nächste Korb",
      "text": "Am nächsten Backtag zeigt Gertrud dem Bäcker den Eintrag. Die Körbe gehen wieder durch die Gasse. Über den Winter habt ihr neue Schulden und verlässliche Wege für die Hilfe. Ob der Rat die bedrohten Nachbarn schützt, bleibt offen."
    },
    "ende-zeugnis": {
      "title": "Ein Name im Ratsbuch",
      "text": "Als du wieder an den Webstuhl trittst, kennt Berta den Wortlaut eurer Aussage. Sie kann andere daran erinnern. Das Buch allein macht die Stadt für niemanden sicher. Beim nächsten Brotgang gehen die Nachbarinnen darum gemeinsam."
    }
  },
  "afterword": {
    "kai:0": "Konrad holt das versprochene gute Tuch ab. Gertrud verrechnet den Vorschuss mit dem Stück, das nach dem Schneiden übrig ist.",
    "kai:1": "Konrad bezahlt nur den Stoff, den ihr tatsächlich liefert. Den Preis hattet ihr vereinbart, als der Ballen noch ganz war.",
    "haus:0": "Gertrud hängt Bertas Holzspan an den Webstuhl. Wenn die Nachbarin wieder Stoff braucht, kennt ihr nun ihr Maß.",
    "haus:1": "Berta bringt die kleine Probe gewaschen zurück. Sie taugt jetzt als Muster für die Tücher der nächsten Woche."
  }
};
