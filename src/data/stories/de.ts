
export const deBodies: Record<string, string> = {
  'DE-E50': 'ministry',
  'DE-E27': 'law',
  'DE-E28': 'law',
  'DE-E29': 'kosit',
  'DE-E30': 'kosit',
  'DE-E51': 'law',
  'DE-E31': 'ferd',
  'DE-E32': 'ministry',
  'DE-E52': 'law',
  'DE-E33': 'ferd',
  'DE-E34': 'kosit',
  'DE-E35': 'law',
  'DE-E53': 'law',
  'DE-E54': 'law',
  'DE-E55': 'law',
  'DE-E38': 'kosit',
  'DE-E39': 'ferd',
  'DE-E40': 'kosit',
  'DE-E59': 'ministry',
  'DE-E41': 'ministry',
  'DE-E42': 'ferd',
  'DE-E48': 'kosit',
  'DE-E44': 'kosit',
  'DE-E46': 'ministry',
  'DE-E47': 'ferd',
  'DE-E49': 'ferd',
  'DE-E67': 'kosit',
};

export const deBodyKeys = ['law', 'ministry', 'kosit', 'ferd'];

export const de = {
  flow: 'c',

  meta: {
    title: `Germany | einvoiceops`,
    description: `Germany's e-invoicing rules have kept changing since receiving e-invoices became mandatory in January 2025. When we find a change, we email the person who looks after the invoicing function it affects.`,
  },

  opening: {
    kickerLinkText: ``,
    kickerRest: ` · Germany`,
    h1: {
      from: '2027-01-01',
      coming: `Hear about changes to Germany's e-invoicing rules from us before you have to send e-invoices, not from a rejected invoice.`,
      here: `Hear about the next change to Germany's e-invoicing rules from us, not from a rejected invoice.`,
    },
    subline: `The rules have kept changing since receiving e-invoices became mandatory in January 2025. When we find a change that affects one of your invoicing functions, we email the person on your team who looks after it, with what changed for them and where it says so.`,
  },

  proof: {
    headline: `{published} changes we've counted since {since}`,
    headlineSub: `to Germany's e-invoicing rules`,
    sourcesUnit: `sources`,
    sources: `we read every week`,
    checked: ``,
  },

  boxes: true,

  market: {
    h2: `What we see in German e-invoicing`,
    intro: ``,
    turn: `Turn over`,
    turnBack: `Turn back`,
    cards: [
      {
        id: 1,
        title: `The rules kept moving until weeks before January 2025`,
        front: `Germany was still changing its e-invoicing rules in late 2024, weeks before receiving e-invoices became mandatory on 1 January 2025, so companies had to get ready against rules that hadn't settled.`,
        back: {
          points: [
            `Eleven weeks before, on 15 October 2024, the finance ministry issued its letter on e-invoicing (<a href='https://www.bstbl.de/inhalt/ivz-nr-I_2024_018.htm'>bstbl.de</a>)`,
            `27 days before, on 5 December 2024, the Jahressteuergesetz 2024 changed four rules for e-invoicing (<a href='https://www.recht.bund.de/bgbl/1/2024/387/VO.html'>recht.bund.de</a>)`,
          ],
        },
      },
      {
        id: '1b',
        title: `The rules kept changing after January 2025`,
        front: {
          from: '2027-01-01',
          coming: `We've counted {published@2025-01-01} changes to Germany's rules since January 2025, and the dates for issuing e-invoices are still ahead, by turnover, from 1 January 2027 above €800,000 of prior-year total turnover and from 1 January 2028 for the rest.`,
          here: `We've counted {published@2025-01-01} changes to Germany's rules since January 2025, and the duty to issue applies by turnover, from 1 January 2027 above €800,000 of prior-year total turnover and from 1 January 2028 for the rest.`,
        },
        back: {
          points: [
            `Eleven months after, on 4 December 2025, FeRD released ZUGFeRD 2.4, a new version of the format (<a href='https://fnfe-mpe.org/wp-content/uploads/2025/12/2025-12-04_ZUGFeRD_2.4_Factur-X_1.08_Meldung_DE.pdf'>fnfe-mpe.org</a>)`,
            `Twenty months after, on 2 September 2026, KoSIT released new XRechnung checks, with four more that start as warnings and are to be raised later (<a href='https://github.com/itplr-kosit/xrechnung-schematron/releases/tag/v2.6.0'>github.com</a>)`,
          ],
        },
      },
      {
        id: 2,
        title: `Changes come from more than one place`,
        front: `Germany's rules come from Parliament through the law, from the finance ministry's letters and its FAQ, and from KoSIT and FeRD, the bodies behind XRechnung and ZUGFeRD, Germany's two accepted formats, each on its own calendar.`,
        back: {
          lead: `We've counted {published} changes since {since}, and this is where each of them came from.`,
          points: [
            `{body:law} through the law`,
            `{body:ministry} from the finance ministry`,
            `{body:kosit} from KoSIT, for XRechnung`,
            `{body:ferd} from FeRD, for ZUGFeRD`,
          ],
          then: {
            ifNone: { body: 'law', from: '2025-01-01' },
            then: `None of the {published@2025-01-01} changes since January 2025 came through the law, so anyone watching only the law would have missed all of them.`,
            otherwise: `{body:law@2025-01-01} of the {published@2025-01-01} changes since January 2025 came through the law, so anyone watching only the law would have missed {missed:law@2025-01-01} of them.`,
          },
        },
      },
      {
        id: 3,
        title: `A change can fall between the people you rely on`,
        front: `In Germany your invoices move through the software and partners you chose, on whatever route you agree with each customer and supplier, and each of them looks after its own part.`,
        back: {
          points: [
            `Your software vendor is likely to update its software, your ERP partner to look after its part and your tax advisor to know the tax, and it may be nobody's job to check that it all still fits`,
          ],
          then: `So checking that a change has reached all of it is likely left to you.`,
        },
      },
    ],
  },

  fanout: {
    show: false,
  },

  followed: {
    h2: `A real example from September 2026`,
    intro: `On 2 September 2026, KoSIT released new checks for XRechnung, one of Germany's two accepted e-invoice formats, so an invoice that passed validation in spring can fail now. We count it as one change, and it affects three of your invoicing functions at once.`,
    stepLabels: { arrives: `What was published`, lands: `What it means for you`, reaches: `Who would have heard from us` },
    arrives: {
      date: `2 Sep 2026`,
      text: ``,
      source: `KoSIT's XRechnung release of 2 September 2026: <a href='https://github.com/itplr-kosit/xrechnung-schematron/releases/tag/v2.6.0'>the release page</a>, github.com`,
    },
    shows: [],
    closing: {
      title: `Three invoicing functions had work to do`,
      lead: `One change, released on 2 September`,
      chain: [
        `1 rule in it`,
        `It affects 3 invoicing functions`,
        `3 work items to check or prepare`,
      ],
      then: `Miss a change like it, and the first sign may be an invoice your customer rejects and a payment left waiting.`,
    },
    grid: [`oic`],
    gridPrompt: `1 rule`,
    gridAxisY: `Invoicing functions`,
    gridFor: `What in this rule affects your`,
    gridCaption: `Each filled square is a rule that affects that invoicing function.`,
    countLabel: ``,
    countHead: ``,
    totalLabel: `Total work items`,
    changes: [
      { id: `DE-E67`, title: `New XRechnung checks`, parts: [
        { f: `o`, text: `A temporary check, BR-TMP-2, is now fatal, so an invoice you send that breaks it now fails the check and can be rejected, where in spring it would have passed.` },
        { f: `i`, text: `Invoices you receive are checked the same way, so one that breaks it now fails too, and four more temporary rules arrive as warnings, to be raised later.` },
        { f: `c`, text: `The release moves to Peppol BIS Billing 3.0.21.` },
      ] },
    ],
    gridStart: { col: 0, fn: `o` },
    panelBeside: true,
    notTouched: `not affected`,
    touched: [],
    untouched: [],
    ofTotal: 1,
    owners: [
      { name: `Outbound invoicing`, line: `1 of 1`, items: 1 },
      { name: `Inbound invoicing`, line: `1 of 1`, items: 1 },
      { name: `Connectivity`, line: `1 of 1`, items: 1 },
      { name: `Tax engine`, line: `0 of 1`, items: 0 },
      { name: `Master data`, line: `0 of 1`, items: 0 },
      { name: `Archiving`, line: `0 of 1`, items: 0 },
    ],
    withheld: ``,
  },

  onboarding: {
    h2: `We keep your invoicing teams up to date. Free onboarding, then €450 a month.`,
    intro: ``,
    steps: [
      { label: ``, text: `After your first message, we send you a form, about an hour's work, where you tell us who looks after each of your invoicing functions.` },
      { label: ``, text: `We then have a short call with whoever signs off on your side, so they know what each person will hear from us and what we don't do.` },
      { label: ``, text: `When we find a change, each person it affects hears from us what to check or prepare, and where it says so. We keep a record of each change we find and who we sent it to, so it never rests on one person remembering.` },
    ],
    cta: `Get started`,
  },

  limits: {
    h2: `What we don't do`,
    lines: [
      { lead: `Give legal or tax advice.`, text: `What we send is our reading of what a change means for your invoicing, with the source beside it so you can check it.` },
      { lead: `Look beyond our sources.`, text: `We read {weekly} of Germany's sources every week, and we tell you about the changes we find there and nowhere else.` },
      { lead: `Decide for you.`, text: `What to do about a change, and when, stays with you and the people who look after your invoicing.` },
    ],
  },

  contact: {
    h2: `Get started, or tell us how you keep up today`,
    name: `Name and company`,
    email: `Email`,
    message: `Your message`,
    send: `Send message`,
    mailto: `jens@einvoiceops.eu`,
    hint: `Tell us who looks after your invoicing today, and whether that's one person, several, or a team for each function.`,
    person: {
      name: `Jens Anttila`,
      email: `jens@einvoiceops.eu`,
      photo: `/jens-anttila.jpg`,
      linkedin: `https://www.linkedin.com/in/jens-anttila/`,
    },
    done: `Thank you, your message is sent. You will get an answer by email.`,
  },
};
