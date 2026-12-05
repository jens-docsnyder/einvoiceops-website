
export const beBodies: Record<string, string> = {
  'BE-E02': 'law',
  'BE-E16': 'law',
  'BE-E17': 'law',
  'BE-E18': 'law',
  'BE-E19': 'law',
  'BE-E25': 'law',
  'BE-E21': 'law',
  'BE-E24': 'law',
  'BE-E08a': 'law',
  'BE-E08b': 'law',
  'BE-E08c': 'law',
  'BE-E11': 'administration',
};

export const beBodyKeys = ['law', 'administration'];

export const be = {
  flow: 'c',

  meta: {
    title: `Belgium | einvoiceops`,
    description: `Belgium's e-invoicing rules were still changing days before the 1 January 2026 start, and they've changed since. When we find a change, we email the person who looks after the invoicing function it affects.`,
  },

  opening: {
    kickerLinkText: ``,
    kickerRest: ` · Belgium`,
    h1: `Hear about the next change to Belgium's e-invoicing rules from us, not from a rejected invoice.`,
    subline: `Belgium's rules were still changing in the last days before e-invoicing became mandatory on 1 January 2026, and they've changed since. When we find a change that affects one of your invoicing functions, we email the person on your team who looks after it, with what changed for them and where it says so.`,
  },

  proof: {
    headline: `{published} changes we've counted since {since}`,
    headlineSub: `to Belgium's e-invoicing rules`,
    sourcesUnit: `sources`,
    sources: `we read every week`,
    checked: ``,
  },

  boxes: true,

  market: {
    h2: `What we see in Belgian e-invoicing`,
    intro: ``,
    turn: `Turn over`,
    turnBack: `Turn back`,
    cards: [
      {
        id: 1,
        title: `The rules kept moving until days before go-live`,
        front: `Belgium was still changing its e-invoicing rules in the last days of 2025, just before the mandate began on 1 January 2026, so companies had to get ready against rules that hadn't settled.`,
        back: {
          points: [
            `Eight days before go-live, on 24 December 2025, a royal decree on issuing the farmers' purchase note in structured electronic form was published in the gazette (<a href='https://www.ejustice.just.fgov.be/eli/besluit/2025/12/12/2025009711/justel'>ejustice.just.fgov.be</a>)`,
            `Two days before, on 30 December, a law amending the VAT code was published (<a href='https://www.ejustice.just.fgov.be/eli/wet/1969/07/03/1969070305/justel'>ejustice.just.fgov.be</a>)`,
            `And on 31 December, the day before, another royal decree was published, amending royal decree no. 1 on VAT (<a href='https://www.ejustice.just.fgov.be/eli/besluit/1992/12/29/1992003823/justel'>ejustice.just.fgov.be</a>)`,
          ],
        },
      },
      {
        id: '1b',
        title: `We expect the rules to change again`,
        front: {
          ifNone: { from: '2026-01-01' },
          then: `We haven't counted a change to Belgium's rules since go-live yet, but they were still changing in the last days before it.`,
          otherwise: `We've counted {changes@2026-01-01} to Belgium's rules since go-live on 1 January 2026, so we expect more, though we can't tell you when.`,
        },
        back: {
          points: [
            `Seven weeks after go-live, on 20 February 2026, the gazette published a law that changed the e-invoicing rules (<a href='https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&amp;caller=summary&amp;pub_date=2026-02-20&amp;numac=2026001291'>ejustice.just.fgov.be</a>)`,
            `In May, Belgium's tax administration added to its e-invoicing FAQ that an invoice sent to the wrong address is rejected over the network and not booked (<a href='https://efactuur.belgium.be/nl/FAQ'>efactuur.belgium.be</a>)`,
            `Outside our count, two new versions of Peppol's invoice format became mandatory in Belgium in 2026, 3.0.20 on 23 February and 3.0.21 on 17 August, and a new format version is one way an invoice that went through before could stop validating (<a href='https://docs.peppol.eu/poacc/billing/3.0/release-notes/'>docs.peppol.eu</a>)`,
          ],
          then: `We expect further changes to Belgium's rules to arrive.`,
        },
      },
      {
        id: 2,
        title: `Changes come from more than one place`,
        front: `Belgium's rules come from Parliament and the government through the law, published in the gazette in Dutch and French, and from the tax administration, which answers questions on its own site, each on its own calendar.`,
        back: {
          lead: `We've counted {published} changes since {since}, and this is where each of them came from.`,
          points: [
            `{body:law} through Parliament and the government`,
            `{body:administration} from the tax administration`,
          ],
          then: {
            ifNone: { body: 'administration', from: '2026-01-01' },
            then: `All {published@2026-01-01} of the changes since go-live came through the law.`,
            otherwise: `Of the {published@2026-01-01} changes since go-live, {body:law@2026-01-01} came through the law, so anyone watching only the law would have missed {missed:law@2026-01-01} of them.`,
          },
        },
      },
      {
        id: 3,
        title: `A change can fall between the people you rely on`,
        front: `In Belgium your invoices move through the software and providers you chose, and each of them is likely to look after only its own part.`,
        back: {
          points: [
            `Your platform provider, the one that connects you to the Peppol network, is likely to keep that connection current, your software vendor to update its software, your ERP partner or group IT to look after its part and your accountant to know the tax, and it may be nobody's job to check that it all still fits`,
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
    h2: `A real example from February 2026`,
    intro: `On 20 February 2026, seven weeks after go-live, Belgium published a law, and the three rules we count in it took effect that same day. We count it as one change, and it touches three of your invoicing functions at once.`,
    stepLabels: { arrives: `What was published`, lands: `What it means for you`, reaches: `Who would have heard from us` },
    arrives: {
      date: `20 Feb 2026`,
      text: ``,
      source: `Belgian Official Gazette of 20 February 2026: the law in <a href='https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&amp;caller=summary&amp;pub_date=2026-02-20&amp;numac=2026001291'>Dutch</a> and <a href='https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=fr&amp;caller=summary&amp;pub_date=2026-02-20&amp;numac=2026001291'>French</a>, ejustice.just.fgov.be`,
    },
    shows: [],
    closing: {
      title: `Three invoicing functions had something to check`,
      lead: `One change, published on 20 February`,
      chain: [
        `3 rules in it`,
        `Together they affect 3 invoicing functions`,
        `6 work items to check or prepare, one for each rule and function it touches`,
      ],
      then: `A change like this moves who owes what, and you only know your own position has changed if you know the change exists.`,
    },
    grid: [`oim`, `om`, `o`],
    gridPrompt: `3 rules`,
    gridAxisY: `Invoicing functions`,
    gridFor: `What in this rule affects your`,
    gridCaption: `Each filled square is a rule that affects that invoicing function.`,
    countLabel: ``,
    countHead: ``,
    totalLabel: `Total work items`,
    changes: [
      { id: `BE-E08a`, title: `Foreign VAT-registered companies leave the obligation`, parts: [
        { f: `o`, text: `Foreign companies that are VAT-registered in Belgium but have no establishment there are taken out of the obligation, so the law no longer requires you to send an e-invoice to a customer of that kind.` },
        { f: `i`, text: `If you are a foreign company that is VAT-registered in Belgium but has no establishment there, the law no longer requires you to be able to receive e-invoices from your Belgian suppliers.` },
        { f: `m`, text: `Which of your customers are in that group now decides who the obligation covers, so your records of them matter.` },
      ] },
      { id: `BE-E08b`, title: `A carve-out when the recipient can't receive`, parts: [
        { f: `o`, text: `When your customer is technically unable to receive an e-invoice, the law no longer requires you to send one, but an ordinary invoice is still owed. The condition is worded in the law, linked above.` },
        { f: `m`, text: `Whether a customer can technically receive an e-invoice now matters to how you invoice them, so it belongs in what you know about that customer.` },
      ] },
      { id: `BE-E08c`, title: `The format reference follows the European standard`, parts: [
        { f: `o`, text: `The law no longer names the two European standards it used to cite and refers to the European e-invoicing standard under Directive 2014/55/EU instead, so the standard that an agreed alternative invoice format has to meet can move with it.` },
      ] },
    ],
    gridStart: { col: 0, fn: `o` },
    notTouched: `not affected`,
    touched: [],
    untouched: [],
    ofTotal: 3,
    owners: [
      { name: `Outbound invoicing`, line: `3 of 3`, items: 3 },
      { name: `Inbound invoicing`, line: `1 of 3`, items: 1 },
      { name: `Connectivity`, line: `0 of 3`, items: 0 },
      { name: `Tax engine`, line: `0 of 3`, items: 0 },
      { name: `Master data`, line: `2 of 3`, items: 2 },
      { name: `Archiving`, line: `0 of 3`, items: 0 },
    ],
    withheld: ``,
  },

  disclosure: `We read the Belgian law in the tax administration's published copy, not the official gazette, and check it against the gazette's record of which acts amended which articles. That confirms what changed and when, not that every sentence matches the gazette word for word; closing that gap is work, not money.`,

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
      { lead: `Look beyond our sources.`, text: `We read {weekly} of Belgium's sources every week, and we tell you about the changes we find there and nowhere else.` },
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
