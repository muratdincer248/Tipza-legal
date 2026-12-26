import type { Dictionary } from './types';

export const de: Dictionary = {
  htmlLang: 'de',
  ogLocale: 'de_DE',

  meta: {
    homeTitle: 'Tipza — Trinkgeld einfach und fair aufteilen',
    homeDescription:
      'Tipza hilft Teams, Trinkgeld fair aufzuteilen: Schicht einsprechen oder eintippen, Methode wählen – gleichmäßig, nach Stunden, Punkten oder Gewichtung.',
    homeOgDescription:
      'Trinkgeld fair und transparent aufteilen: Schicht per Voice-to-Split einsprechen oder eintippen, Methode wählen und die Übersicht mit dem Team teilen.',
  },

  nav: {
    purpose: 'Überblick',
    how: 'So funktioniert’s',
    benefits: 'Vorteile',
    pro: 'Pro',
    faq: 'FAQ',
    contact: 'Kontakt',
    blog: 'Blog',
    menu: 'Menü',
    skipToContent: 'Zum Inhalt springen',
  },

  hero: {
    heading: 'Faires Trinkgeld, kein Streit',
    lead: 'Tipza hilft Service-Teams, Trinkgeld fair und stressfrei aufzuteilen. Schicht einsprechen oder eintippen, Aufteilung wählen – und Tipza zeigt sofort und nachvollziehbar, wer wie viel bekommt.',
    imageAlt: 'Vorschau der Tipza-App',
  },

  purpose: {
    heading: 'Was Tipza ist und warum es Tipza gibt',
    items: [
      {
        image: '/assets/images/Fairness.jpg',
        imageAlt: 'Vier Café-Mitarbeitende in Schürzen unterhalten sich am Tresen, einer hält das Trinkgeldglas',
        heading: 'Faire Aufteilung nach den Regeln deines Teams',
        body: 'Jeder Betrieb ist anders. Wähle eine gleichmäßige Aufteilung, nach Stunden, nach Punkten oder mit eigenen Gewichtungen – so, wie dein Team wirklich arbeitet.',
      },
      {
        image: '/assets/images/Clarity.jpg',
        imageAlt: 'Zwei Servicekräfte sehen sich gemeinsam die Trinkgeldaufteilung auf einem Handy an',
        heading: 'Nachvollziehbare Berechnungen für alle',
        body: 'Tipza zeigt die Eingaben und die endgültigen Anteile, damit alle die Aufteilung auf einen Blick verstehen.',
      },
      {
        image: '/assets/images/Speed.jpg',
        imageAlt: 'Eine Servicekraft schaut bei Feierabend aufs Handy, während ein Kollege die Stühle hochstellt',
        heading: 'In Minuten erledigt, statt lange zu diskutieren',
        body: 'Schicht einsprechen oder von Hand eingeben, Methode wählen, Ergebnis teilen. Weniger Zeit fürs Rechnen, mehr Zeit für den Schichtabschluss.',
      },
    ],
  },

  how: {
    heading: 'So funktioniert Tipza',
    lead: 'Tipza führt dich durch einen einfachen Ablauf, damit der Trinkgeldpool jedes Mal gleich aufgeteilt wird.',
    stepsLabel: 'Schritte: So funktioniert es',
    steps: [
      {
        heading: 'Beträge eingeben',
        body: 'Gib die Höhe des Trinkgeldpools ein (und alle Anpassungen, die dein Team nutzt).',
      },
      {
        heading: 'Datum oder Zeitraum der Schicht wählen',
        body: 'Wähle das Datum oder den Zeitraum, in dem das Trinkgeld angefallen ist. So kannst du Aufteilungen nach Schicht oder Abrechnungszeitraum ordnen und nachverfolgen.',
      },
      {
        heading: 'Teammitglieder hinzufügen',
        body: 'Nimm alle auf, die sich das Trinkgeld der Schicht teilen (z. B. Service, Bar, unterstützende Rollen).',
      },
      {
        heading: 'Prüfen und teilen',
        body: 'Tipza berechnet den Anteil jeder Person und zeigt eine klare Übersicht, die du mit dem Team teilen kannst.',
      },
    ],
    voice: {
      heading: 'Lieber sprechen? Geht auch freihändig.',
      body: 'Tippe auf den runden Sprach-Button in der unteren Leiste und sag Betrag, wer gearbeitet hat, die Stunden und das Datum. Tipza füllt die ersten drei Schritte für dich aus – du prüfst nur noch und teilst.',
      linkLabel: 'Voice-to-Split ansehen',
    },
    note: {
      heading: 'Tipza ist ein Rechner und ein Organisationswerkzeug.',
      body: 'Tipza speichert die Trinkgeldberechnungen, die du eingibst, und sammelt, verwahrt oder verteilt kein Geld. Auszahlung, Lohnabrechnung und steuerliche Pflichten bleiben bei deinem Team und deinem Arbeitgeber.',
    },
  },

  voice: {
    eyebrow: 'Neu · Voice-to-Split',
    heading: 'Schicht einsprechen. Tipza füllt den Split aus.',
    lead: 'Schicht einmal einsprechen, dann den ausgefüllten Split prüfen.',
    features: [
      {
        heading: 'Ein Tipp zum Sprechen',
        body: 'Sprach-Button antippen zum Starten und Stoppen.',
      },
      {
        heading: 'Einsprechen und ausfüllen',
        body: 'Betrag, Team, Stunden und Datum ansagen.',
      },
      {
        heading: 'Per Sprache korrigieren',
        body: 'Stunden oder Team ändern, ohne zu tippen.',
      },
      {
        heading: 'Du behältst die Kontrolle',
        body: 'Jede Zahl prüfen, dann zum Bestätigen wischen.',
      },
    ],
    stepsLabel: 'Schritte der Voice-to-Split-Demo',
    steps: ['Sprechen', 'Ausfüllen', 'Korrigieren', 'Bestätigen'],
    play: 'Demo abspielen',
    pause: 'Demo pausieren',
    packaging: ['3 kostenlose Sprach-Splits', 'Unbegrenzt mit Pro', 'DE · EN · ES · TR'],
    demo: {
      label:
        'Animierte Demo: Eine Schichtleitung sagt „340 Euro Trinkgeld heute Abend. Alex hat 8 Stunden gearbeitet, Maya 6, Sam 4.“ Tipza füllt den Bildschirm „Neuer Split“ mit den zugeordneten Teammitgliedern und ihren Stunden aus. Eine gesprochene Korrektur setzt Maya auf 6,5 Stunden und fügt Lukas mit 3 Stunden hinzu, bevor der Split bestätigt wird.',
      youSay: 'Du sagst',
      followUpLabel: 'Korrektur',
      prompt: '340 Euro Trinkgeld heute Abend. Alex hat 8 Stunden gearbeitet, Maya 6, Sam 4.',
      followUp: 'Maya auf 6,5 Stunden und Lukas mit 3 Stunden dazu',
      approved: 'Bestätigt',
      screenTitle: 'Neuer Split',
      date: 'Heute',
      team: 'Teammitglieder',
      hoursHint: 'Arbeitsstunden für jedes Teammitglied hinzufügen.',
      swipe: 'Zum Bestätigen wischen',
    },
  },

  benefits: {
    heading: 'Die Vorteile von Tipza',
    lead: 'Tipza hilft Teams, Missverständnisse zu vermeiden und Trinkgeld einheitlich aufzuteilen – auch wenn Besetzung und Schichten wechseln.',
    listLabel: 'Vorteile',
    items: [
      {
        image: '/assets/images/Less-conflict.png',
        imageAlt: 'Weniger Konflikte',
        heading: 'Weniger Konflikte',
        body: 'Klare Eingaben und klare Ergebnisse bedeuten weniger „Wer hat was bekommen?“-Gespräche.',
      },
      {
        image: '/assets/images/Consistent.png',
        imageAlt: 'Einheitlich über alle Schichten',
        heading: 'Einheitlich über alle Schichten',
        body: 'Nutze jeden Abend dieselbe Methode – oder wechsle sie, wenn die Situation es verlangt.',
      },
      {
        image: '/assets/images/Team-ready-sharing.png',
        imageAlt: 'Zum Teilen im Team gemacht',
        heading: 'Zum Teilen im Team gemacht',
        body: 'Teile eine einfache Übersicht, damit alle dieselben Zahlen sehen.',
      },
    ],
  },

  pro: {
    badgeAlt: 'Tipza Pro',
    heading: 'Auf Pro upgraden',
    lead: 'Ideal für größere Teams und häufiges Tip Pooling – mehr Kontrolle, mehr Klarheit, weniger Reibung.',
    benefits: [
      'Unbegrenzt viele Teammitglieder',
      'Unbegrenzte Sprach-Splits',
      'Detaillierte Statistiken',
      'Priorisierter Support',
    ],
    voiceNote: 'Free-Konten enthalten 3 Sprach-Splits zum Ausprobieren.',
  },

  faq: {
    heading: 'FAQ',
    lead: 'Kurze, klare Antworten dazu, wie Tipza funktioniert.',
    items: [
      {
        question: 'Was ist der Hauptzweck von Tipza?',
        answer:
          'Tipza hilft Service-Teams, <strong>Trinkgeld fair und einheitlich aufzuteilen</strong>. Gesamtbetrag eingeben, Methode wählen – und jede Person erhält eine klare Übersicht.',
      },
      {
        question: 'Wie berechnet Tipza eine „faire“ Aufteilung?',
        answer:
          'Was fair ist, hängt von den Regeln deines Teams ab. Tipza unterstützt gleichmäßige Aufteilung, Stunden, Punkte und eigene Gewichtungen – und wendet die gewählte Methode jedes Mal gleich an.',
      },
      {
        question: 'Übernimmt Tipza Zahlungen oder überweist Geld?',
        answer:
          'Nein. Tipza ist ein Rechner und eine Dokumentation. Die App zeigt die Aufteilung – die Auszahlung erfolgt außerhalb der App nach dem Ablauf in deinem Betrieb.',
      },
      {
        question: 'Kann ich die Ergebnisse mit meinem Team teilen?',
        answer:
          'Ja. Nach der Berechnung kannst du die Übersicht teilen, damit alle dieselben Zahlen sehen.',
      },
      {
        question: 'Warum nutzt Tipza die Anmeldung mit Google und Apple?',
        answer:
          'Damit meldest du dich schnell an und deine Daten stehen auf allen Geräten bereit. Tipza fragt nur die Daten ab, die für die Anmeldung und grundlegende Profilinformationen nötig sind.',
      },
      {
        question: 'Wie funktioniert Voice-to-Split?',
        answer:
          'Tippe auf den runden Sprach-Button rechts in der unteren Leiste und sprich deine Schicht ganz natürlich ein: das Trinkgeld insgesamt, wer gearbeitet hat, Stunden oder Gewichtungen und das Datum. Tipza füllt den Bildschirm <strong>Neuer Split</strong> aus und ordnet die Namen deinen bestehenden Teammitgliedern zu. Tipza antwortet nicht per Sprache: Du prüfst alles, korrigierst bei Bedarf kurz per Sprache (Betrag ändern, Stunden anpassen, jemanden hinzufügen oder entfernen) und wischst zum Bestätigen. Voice-to-Split funktioniert auf Deutsch, Englisch, Spanisch und Türkisch.',
      },
      {
        question: 'Was ist Tipza Pro?',
        answer:
          'Tipza Pro ist die erweiterte Version mit <strong>unbegrenzt vielen Teammitgliedern</strong>, <strong>unbegrenzten Sprach-Splits</strong>, <strong>detaillierten Statistiken und Berichten</strong> (Entwicklungen, Schichtvergleiche, Monatsvergleiche) und <strong>priorisiertem Support</strong>. Du kannst direkt in der App upgraden.',
      },
      {
        question: 'Wie funktionieren die Pro-Auswertungen in der App?',
        answer:
          'Mit Pro erhältst du in der App einen eigenen Bereich <strong>Auswertungen</strong>. Wähle einen Zeitraum (z. B. 30 Tage, 3 Monate oder 12 Monate) und sieh eine <strong>Übersicht</strong> über das insgesamt verteilte Trinkgeld, die geleisteten Stunden und das Trinkgeld pro Stunde – inklusive Vergleich zum Vormonat. Du kannst <strong>Entwicklungen pro Monat</strong> ansehen, die Verteilung im <strong>Team</strong> nachvollziehen und <strong>Schichtarten</strong> vergleichen (z. B. Früh, Abend oder Wochenende), wenn du deinen Aufteilungen optionale Schicht-Tags hinzufügst. Pro zeigt außerdem kurze <strong>Hinweise und Empfehlungen</strong>, damit du Muster erkennst und dich verbessern kannst.',
      },
    ],
  },

  downloadCta: {
    heading: 'Jetzt fair aufteilen',
    body: 'Lade Tipza herunter und mache die Trinkgeldaufteilung für dein Team einfach, fair und stressfrei.',
  },

  appDownload: {
    qrScanLabel: 'Scannen, um Tipza zu laden',
    storeBadgesLabel: 'Oder direkt im App Store laden',
  },

  downloadPage: {
    title: 'Tipza herunterladen',
    heading: 'Tipza herunterladen',
    body: 'Scanne den Code mit der Handy-Kamera, um Tipza zu laden, oder wähle deinen App Store.',
    homeCta: 'Zurück zu tipza.app',
  },

  contact: {
    heading: 'Kontakt',
    lead: 'Wende dich an unser Support-Team oder lies unsere Datenschutzerklärung und Nutzungsbedingungen.',
    cardsLabel: 'Kontaktmöglichkeiten',
    privacy: { heading: 'Datenschutz', body: 'Unsere Datenschutzerklärung und unser Umgang mit Daten' },
    terms: { heading: 'Nutzungsbedingungen', body: 'Bedingungen für die Nutzung von Tipza' },
    accountDeletion: {
      heading: 'Konto und Daten löschen',
      body: 'So löschst du dein Konto und deine Daten',
    },
    contactForm: { heading: 'Kontaktformular', body: 'Schreib uns direkt über die Website' },
    impressum: { heading: 'Impressum', body: 'Anbieterkennzeichnung nach § 5 DDG' },
    supportEmail: { heading: 'Support-E-Mail' },
  },

  contactPage: {
    title: 'Kontakt – Tipza',
    heading: 'Kontakt',
    description:
      'Schreib dem Tipza-Team eine Nachricht zur App, zu deinem Konto oder zu dieser Website.',
    lead: 'Fragen zur App, zu deinem Konto oder zu dieser Website? Schreib uns eine Nachricht – wir antworten dir per E-Mail.',
    nameLabel: 'Name',
    emailLabel: 'E-Mail',
    subjectLabel: 'Betreff',
    messageLabel: 'Nachricht',
    submit: 'Nachricht senden',
    sending: 'Wird gesendet…',
    privacyNoticeBefore:
      'Wir verwenden deine Angaben nur, um deine Nachricht zu beantworten, und löschen sie, sobald dein Anliegen erledigt ist. Mehr dazu in unserer ',
    privacyNoticeLink: 'Datenschutzerklärung',
    privacyNoticeAfter: '.',
    sent: 'Danke! Deine Nachricht wurde gesendet. Wir antworten dir per E-Mail.',
    invalid: 'Bitte fülle alle Felder aus und prüfe deine E-Mail-Adresse.',
    failed:
      'Deine Nachricht konnte nicht gesendet werden. Bitte versuch es erneut oder schreib uns direkt an',
  },

  footer: {
    fineprint:
      'Tipza. Tipza hilft Teams, Trinkgeld transparent zu berechnen und zu teilen. Tipza ersetzt keine betrieblichen Regelungen – halte dich immer an die Vorgaben vor Ort und die Richtlinien deines Arbeitgebers.',
    privacy: 'Datenschutz',
    terms: 'Nutzungsbedingungen',
    accountDeletion: 'Konto löschen',
    contact: 'Kontakt',
    impressum: 'Impressum',
    productHeading: 'Produkt',
    resourcesHeading: 'Ressourcen',
    legalHeading: 'Rechtliches',
    navLabel: 'Fußzeile',
  },

  blog: {
    meta: {
      indexTitle: 'Trinkgeld aufteilen: Ratgeber und Praxiswissen — Tipza Blog',
      indexDescription:
        'Praxisnahe Beiträge zum faireren Aufteilen von Trinkgeld: Methoden, Rechenbeispiele, die Regeln in Deutschland und Europa – und wie es ohne Diskussionen läuft.',
      categoryTitleSuffix: 'Tipza Blog',
      pageSuffix: 'Seite',
    },

    heading: 'Tipza Blog',
    lead: 'Praxisnahe Beiträge zum Aufteilen von Trinkgeld – die Methoden, die Teams wirklich nutzen, die Regeln in Deutschland und Europa und die Routinen, die eine Schichtübergabe kurz halten.',
    empty: 'Die ersten Beiträge entstehen gerade. Bis dahin findest du englische Artikel.',

    featuredLabel: 'Empfohlen',
    topicsLabel: 'Nach Thema stöbern',
    otherTopicsLabel: 'Weitere Themen',
    allTopics: 'Alle Themen',
    allArticles: 'Alle Artikel',
    articlesLabel: 'Artikel',

    byPrefix: 'Von',
    updatedPrefix: 'Aktualisiert am',
    minRead: 'Min. Lesezeit',

    tocLabel: 'Auf dieser Seite',
    sourcesLabel: 'Quellen',
    accessedLabel: 'Abgerufen am',
    breadcrumbLabel: 'Brotkrumennavigation',
    home: 'Startseite',

    relatedLabel: 'Weiterlesen',

    teaser: {
      heading: 'Aus dem Tipza Blog',
      lead: 'Praxisnahe Anleitungen zum fairen Aufteilen von Trinkgeld: welche Methoden Teams nutzen, welche Regeln gelten und Rechenbeispiele zum Übernehmen.',
      cta: 'Zum Blog',
    },

    productCta: {
      heading: 'Die Methode in die Praxis bringen',
      body: 'Tipza wendet die gewählte Regel an, zeigt jeden Rechenschritt und gibt dem Team eine Übersicht, die es nachprüfen kann.',
      cta: 'Tipza holen',
    },

    pagination: {
      label: 'Seitennavigation',
      previous: 'Neuere Artikel',
      next: 'Ältere Artikel',
    },

    feedback: {
      question: 'War dieser Artikel hilfreich?',
      yes: 'Ja',
      no: 'Nein',
      followUp: 'Was hat gefehlt?',
      reasons: {
        'not-what-i-searched': 'Nicht das, was ich gesucht habe',
        'too-general': 'Zu allgemein',
        'something-wrong': 'Da stimmt etwas nicht',
        'hard-to-follow': 'Schwer nachvollziehbar',
      },
      skip: 'Überspringen',
      thanks: 'Danke – notiert.',
    },
  },

  blocks: {
    supported: 'Ja',
    notSupported: 'Nein',
    answerLabel: 'Kurz gesagt',
    takeawaysLabel: 'Das Wichtigste in Kürze',
    copyLinkLabel: 'Link zu diesem Abschnitt kopieren',
    linkCopied: 'Kopiert',
  },

  languageSwitcher: {
    label: 'Sprache wechseln',
    currentSuffix: 'aktuelle Sprache',
    notTranslated: 'in dieser Sprache nicht verfügbar',
  },

  legal: {
    lastUpdatedLabel: 'Zuletzt aktualisiert',
  },

  notFound: {
    title: 'Seite nicht gefunden — Tipza',
    heading: 'Seite nicht gefunden',
    body: 'Die gesuchte Seite existiert nicht oder wurde verschoben.',
    cta: 'Zurück zur Startseite',
  },
};
