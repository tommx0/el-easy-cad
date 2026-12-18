import type { Texte } from '../texte'

export const community: Texte['community'] = {
  hinweis: {
    ausgabe: 'Non-commercial use.',
    stempel: 'NON-COMMERCIAL',
    unterstuetzer: 'Official supporter of the project – {stufe} · {name}.',
    kopfzeileNichtKommerziell: 'Non-commercial use',
    kopfzeileUnterstuetzer: 'Official supporter – {stufe}',
    kopfzeileTitel: 'Show licence',
    herkunft: 'This drawing was started under non-commercial use.',
    ifc: 'non-commercial use',
  },
  start: {
    titel: 'Non-commercial use',
    kostenlos:
      'el.esy.CAD Community is free for non-commercial use – with all features and no time ' +
      'limit. Printouts, PDFs and exports carry the note “Non-commercial use”.',
    gewerblich: 'The licence does not permit business or professional use.',
    freizeit:
      'el.esy.CAD Community is a spare-time project and still in development. I work on it ' +
      'alongside my job and cannot promise to keep maintaining it, to fix bugs or to answer ' +
      'issues – updates may come irregularly or stop altogether.',
    anleitung:
      'Please read the user manual before you start (Help › User manual{kuerzel}) – some ' +
      'workflows and parts of the user interface still have rough edges.',
    pruefen:
      'All results – plans, lists, cable lengths, distribution board diagrams – are ' +
      'suggestions. Before use, have them checked by a person who is professionally qualified ' +
      'and authorised to do so; for electrical installations, by a qualified electrician. ' +
      'Responsibility for the planning and for compliance with the recognised rules of ' +
      'technology, in particular DIN VDE, remains with the user.',
    haftung:
      'The program is provided free of charge and without any warranty. The licensor is liable ' +
      'only for intent and gross negligence. Liability for injury to life, body or health, for ' +
      'fraudulently concealed defects and under the German Product Liability Act ' +
      '(Produkthaftungsgesetz) remains unaffected. There is no entitlement to updates, support ' +
      'or further development, including for supporters.',
    abgelaufen:
      'Your licence expired on {datum}. Until you have a new licence, non-commercial use ' +
      'applies again.',
    ungueltig:
      'The stored licence file is invalid. Until you have a valid licence, non-commercial use ' +
      'applies.',
    lizenzEinspielen: 'Install licence…',
    verstanden: 'Got it',
  },
  lizenz: {
    nichtKommerziell: 'Non-commercial use.',
    kommerziell: 'Licence – commercial use permitted.',
    unterstuetzerOhneKommerz: 'Licence – non-commercial use.',
    abgelaufen: 'Licence expired – non-commercial use.',
    ungueltig: 'Licence file invalid – non-commercial use.',
    stufe: 'Supporter tier',
    kommerzielleNutzung: 'Commercial use',
    erlaubt: 'permitted',
    nichtErlaubt: 'not permitted',
  },
  lizenztext: {
    knopf: 'Licence text…',
    titel: 'Licence of the Community edition',
    hinweis:
      'el.esy.CAD Community is licensed under the PolyForm Noncommercial License 1.0.0. The ' +
      'licence text below is binding.',
  },
  update: {
    frageTitel: 'Check for updates',
    frage: 'Should el.esy.CAD Community check on GitHub whether a newer version is available?',
    hinweisGithub:
      'To do so, the program sends a request to GitHub (api.github.com). GitHub learns your IP ' +
      'address and the time of the request; no projects or settings are transmitted.',
    merken: 'Remember my answer (can be changed in the settings under “Licence”)',
    suchen: 'Check',
    nichtSuchen: 'Do not check',
    sucht: 'Checking GitHub …',
    gefundenTitel: 'Update available',
    gefunden: '{name} is available on GitHub. You are using {aktuell}.',
    releaseOeffnen: 'Open release',
    aktuellTitel: 'No update available',
    aktuell: 'You are using the latest version ({aktuell}).',
    fehlerTitel: 'Check failed',
    fehler:
      'GitHub could not be reached or did not respond as expected ({grund}). You can also find ' +
      'new versions directly on the project page:',
    einstellungTitel: 'Updates',
    einstellung: 'At program start',
    einstellungFragen: 'ask whether to check for updates',
    einstellungImmer: 'always check, without asking',
    einstellungNie: 'never check',
    einstellungJetzt: 'Check now…',
  },
  unterstuetzen: {
    chip: 'Support',
    chipTitel: 'Why and how you can support this project',
    titel: 'Support el.esy.CAD',
    untertitel: 'Free for you – made possible by many hours of spare time.',
    einleitung:
      'I develop el.esy.CAD Community alongside my job and provide it free of charge: no ads, no ' +
      'subscription and no collecting of your data. If the program saves you time or you simply ' +
      'enjoy using it, you can give something back with an amount of your choice. It helps me to ' +
      'cover the costs and keep working on it. Thank you! – Thomas',
    warumTitel: 'Why support open source projects?',
    aufwandTitel: 'Free of charge does not mean effortless',
    aufwand:
      'Behind free software there are often individuals who write code, test, document and answer ' +
      'questions in the evenings and at weekends – mostly unpaid.',
    fundamentTitel: 'Almost all software builds on it',
    fundament:
      'This program, too, would not exist without many free libraries. Supporting open source ' +
      'strengthens the common foundation that everyone uses.',
    pflegeTitel: 'Maintenance takes staying power',
    pflege:
      'Many projects go dormant because time and money run out. Even small contributions from ' +
      'many people help to get bugs fixed and security gaps closed.',
    offenTitel: 'Open source code benefits everyone',
    offen:
      'Anyone can see how a program works, learn from it and check what happens to their data. ' +
      'The source code of this edition is openly available on GitHub, too.',
    wissenTitel: 'Good to know',
    wissen:
      'Support is voluntary, one-time or monthly. It does not unlock anything: you have all ' +
      'features without it. It does not permit commercial use and does not entitle you to support ' +
      'or updates.',
    ohneGeldTitel: 'You can help without money, too',
    ohneGeld: 'Tell others about it, or lend a hand on GitHub:',
    stern: 'Give it a star',
    melden: 'Report a bug or suggest an idea',
    knopf: 'Sponsor on GitHub',
    browser:
      '“Sponsor on GitHub” opens github.com/sponsors/tommx0 in your browser. You need a GitHub ' +
      'account for this; the program itself does not transmit anything.',
  },
  ueber: {
    fassung: 'Community edition',
    lizenz: 'Source code under PolyForm Noncommercial 1.0.0: free for any non-commercial use.',
    keineDaten:
      'The program does not transmit any data: projects and settings stay on your computer, ' +
      'with no telemetry and no analytics. Only if you allow it does it ask GitHub for a newer ' +
      'version.',
  },
}
