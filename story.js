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
    "Licht fällt aus einer geöffneten Werkstatt auf die Gasse.",
    "Eine Färberin hebt rotes Garn aus dem Bad.",
    "Zwei Frauen vergleichen am Stand ihre Ellenmaße.",
    "Helferinnen verteilen frische Wäsche im Spital.",
    "Eine Reisende nimmt ihr Tuch an der Fähre entgegen."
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
    },
    "ende-brot": {
      "chapter": 6,
      "place": "Zwischenkapitel",
      "title": "Der nächste Korb",
      "art": 5,
      "text": "Am nächsten Backtag zeigt Gertrud dem Bäcker den Eintrag. Die Körbe gehen wieder durch die Gasse. Über den Winter habt ihr neue Schulden und verlässliche Wege für die Hilfe. Ob der Rat die bedrohten Nachbarn schützt, bleibt offen.",
      "note": "Dieses Zwischenkapitel schließt den ersten Auftrag ab. Die Personen und deine bisherigen Entscheidungen begleiten den nächsten Abschnitt.",
      "choices": [
        {
          "label": "Den nächsten Auftrag annehmen",
          "result": "Die erste Frostnacht",
          "target": "weg-0"
        }
      ],
      "recalls": {}
    },
    "ende-zeugnis": {
      "chapter": 6,
      "place": "Zwischenkapitel",
      "title": "Ein Name im Ratsbuch",
      "art": 5,
      "text": "Als du wieder an den Webstuhl trittst, kennt Berta den Wortlaut eurer Aussage. Sie kann andere daran erinnern. Das Buch allein macht die Stadt für niemanden sicher. Beim nächsten Brotgang gehen die Nachbarinnen darum gemeinsam.",
      "note": "Dieses Zwischenkapitel schließt den ersten Auftrag ab. Die Personen und deine bisherigen Entscheidungen begleiten den nächsten Abschnitt.",
      "choices": [
        {
          "label": "Den nächsten Auftrag annehmen",
          "result": "Die erste Frostnacht",
          "target": "weg-0"
        }
      ],
      "recalls": {}
    },
    "weg-0-0": {
      "chapter": 7,
      "place": "Die erste Frostnacht",
      "title": "Am Fluss nach der Färberin suchen",
      "art": 6,
      "text": "Unter dem Vordach steht Adelheid mit rotem Garn an den Händen. Ihr Mann ist gestorben. Zwei Händler bieten ihr so wenig, dass sie die Miete kaum bezahlen könnte.",
      "note": "Die Herstellung eines Tuches verband viele Arbeitsschritte. Spinnen, Weben, Färben und Verkauf konnten in verschiedenen Händen liegen.",
      "choices": [
        {
          "label": "Einen kleinen Vorrat bar kaufen",
          "result": "Adelheid zählt dir sechs Stränge ab. Für mehr genügt das Geld in deinem Beutel nicht.",
          "target": "weg-1"
        },
        {
          "label": "Arbeit gegen Garn anbieten",
          "result": "Du hilfst ihr beim Aufwinden. Am Abend trägt Gertrud die ersten Stränge nach Hause.",
          "target": "weg-1"
        }
      ],
      "recalls": {}
    },
    "weg-0-1": {
      "chapter": 7,
      "place": "Die erste Frostnacht",
      "title": "Im Spital nach bezahlter Arbeit fragen",
      "art": 6,
      "text": "Der Verwalter breitet einen Stapel zerrissener Laken aus. Wenn du sie ausbesserst, bekommst du Brot und etwas Geld. Bezahlen will er erst, wenn alle Nähte halten.",
      "note": "Die Herstellung eines Tuches verband viele Arbeitsschritte. Spinnen, Weben, Färben und Verkauf konnten in verschiedenen Händen liegen.",
      "choices": [
        {
          "label": "Ein Probestück fertigen",
          "result": "Er zieht an deiner ersten Naht und gibt dir drei Laken mit.",
          "target": "weg-1"
        },
        {
          "label": "Berta zum Aushandeln holen",
          "result": "Berta kennt den Wäschebedarf und erreicht eine Zahlung nach jedem fertigen Stück.",
          "target": "weg-1"
        }
      ],
      "recalls": {}
    },
    "weg-0": {
      "chapter": 7,
      "place": "Oberrhein",
      "title": "Die erste Frostnacht",
      "art": 6,
      "text": "Als Agnes im Winter 1349 den Webstuhl antritt, fährt der Schützen ins Leere. Das Garn reicht nur noch für eine Handbreit. Gertrud muss bis zum nächsten Markt neues Garn oder bezahlte Arbeit finden. Berta hat am Fluss von einer Färberin gehört, die ihren Stand aufgeben will.",
      "note": "Die Herstellung eines Tuches verband viele Arbeitsschritte. Spinnen, Weben, Färben und Verkauf konnten in verschiedenen Händen liegen.",
      "choices": [
        {
          "label": "Am Fluss nach der Färberin suchen",
          "result": "",
          "target": "weg-0-0",
          "immediate": true
        },
        {
          "label": "Im Spital nach bezahlter Arbeit fragen",
          "result": "",
          "target": "weg-0-1",
          "immediate": true
        }
      ],
      "recalls": {}
    },
    "weg-1-0": {
      "chapter": 8,
      "place": "Ein Knoten für jede Elle",
      "title": "Die Kundin fragen",
      "art": 2,
      "text": "Sie bringt einen zugeschnittenen Ärmel zurück. Der Stoff stammt aus der versprochenen Lieferung.",
      "note": "Schriftliche und nichtschriftliche Gedächtnishilfen bestanden nebeneinander. Die Knotenschnur dieser Werkstatt ist eine erzählerische Rekonstruktion.",
      "choices": [
        {
          "label": "Den Knoten lösen",
          "result": "Die Zusage ist erfüllt. Der freie Platz in eurer Rechnung ist echt.",
          "target": "weg-2"
        },
        {
          "label": "Den Ärmel als Muster abzeichnen",
          "result": "Die Kundin bekommt ihn zurück, und Gertrud erkennt künftig den Schnitt.",
          "target": "weg-2"
        }
      ],
      "recalls": {}
    },
    "weg-1-1": {
      "chapter": 8,
      "place": "Ein Knoten für jede Elle",
      "title": "Die Vorräte nachmessen",
      "art": 2,
      "text": "Zwischen den Ballen liegt ein Rest in genau der fehlenden Länge. Der Randfaden hat jedoch eine andere Farbe.",
      "note": "Schriftliche und nichtschriftliche Gedächtnishilfen bestanden nebeneinander. Die Knotenschnur dieser Werkstatt ist eine erzählerische Rekonstruktion.",
      "choices": [
        {
          "label": "Die Farbreste vergleichen",
          "result": "Ihr erkennt, dass der Rest zu einem anderen Auftrag gehört.",
          "target": "weg-2"
        },
        {
          "label": "Die Zusage bis zum nächsten Markt offenhalten",
          "result": "Ihr versprecht diesen Streifen vorerst keinem zweiten Menschen.",
          "target": "weg-2"
        }
      ],
      "recalls": {}
    },
    "weg-1": {
      "chapter": 8,
      "place": "Oberrhein",
      "title": "Ein Knoten für jede Elle",
      "art": 2,
      "text": "Vor deiner Entscheidung zwischen Markt und Spital legt Gertrud zwei Schnüre hin. An der einen zählt sie die verkauften Ellen, an der anderen die versprochenen. Ein Knoten kommt auf beiden vor. Hat jemand doppelt bezahlt oder wurde nur eine Zusage eingelöst?",
      "note": "Schriftliche und nichtschriftliche Gedächtnishilfen bestanden nebeneinander. Die Knotenschnur dieser Werkstatt ist eine erzählerische Rekonstruktion.",
      "choices": [
        {
          "label": "Die Kundin fragen",
          "result": "",
          "target": "weg-1-0",
          "immediate": true
        },
        {
          "label": "Die Vorräte nachmessen",
          "result": "",
          "target": "weg-1-1",
          "immediate": true
        }
      ],
      "recalls": {}
    },
    "weg-2-0": {
      "chapter": 9,
      "place": "Zwei Schlüssel",
      "title": "Mit Adelheid den Stand aufbauen",
      "art": 6,
      "text": "Eine Ecke am Markt ist frei geworden. Der Marktmeister möchte wissen, wer für die Waren einsteht.",
      "note": "Frauen arbeiteten im Textilgewerbe und in der Pflege. Zugang zu Werkstätten und Verkaufsrechten hing von örtlichem Recht und Familienverhältnissen ab.",
      "choices": [
        {
          "label": "Die Standmiete teilen",
          "result": "Du trägst die Hälfte des Risikos. Adelheid lässt dir einen eigenen Platz am Verkaufstisch.",
          "target": "weg-3"
        },
        {
          "label": "Gertrud als Bürgin fragen",
          "result": "Gertrud bürgt für euch. Sie will jeden Abend erfahren, was ihr eingenommen habt.",
          "target": "weg-3"
        }
      ],
      "recalls": {}
    },
    "weg-2-1": {
      "chapter": 9,
      "place": "Zwei Schlüssel",
      "title": "Berta ins Spital begleiten",
      "art": 6,
      "text": "Im Spital braucht es neben Pflege vor allem trockene Wäsche. In einer Truhe liegen Leinenreste, die niemand mehr auseinanderhalten kann.",
      "note": "Frauen arbeiteten im Textilgewerbe und in der Pflege. Zugang zu Werkstätten und Verkaufsrechten hing von örtlichem Recht und Familienverhältnissen ab.",
      "choices": [
        {
          "label": "Mit der Wäschekammer anfangen",
          "result": "Du ordnest die brauchbaren Stücke und reservierst einen trockenen Stapel für die Nacht.",
          "target": "weg-6"
        },
        {
          "label": "Die Gäste nach ihrem Bedarf fragen",
          "result": "Ein alter Fuhrmann nennt dir drei Betten, an denen seit gestern niemand frische Wäsche gebracht hat.",
          "target": "weg-6"
        }
      ],
      "recalls": {}
    },
    "weg-2": {
      "chapter": 9,
      "place": "Oberrhein",
      "title": "Zwei Schlüssel",
      "art": 6,
      "text": "Adelheid legt den Schlüssel ihrer Garnkammer auf den Tisch. Sie möchte mit dir einen Marktstand führen. Zur gleichen Zeit bittet Berta um Hilfe in der Spitalstube. Beide brauchen dich für mehrere Wochen. Gertrud übernimmt unterdessen den Webstuhl.",
      "note": "Frauen arbeiteten im Textilgewerbe und in der Pflege. Zugang zu Werkstätten und Verkaufsrechten hing von örtlichem Recht und Familienverhältnissen ab.",
      "choices": [
        {
          "label": "Mit Adelheid den Stand aufbauen",
          "result": "",
          "target": "weg-2-0",
          "immediate": true
        },
        {
          "label": "Berta ins Spital begleiten",
          "result": "",
          "target": "weg-2-1",
          "immediate": true
        }
      ],
      "recalls": {}
    },
    "weg-3-0": {
      "chapter": 10,
      "place": "Ein verkürztes Maß",
      "title": "Zum öffentlichen Maß gehen",
      "art": 7,
      "text": "Am Rathaus zeigt der Büttel auf das städtische Maß. Euer Holz stammt von einem Händler jenseits des Flusses.",
      "note": "Maße waren örtlich verschieden. Marktaufsicht konnte Längen, Gewichte und Warenqualität prüfen.",
      "choices": [
        {
          "label": "Das eigene Maß berichtigen",
          "result": "Eine Kerbe im Holz macht den Unterschied sichtbar. Ihr müsst bereits geschnittene Stücke neu ausmessen.",
          "target": "weg-4"
        },
        {
          "label": "Die Kundin mitmessen lassen",
          "result": "Vor allen rechnet die Kundin ihre Länge neu. Sie verlangt den fehlenden Streifen und kehrt als Käuferin zurück.",
          "target": "weg-4"
        }
      ],
      "recalls": {}
    },
    "weg-3-1": {
      "chapter": 10,
      "place": "Ein verkürztes Maß",
      "title": "Die schon verkauften Stücke prüfen",
      "art": 7,
      "text": "Zwei Käuferinnen warten noch in der Gasse. Die eine hat bereits zugeschnitten. Bei der anderen liegt der Stoff unberührt im Korb.",
      "note": "Maße waren örtlich verschieden. Marktaufsicht konnte Längen, Gewichte und Warenqualität prüfen.",
      "choices": [
        {
          "label": "Fehlendes Tuch nachliefern",
          "result": "In Gertruds Kammer findet sich ein passender Streifen. Euer Vorrat wird kleiner.",
          "target": "weg-4"
        },
        {
          "label": "Einen Teil des Preises erstatten",
          "result": "Die erste Käuferin nimmt die Münze. Die zweite will trotzdem nach der städtischen Elle bedient werden.",
          "target": "weg-4"
        }
      ],
      "recalls": {}
    },
    "weg-3": {
      "chapter": 10,
      "place": "Oberrhein",
      "title": "Ein verkürztes Maß",
      "art": 7,
      "text": "Am ersten Markttag legt eine Kundin ihre Elle neben eure. Ein fingerbreiter Unterschied bringt die ganze Reihe zum Stillstand. Adelheid fürchtet den Verlust ihres Standes.",
      "note": "Maße waren örtlich verschieden. Marktaufsicht konnte Längen, Gewichte und Warenqualität prüfen.",
      "choices": [
        {
          "label": "Zum öffentlichen Maß gehen",
          "result": "",
          "target": "weg-3-0",
          "immediate": true
        },
        {
          "label": "Die schon verkauften Stücke prüfen",
          "result": "",
          "target": "weg-3-1",
          "immediate": true
        }
      ],
      "recalls": {}
    },
    "weg-4-0": {
      "chapter": 11,
      "place": "Ein Auftrag über den Fluss",
      "title": "Die Fähre beladen",
      "art": 1,
      "text": "Auf dem Steg siehst du, wie tief das Boot schon liegt. Für einen großen Ballen verlangt der Fährmann einen zweiten Gang.",
      "note": "Fähren, Wegegelder und lokale Marktrechte beeinflussten den Handel auch über kurze Entfernungen.",
      "choices": [
        {
          "label": "Nur Proben hinüberschicken",
          "result": "Adelheid behält den Ballen trocken. Eine Kundin bestellt anhand der Probe ein Stück.",
          "target": "weg-5"
        },
        {
          "label": "Den zweiten Gang bezahlen",
          "result": "Der ganze Ballen gelangt ans andere Ufer. Für die Heimfahrt müsst ihr erst verkaufen.",
          "target": "weg-5"
        }
      ],
      "recalls": {}
    },
    "weg-4-1": {
      "chapter": 11,
      "place": "Ein Auftrag über den Fluss",
      "title": "Am eigenen Ufer verkaufen",
      "art": 1,
      "text": "Eine Näherin möchte aus den Reststücken Kinderhemden machen. Ganze Ellen kann sie erst nächste Woche bezahlen.",
      "note": "Fähren, Wegegelder und lokale Marktrechte beeinflussten den Handel auch über kurze Entfernungen.",
      "choices": [
        {
          "label": "Die schmalen Stücke bündeln",
          "result": "Die Näherin zählt den Barpreis auf den Tisch. Für große Ware bleibt weniger Platz.",
          "target": "weg-5"
        },
        {
          "label": "Eine Frist vor Zeugen vereinbaren",
          "result": "Die Näherin nimmt zwei Ellen. Ihr Nachbar hat den Preis gehört und soll ihn beim nächsten Markt bestätigen.",
          "target": "weg-5"
        }
      ],
      "recalls": {}
    },
    "weg-4": {
      "chapter": 11,
      "place": "Oberrhein",
      "title": "Ein Auftrag über den Fluss",
      "art": 1,
      "text": "Ein Fährmann bietet Platz für einen Ballen. Auf dem anderen Ufer findet morgen Markt statt. Die Fracht muss heute bezahlt werden. Auf eurem Tisch liegen noch die Reststücke.",
      "note": "Fähren, Wegegelder und lokale Marktrechte beeinflussten den Handel auch über kurze Entfernungen.",
      "choices": [
        {
          "label": "Die Fähre beladen",
          "result": "",
          "target": "weg-4-0",
          "immediate": true
        },
        {
          "label": "Am eigenen Ufer verkaufen",
          "result": "",
          "target": "weg-4-1",
          "immediate": true
        }
      ],
      "recalls": {}
    },
    "weg-5-0": {
      "chapter": 12,
      "place": "Eine Truhe fürs Garn",
      "title": "Platz in der Backstube suchen",
      "art": 6,
      "text": "Unter der Treppe ist es trocken, doch der Bäcker braucht jeden Morgen freien Zugang zum Holz.",
      "note": "Warenlager in Wohnhäusern waren gegen Nässe, Brand und Diebstahl anfällig. Gegenseitige Hilfe hatte wirtschaftlichen Wert.",
      "choices": [
        {
          "label": "Kleine Bündel bilden",
          "result": "Ihr könnt die Bündel morgens selbst wegtragen. Dafür braucht ihr keinen neuen Raum.",
          "target": "weg-9"
        },
        {
          "label": "Eine Truhe auf Böcke stellen",
          "result": "Das Garn bleibt über dem Boden. Ein Bäckerjunge bekommt Lohn für seine Hilfe.",
          "target": "weg-9"
        }
      ],
      "recalls": {}
    },
    "weg-5-1": {
      "chapter": 12,
      "place": "Eine Truhe fürs Garn",
      "title": "Das Garn unter den Webstuhl holen",
      "art": 6,
      "text": "Bei Gertrud passt das Garn nur ins Haus, wenn für eine Nacht der Webstuhl ruht. Ein Auftrag ist noch offen.",
      "note": "Warenlager in Wohnhäusern waren gegen Nässe, Brand und Diebstahl anfällig. Gegenseitige Hilfe hatte wirtschaftlichen Wert.",
      "choices": [
        {
          "label": "Den Liefertermin neu vereinbaren",
          "result": "Du gehst selbst zur Kundin. Sie gewährt euch bis zum nächsten Mittag Zeit.",
          "target": "weg-9"
        },
        {
          "label": "Zu dritt umräumen",
          "result": "Berta hilft, Bretter über Kopfhöhe einzuziehen. Am Morgen kann Gertrud weiterweben.",
          "target": "weg-9"
        }
      ],
      "recalls": {}
    },
    "weg-5": {
      "chapter": 12,
      "place": "Oberrhein",
      "title": "Eine Truhe fürs Garn",
      "art": 6,
      "text": "Im Tauwetter läuft Wasser unter Adelheids Kammertür. Bis zum Abend braucht ihr einen trockenen Lagerplatz. Die Nachbarn kennen euch inzwischen vom Markt.",
      "note": "Warenlager in Wohnhäusern waren gegen Nässe, Brand und Diebstahl anfällig. Gegenseitige Hilfe hatte wirtschaftlichen Wert.",
      "choices": [
        {
          "label": "Platz in der Backstube suchen",
          "result": "",
          "target": "weg-5-0",
          "immediate": true
        },
        {
          "label": "Das Garn unter den Webstuhl holen",
          "result": "",
          "target": "weg-5-1",
          "immediate": true
        }
      ],
      "recalls": {
        "weg-3-0:0": "Eine Kerbe im Holz macht den Unterschied sichtbar. Ihr müsst bereits geschnittene Stücke neu ausmessen.",
        "weg-3-0:1": "Vor allen rechnet die Kundin ihre Länge neu. Sie verlangt den fehlenden Streifen und kehrt als Käuferin zurück.",
        "weg-3-1:0": "In Gertruds Kammer findet sich ein passender Streifen. Euer Vorrat wird kleiner.",
        "weg-3-1:1": "Die erste Käuferin nimmt die Münze. Die zweite will trotzdem nach der städtischen Elle bedient werden."
      }
    },
    "weg-6-0": {
      "chapter": 10,
      "place": "Die stille Kammer",
      "title": "Mit der Reisenden sprechen",
      "art": 8,
      "text": "Els hat noch ein wenig Geld. Sie möchte keinen Almosenplatz beanspruchen, braucht aber einen Abend im Warmen.",
      "note": "Ein Spital bot auch Unterkunft und Versorgung. Aufnahmebedingungen hingen unter anderem von Stiftung und verfügbaren Mitteln ab.",
      "choices": [
        {
          "label": "Einen Schlafplatz vermitteln",
          "result": "Eine Nachbarin nimmt Els gegen eine kleine Zahlung auf. Els behält die Schüssel bis morgen.",
          "target": "weg-7"
        },
        {
          "label": "Mit ihr beim Verwalter vorsprechen",
          "result": "Els nennt ihren Namen selbst. Der Verwalter räumt für eine Nacht eine Bank frei.",
          "target": "weg-7"
        }
      ],
      "recalls": {}
    },
    "weg-6-1": {
      "chapter": 10,
      "place": "Die stille Kammer",
      "title": "Die Ausgabeliste prüfen",
      "art": 8,
      "text": "Im Buch stehen mehrere Namen von Fortgezogenen. Für deren Plätze ist weiterhin Suppe vorgesehen. Berta warnt davor, eine dauerhafte Zusage zu machen.",
      "note": "Ein Spital bot auch Unterkunft und Versorgung. Aufnahmebedingungen hingen unter anderem von Stiftung und verfügbaren Mitteln ab.",
      "choices": [
        {
          "label": "Die freien Portionen melden",
          "result": "Der Verwalter lässt heute auch für Els schöpfen. Die Zahl der Gäste wird neu geprüft.",
          "target": "weg-7"
        },
        {
          "label": "Eine Mahlzeit aus der Küche teilen",
          "result": "Berta teilt ihre eigene Portion. Für morgen braucht ihr eine feste Regelung.",
          "target": "weg-7"
        }
      ],
      "recalls": {}
    },
    "weg-6": {
      "chapter": 10,
      "place": "Oberrhein",
      "title": "Die stille Kammer",
      "art": 8,
      "text": "Beim Nachtgang fehlt eine Schüssel. Ein Kind zeigt auf einen verhängten Schlafplatz. Dort sitzt eine Frau, deren Name im Ausgabebuch fehlt. Sie hat ihr Dorf nach mehreren Todesfällen verlassen.",
      "note": "Ein Spital bot auch Unterkunft und Versorgung. Aufnahmebedingungen hingen unter anderem von Stiftung und verfügbaren Mitteln ab.",
      "choices": [
        {
          "label": "Mit der Reisenden sprechen",
          "result": "",
          "target": "weg-6-0",
          "immediate": true
        },
        {
          "label": "Die Ausgabeliste prüfen",
          "result": "",
          "target": "weg-6-1",
          "immediate": true
        }
      ],
      "recalls": {}
    },
    "weg-7-0": {
      "chapter": 11,
      "place": "Der Klang vor der Tür",
      "title": "Die Wäscherinnen fragen",
      "art": 8,
      "text": "Eine Wäscherin erkennt den Vogel. Das Kleid liege zum Trocknen bei Gertrud, weil der Saum ausgebessert wurde.",
      "note": "Vor moderner Personenregistrierung waren Verwandtschaft, Kleidung und Zeugnisse anderer Menschen für das Wiederfinden wichtig.",
      "choices": [
        {
          "label": "Den Saum gemeinsam holen",
          "result": "Die Besucherin erkennt den Faden ihrer Mutter. Jetzt kann sie in der richtigen Stube warten.",
          "target": "weg-8"
        },
        {
          "label": "Gertrud um eine Beschreibung bitten",
          "result": "Gertrud erinnert sich an die Besitzerin und begleitet die Frau ins Spital.",
          "target": "weg-8"
        }
      ],
      "recalls": {}
    },
    "weg-7-1": {
      "chapter": 11,
      "place": "Der Klang vor der Tür",
      "title": "Die Frau selbst erzählen lassen",
      "art": 8,
      "text": "Sie nennt ein Lied, das sie mit ihrer Schwester am Brunnen sang. Von einer Bank im Nebenraum kommt die zweite Zeile.",
      "note": "Vor moderner Personenregistrierung waren Verwandtschaft, Kleidung und Zeugnisse anderer Menschen für das Wiederfinden wichtig.",
      "choices": [
        {
          "label": "Am Vorhang warten",
          "result": "Du gibst beiden einen Moment für sich. Danach nennt dir die Schwester ihren Namen für das Buch.",
          "target": "weg-8"
        },
        {
          "label": "Berta zum Wiedersehen holen",
          "result": "Berta rückt eine Bank zurecht. Die Besucherin bietet an, bei der nächsten Wäsche zu helfen.",
          "target": "weg-8"
        }
      ],
      "recalls": {}
    },
    "weg-7": {
      "chapter": 11,
      "place": "Oberrhein",
      "title": "Der Klang vor der Tür",
      "art": 8,
      "text": "Am Spitaltor bittet eine Frau um Auskunft über ihre Schwester. In der Stube schlafen Kranke. Du kennst nur ihren Rufnamen und einen gestickten Vogel am Saum ihres Mantels.",
      "note": "Vor moderner Personenregistrierung waren Verwandtschaft, Kleidung und Zeugnisse anderer Menschen für das Wiederfinden wichtig.",
      "choices": [
        {
          "label": "Die Wäscherinnen fragen",
          "result": "",
          "target": "weg-7-0",
          "immediate": true
        },
        {
          "label": "Die Frau selbst erzählen lassen",
          "result": "",
          "target": "weg-7-1",
          "immediate": true
        }
      ],
      "recalls": {}
    },
    "weg-8-0": {
      "chapter": 12,
      "place": "Eine leere Spendenlade",
      "title": "Bei den Handwerkern vorsprechen",
      "art": 8,
      "text": "Der Küfer hat Holzreste. Er braucht jemanden, der sie aus seinem vollen Hof trägt, ehe der nächste Wagen kommt.",
      "note": "Spitäler lebten unter anderem von Besitz, Stiftungen und Spenden. Nicht jede Gabe ließ sich für jeden Zweck verwenden.",
      "choices": [
        {
          "label": "Einen gemeinsamen Gang verabreden",
          "result": "Drei Gäste tragen leichte Stücke. Die schweren Scheite bleiben für den nächsten Tag.",
          "target": "weg-9"
        },
        {
          "label": "Mit Gertruds Karren fahren",
          "result": "Ihr schafft die Ladung auf einmal. Gertrud muss dafür einen Botengang verschieben.",
          "target": "weg-9"
        }
      ],
      "recalls": {}
    },
    "weg-8-1": {
      "chapter": 12,
      "place": "Eine leere Spendenlade",
      "title": "Die Stifterin des Wäschevorrats besuchen",
      "art": 8,
      "text": "Ihre Gabe ist ausdrücklich für Wäsche bestimmt. Sie hört zu, als du erklärst, dass ohne heißes Wasser auch die Wäsche liegen bleibt.",
      "note": "Spitäler lebten unter anderem von Besitz, Stiftungen und Spenden. Nicht jede Gabe ließ sich für jeden Zweck verwenden.",
      "choices": [
        {
          "label": "Um eine eigene Holzgabe bitten",
          "result": "Sie bezahlt eine kleine Lieferung und verlangt eine Empfangsbestätigung.",
          "target": "weg-9"
        },
        {
          "label": "Eine Vorführung im Spital anbieten",
          "result": "Sie sieht die kalte Feuerstelle selbst. Am nächsten Morgen schickt sie Holz aus ihrem Hof.",
          "target": "weg-9"
        }
      ],
      "recalls": {}
    },
    "weg-8": {
      "chapter": 12,
      "place": "Oberrhein",
      "title": "Eine leere Spendenlade",
      "art": 8,
      "text": "Die letzten Münzen sind für Holz ausgegeben. Tücher und Helferinnen gibt es inzwischen, aber der große Kessel bleibt ohne Brennstoff kalt. Der Verwalter fragt nach einem Ausweg.",
      "note": "Spitäler lebten unter anderem von Besitz, Stiftungen und Spenden. Nicht jede Gabe ließ sich für jeden Zweck verwenden.",
      "choices": [
        {
          "label": "Bei den Handwerkern vorsprechen",
          "result": "",
          "target": "weg-8-0",
          "immediate": true
        },
        {
          "label": "Die Stifterin des Wäschevorrats besuchen",
          "result": "",
          "target": "weg-8-1",
          "immediate": true
        }
      ],
      "recalls": {
        "weg-6-0:0": "Eine Nachbarin nimmt Els gegen eine kleine Zahlung auf. Els behält die Schüssel bis morgen.",
        "weg-6-0:1": "Els nennt ihren Namen selbst. Der Verwalter räumt für eine Nacht eine Bank frei.",
        "weg-6-1:0": "Der Verwalter lässt heute auch für Els schöpfen. Die Zahl der Gäste wird neu geprüft.",
        "weg-6-1:1": "Berta teilt ihre eigene Portion. Für morgen braucht ihr eine feste Regelung."
      }
    },
    "weg-9-0": {
      "chapter": 13,
      "place": "Das Zeichen an der Tür",
      "title": "Mit Mirjam zu Gertrud gehen",
      "art": 9,
      "text": "Drei ähnliche Stücke liegen in der Truhe. Mirjam erkennt das eigene am blauen Randfaden. Gertrud möchte die Rückgabe festhalten.",
      "note": "Die Verfolgungen am Oberrhein 1348/49 hatten örtlich unterschiedliche Verläufe. Enteignung und Vertreibung trafen Menschen und deren Lebensunterhalt.",
      "choices": [
        {
          "label": "Mirjam selbst das Zeichen setzen lassen",
          "result": "Sie markiert die Rückgabe auf einer Kerbe und nimmt ihren Stoff mit.",
          "target": "weg-10"
        },
        {
          "label": "Eine Nachbarin als Zeugin holen",
          "result": "Die Nachbarin bestätigt die Übergabe. Mirjam bestimmt selbst, wem sie ihr Reiseziel nennt.",
          "target": "weg-10"
        }
      ],
      "recalls": {}
    },
    "weg-9-1": {
      "chapter": 13,
      "place": "Das Zeichen an der Tür",
      "title": "Das Tuch an den verabredeten Ort bringen",
      "art": 9,
      "text": "Mirjam wartet mit ihrem Gepäck bei der Fähre. Für ein sperriges Bündel verlangt der Fährmann zusätzliches Geld.",
      "note": "Die Verfolgungen am Oberrhein 1348/49 hatten örtlich unterschiedliche Verläufe. Enteignung und Vertreibung trafen Menschen und deren Lebensunterhalt.",
      "choices": [
        {
          "label": "Beim Tragen helfen",
          "result": "Ihr teilt die Last auf zwei kleinere Bündel. Mirjam behält beide in Sicht.",
          "target": "weg-10"
        },
        {
          "label": "Das Entgelt vorstrecken",
          "result": "Der Fährmann nimmt die Münze. Mirjam verabschiedet sich mit dem Stoff ihrer Familie.",
          "target": "weg-10"
        }
      ],
      "recalls": {}
    },
    "weg-9": {
      "chapter": 13,
      "place": "Oberrhein",
      "title": "Das Zeichen an der Tür",
      "art": 9,
      "text": "Im Frühjahr verschwindet das Zeichen eines jüdischen Händlers von der Tür seiner Werkstatt. Seine Schwester Mirjam bittet um etwas Konkretes. In Gertruds Truhe liegt noch ein Tuch ihrer Familie. Sie möchte es vor der Abreise zurückbekommen.",
      "note": "Die Verfolgungen am Oberrhein 1348/49 hatten örtlich unterschiedliche Verläufe. Enteignung und Vertreibung trafen Menschen und deren Lebensunterhalt.",
      "choices": [
        {
          "label": "Mit Mirjam zu Gertrud gehen",
          "result": "",
          "target": "weg-9-0",
          "immediate": true
        },
        {
          "label": "Das Tuch an den verabredeten Ort bringen",
          "result": "",
          "target": "weg-9-1",
          "immediate": true
        }
      ],
      "recalls": {
        "weg-2-0:0": "Seit du für die halbe Standmiete einstehst, kennst du den Unterschied zwischen einer Zahlung und einem Eigentumsbeleg. Bei Mirjams Tuch kommt es auf Letzteres an.",
        "weg-2-0:1": "Gertrud hat für euren Stand gebürgt. Beim Tuch, das jemand bei ihr hinterlegt hat, findet sie ihre eigenen Aufzeichnungen wieder.",
        "weg-2-1:0": "Vom Ordnen der Spitalwäsche weißt du, wie leicht ähnliche Stücke verwechselt werden. Bei Mirjams Stoff suchst du deshalb nach einem besonderen Merkmal.",
        "weg-2-1:1": "Seit du die Gäste im Spital selbst nach ihren Bedürfnissen gefragt hast, bist du vorsichtig mit gut gemeinten Entscheidungen über andere. Mirjam soll ihre Bitte selbst formulieren."
      }
    },
    "weg-10-0": {
      "chapter": 14,
      "place": "Die Jahre im Zinsbuch",
      "title": "Die Nachbarin um ihr Zeugnis bitten",
      "art": 7,
      "text": "Sie erinnert sich an das Tuch, nicht an seinen Preis. Der Eigentümer wollte es für einen Vorhang verwenden.",
      "note": "Geld, Waren und Dienstleistungen konnten je nach Vertrag nebeneinander als Leistungen vorkommen.",
      "choices": [
        {
          "label": "Nur die Übergabe bestätigen lassen",
          "result": "Der Gegenstand ist anerkannt. Über seinen Wert verhandelt ihr noch.",
          "target": "weg-11"
        },
        {
          "label": "Den damaligen Marktpreis erfragen",
          "result": "Eine zweite Auskunft macht die Bewertung nachvollziehbarer.",
          "target": "weg-11"
        }
      ],
      "recalls": {}
    },
    "weg-10-1": {
      "chapter": 14,
      "place": "Die Jahre im Zinsbuch",
      "title": "Die Werkstatt durchsuchen",
      "art": 7,
      "text": "Im Kasten liegt der abgeschnittene Saum der damaligen Lieferung. Er trägt Gertruds Zeichen.",
      "note": "Geld, Waren und Dienstleistungen konnten je nach Vertrag nebeneinander als Leistungen vorkommen.",
      "choices": [
        {
          "label": "Den Saum mitnehmen",
          "result": "Beim Eigentümer passt er an den Vorhangstoff und stützt eure Erinnerung.",
          "target": "weg-11"
        },
        {
          "label": "Eine gemeinsame Abrechnung verlangen",
          "result": "Ihr schreibt künftig auf, welche Leistung den Zins mindert.",
          "target": "weg-11"
        }
      ],
      "recalls": {}
    },
    "weg-10-spur": {
      "chapter": 14,
      "place": "Die Jahre im Zinsbuch",
      "title": "Die Abrechnung mit der Kundin vergleichen",
      "art": 7,
      "text": "Am Markt legst du die alte Notiz zur gelieferten Elle neben den neuen Zins. Die Kundin erkennt die Größe wieder. Sie kann nur über ihre eigene Bestellung sprechen, aber dieser eine Preis ist euch jetzt sicher.",
      "note": "Geld, Waren und Dienstleistungen konnten je nach Vertrag nebeneinander als Leistungen vorkommen.",
      "choices": [
        {
          "label": "Den Vergleich als Richtwert nehmen",
          "result": "Gertrud kann begründen, wie sie den Wert eines Stücks schätzt.",
          "target": "weg-11"
        },
        {
          "label": "Einen zweiten Preis einholen",
          "result": "Ein Händler bestätigt die Größenordnung und weist auf andere Stoffqualität hin.",
          "target": "weg-11"
        }
      ],
      "recalls": {}
    },
    "weg-10": {
      "chapter": 14,
      "place": "Oberrhein",
      "title": "Die Jahre im Zinsbuch",
      "art": 7,
      "text": "Im nächsten Frühjahr verlangt der Hauseigentümer den rückständigen Zins für die Werkstatt. Eine Seite nennt nur einen Betrag. Eine ältere Nachbarin weiß noch, dass im Winter auch in Tuch gezahlt wurde.",
      "note": "Geld, Waren und Dienstleistungen konnten je nach Vertrag nebeneinander als Leistungen vorkommen.",
      "choices": [
        {
          "label": "Die Nachbarin um ihr Zeugnis bitten",
          "result": "",
          "target": "weg-10-0",
          "immediate": true
        },
        {
          "label": "Die Werkstatt durchsuchen",
          "result": "",
          "target": "weg-10-1",
          "immediate": true
        },
        {
          "label": "Die Abrechnung mit der Kundin vergleichen",
          "result": "",
          "target": "weg-10-spur",
          "immediate": true,
          "requires": "weg-1-0"
        }
      ],
      "recalls": {}
    },
    "weg-11-0": {
      "chapter": 15,
      "place": "Nach dem Winter",
      "title": "Mit ihr zum Markt gehen",
      "art": 5,
      "text": "Zwischen euren Ständen liegt wieder die öffentliche Elle. Jetzt bist du diejenige, die einem anderen Menschen ihren Gebrauch zeigen kann.",
      "note": "Kenntnisse wurden in Haushalt und Werkstatt weitergegeben. Der Zugang zu einer formellen Lehre war je nach Ort und Geschlecht verschieden.",
      "choices": [
        {
          "label": "Das Mädchen selbst messen lassen",
          "result": "Sie entdeckt einen schiefen Schnitt, bevor die Kundin bezahlt.",
          "target": "schluss-0"
        },
        {
          "label": "Gemeinsam einen Preis berechnen",
          "result": "Sie versteht, warum ein scheinbar hoher Preis nach Standmiete und Garn kaum etwas übrig lässt.",
          "target": "schluss-0"
        }
      ],
      "recalls": {}
    },
    "weg-11-1": {
      "chapter": 15,
      "place": "Nach dem Winter",
      "title": "Mit ihr Wäsche austragen",
      "art": 5,
      "text": "Berta öffnet die Kammer. Einige neue Tücher tragen das Zeichen eurer Werkstatt. Das Mädchen fragt, wer dafür bezahlt hat.",
      "note": "Kenntnisse wurden in Haushalt und Werkstatt weitergegeben. Der Zugang zu einer formellen Lehre war je nach Ort und Geschlecht verschieden.",
      "choices": [
        {
          "label": "Ihr die Spendenrechnung zeigen",
          "result": "Sie sieht auf einem Blatt, wessen Arbeit im sauberen Tuch steckt.",
          "target": "schluss-1"
        },
        {
          "label": "Sie bei Berta mitgehen lassen",
          "result": "Am Abend kennt sie die Menschen, für die sie künftig am Webstuhl sitzen wird.",
          "target": "schluss-1"
        }
      ],
      "recalls": {}
    },
    "weg-11": {
      "chapter": 15,
      "place": "Oberrhein",
      "title": "Nach dem Winter",
      "art": 5,
      "text": "Ein Jahr nach dem ersten Gang ans Tor steht ein Mädchen in der Webstube. Sie möchte lernen, wie aus einem Faden ein Lebensunterhalt wird. Gertrud lässt dich über ihren ersten Arbeitstag entscheiden.",
      "note": "Kenntnisse wurden in Haushalt und Werkstatt weitergegeben. Der Zugang zu einer formellen Lehre war je nach Ort und Geschlecht verschieden.",
      "choices": [
        {
          "label": "Mit ihr zum Markt gehen",
          "result": "",
          "target": "weg-11-0",
          "immediate": true
        },
        {
          "label": "Mit ihr Wäsche austragen",
          "result": "",
          "target": "weg-11-1",
          "immediate": true
        }
      ],
      "recalls": {
        "weg-2-0:0": "Du trägst die Hälfte des Risikos. Adelheid lässt dir einen eigenen Platz am Verkaufstisch.",
        "weg-2-0:1": "Gertrud bürgt für euch. Sie will jeden Abend erfahren, was ihr eingenommen habt.",
        "weg-2-1:0": "Du ordnest die brauchbaren Stücke und reservierst einen trockenen Stapel für die Nacht.",
        "weg-2-1:1": "Ein alter Fuhrmann nennt dir drei Betten, an denen seit gestern niemand frische Wäsche gebracht hat."
      }
    }
  },
  "endings": {
    "ende-0": {
      "title": "Ein Platz am Markt",
      "text": "Beim nächsten Markt hält das Mädchen die städtische Elle selbst an. Du hast ihr einen Platz am Tisch verschafft. Ob der Handel trägt, entscheidet sich mit jedem neuen Ballen."
    },
    "ende-1": {
      "title": "Das Tuch aus zwei Händen",
      "text": "Gertrud näht ihr Zeichen in die nächste Lieferung. Neben dem Marktstand hat die Werkstatt jetzt eine zweite Aufgabe, denn Berta rechnet weiter mit euren Händen."
    },
    "ende-2": {
      "title": "Der Weg durch die Gassen",
      "text": "Berta kennt dich als diejenige, die blieb, wenn das Feuer im Spital auszugehen drohte. Jetzt kann das Mädchen ihren ersten eigenen Gang durch die Stadt machen."
    },
    "ende-3": {
      "title": "Die offene Kammer",
      "text": "An der Kammer hängt ein Brett mit den vereinbarten Ausgaben. Die Arbeit im Spital hinterlässt etwas, das auch die nächste Helferin verstehen kann."
    }
  },
  "afterword": {
    "kai:0": "Konrad holt das versprochene gute Tuch ab. Gertrud verrechnet den Vorschuss mit dem Stück, das nach dem Schneiden übrig ist.",
    "kai:1": "Konrad bezahlt nur den Stoff, den ihr tatsächlich liefert. Den Preis hattet ihr vereinbart, als der Ballen noch ganz war.",
    "haus:0": "Gertrud hängt Bertas Holzspan an den Webstuhl. Wenn die Nachbarin wieder Stoff braucht, kennt ihr nun ihr Maß.",
    "haus:1": "Berta bringt die kleine Probe gewaschen zurück. Sie taugt jetzt als Muster für die Tücher der nächsten Woche."
  },
  "color": "#28544c",
  "foil": "#eecb91",
  "chapters": 15,
  "endingRouteScene": "weg-2-1",
  "endArt": 5
};
