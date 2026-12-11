// Die Nachweise stehen in der Reihenfolge der Themen im Spiel.
const nachweise = [
  {
    titel: 'Weidenried am Oberrhein',
    absatz:
      'Weidenried ist eine erfundene Stadt. Gertruds Webstube, die Menschen in der Gasse, ihre Gespräche und der verkaufte Ballen gehören zur Erzählung. Preise, Ellen, Wegzeiten und Öffnungszeiten gelten für dieses Spiel. Auch die beiden Nachrichten und alle Stationen, über die du zu ihren Zeugen gelangst, sind erfunden.',
  },
  {
    titel: 'Wer trägt einen kranken Haushalt?',
    absatz:
      'Am 16. März 1387 ließen Weber in Schaffhausen am Hochrhein einen Vertrag besiegeln. Wurde ein Meister, ein Geselle, dessen Frau oder ein Kind krank, konnte die gemeinsame Kasse unter bestimmten Bedingungen Geld leihen. Wer Haus und Hof in der Stadt besaß, hatte darauf keinen Anspruch. Vogt und Rat hielten die Vereinbarung fest. Wie eine Familie das Geld bekam oder ohne Hilfe auskam, erfahren wir aus dem Vertrag nicht. Er zeigt, worüber Weber fast vierzig Jahre nach unserer Geschichte verhandelten.',
    links: [
      [
        'Vertrag der Weber, Das Stadtrecht von Schaffhausen I (1989), Nr. 128, Abs. 7–10, S. 214–215',
        'https://www.ssrq-sds-fds.ch/online/SH_I_1/index.html#p_214',
      ],
    ],
  },
  {
    titel: 'Ein Brief kommt nach Straßburg',
    absatz:
      '1348 schickte der Kastellan von Chillon Verhörprotokolle nach Straßburg. In seinem Brief an die Stadt schrieb er, Bern habe bereits eine Abschrift erhalten. Das Protokoll vom 15. September nennt Balavignus, einen jüdischen Arzt aus Thonon. Es hält fest, dass er gefoltert wurde. Der Kastellan behandelte die erzwungenen Aussagen als Beweise für die falsche Beschuldigung, Juden hätten Brunnen vergiftet. Wir lesen die Darstellung der Verfolger. Was Balavignus seiner Familie erzählen wollte, ist darin nicht überliefert.',
    befund:
      'Die englische Ausgabe von 1833 bietet eine Auswahl. Anmerkung 198 benennt die deutsche Übersetzung, über die der ursprünglich lateinische Text in diese Ausgabe gelangte.',
    links: [
      [
        'Brief und Verhörprotokoll, in J. F. C. Hecker, The Black Death in the Fourteenth Century, übers. B. G. Babington (1833), Anhang II, S. 181–182',
        'https://github.com/GITenberg/The-Black-Death-in-the-Fourteenth-Century_52413/blob/ba6addc1f9beb035e1e9a3413aedfc271ed07f96/52413-0.txt#L3491-L3536',
      ],
    ],
  },
  {
    titel: 'Wem bleibt das Haus?',
    absatz:
      'Wenige Wochen nach dem Pogrom vom 21. Februar 1349 in Schaffhausen nennt eine Urkunde einen jüdischen Einwohner beim Namen. Valche stellt sich darin als Sohn Davids vor. Am 23. März verzichtete er in Wien zugunsten des österreichischen Kanzlers auf Rechte an Häusern in Schaffhausen. Die Urkunde nennt seinen Vater und seinen Großvater. Sie bezeichnet den Verzicht als freiwillig. Welchen Handlungsspielraum Valche nach der Verfolgung hatte, lässt die Rechtsformel offen.',
    links: [
      [
        'Verzicht Valches, Das Stadtrecht von Schaffhausen I (1989), Nr. 74a, S. 118–119, Original Urk. 735',
        'https://www.ssrq-sds-fds.ch/online/SH_I_1/index.html#p_118',
      ],
    ],
  },
  {
    titel: 'Pest und Verfolgung',
    absatz:
      'In Straßburg wurden am 14. Februar 1349 jüdische Einwohnerinnen und Einwohner ermordet, noch bevor die Pest die Stadt erreichte. Samuel K. Cohn untersucht die Entscheidungen städtischer Amtsträger und anderer Beteiligter an den Verfolgungen. Wer Gewalt anordnete, zuließ oder daran verdiente, ist eine historische Frage mit je nach Ort unterschiedlichen Antworten.',
    links: [
      [
        'Samuel K. Cohn Jr., The Black Death and the Burning of Jews, Past & Present 196 (2007), S. 3–36',
        'https://doi.org/10.1093/pastj/gtm005',
      ],
    ],
  },
  {
    titel: 'Was lässt sich über das Fieber sagen?',
    absatz:
      'An Überresten von Menschen, die zwischen 1348 und 1350 in London starben, konnten Kirsten Bos und ihr Forschungsteam das Erbgut des Pestbakteriums Yersinia pestis nachweisen. Diesen Befund kennen wir heute. In der Gasse sieht deine Figur Peter mit Fieber. Woran er erkrankt ist, bleibt offen.',
    links: [
      [
        'Kirsten I. Bos u. a., A draft genome of Yersinia pestis from victims of the Black Death, Nature 478 (2011), S. 506–510',
        'https://doi.org/10.1038/nature10549',
      ],
    ],
  },
];

export function sources() {
  const inhalt = document.createElement('div');
  inhalt.className = 'quellen';
  for (const eintrag of nachweise) {
    const abschnitt = document.createElement('section');
    const titel = document.createElement('h3');
    titel.textContent = eintrag.titel;
    abschnitt.append(titel);
    for (const text of [eintrag.absatz, eintrag.befund].filter(Boolean)) {
      const absatz = document.createElement('p');
      absatz.textContent = text;
      abschnitt.append(absatz);
    }
    for (const [bezeichnung, url] of eintrag.links || []) {
      const absatz = document.createElement('p');
      const link = document.createElement('a');
      link.href = url;
      link.textContent = bezeichnung;
      absatz.append(link);
      abschnitt.append(absatz);
    }
    inhalt.append(abschnitt);
  }
  return inhalt;
}
