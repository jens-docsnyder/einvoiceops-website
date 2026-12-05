
export const frBodyKeys = ['law', 'afnor', 'tax'];

export const frStandalone = {
  flow: 'c',

  meta: {
    title: `France | einvoiceops`,
    description: `France's e-invoicing rules were still being rewritten weeks before go-live, and we expect them to change again. When we find a change, we email the person who looks after the invoicing function it affects.`,
  },

  opening: {
    kickerLinkText: ``,
    kickerRest: ` · France`,
    h1: `Hear about the next change to France's e-invoicing rules from us, not from a rejected invoice.`,
    subline: `When we find a change that affects one of your invoicing functions, we email the person on your team who looks after it, with what changed for them and where it says so.`,
  },

  proof: {
    headline: `{published} changes we've counted since {since}`,
    headlineSub: `to France's e-invoicing rules`,
    sourcesUnit: `official sources`,
    sources: `we read every week`,
    checked: ``,
  },

  boxes: true,

  market: {
    h2: `What we see in French e-invoicing`,
    intro: ``,
    turn: `Turn over`,
    turnBack: `Turn back`,
    cards: [
      {
        id: 1,
        title: `The rules kept moving until weeks before go-live`,
        front: `France was still rewriting its e-invoicing rules a few weeks before go-live, so companies had to get ready against rules that hadn't settled.`,
        back: {
          points: [
            `Six months before go-live, the finance law gave your platform the job of sending your invoice data to the administration (<a href='https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000053508155'>legifrance.gouv.fr</a>)`,
            `Five weeks before go-live, a decree and an order wrote the required invoice formats into law (<a href='https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000054499487'>the decree</a> and <a href='https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000054499535'>the order</a>, legifrance.gouv.fr)`,
          ],
        },
      },
      {
        id: '1b',
        title: `We expect the rules to change again`,
        front: {
          ifNone: { from: '2026-09-01' },
          then: `We haven't counted a change to France's rules since go-live yet, but Belgium, which went live in January, kept changing its rules well after go-live.`,
          otherwise: `We've counted {changes@2026-09-01} to France's rules since go-live, and Belgium, which went live in January, kept changing its rules well after go-live too.`,
        },
        back: {
          points: [
            `Seven weeks after go-live, Belgium amended its law (<a href='https://www.ejustice.just.fgov.be/cgi/article_body.pl?language=nl&amp;caller=summary&amp;pub_date=2026-02-20&amp;numac=2026001291'>ejustice.just.fgov.be</a>)`,
            `In May, Belgium's tax administration added guidance (<a href='https://efactuur.belgium.be/nl/FAQ'>efactuur.belgium.be</a>)`,
          ],
          then: `We expect changes to France's rules to arrive within months.`,
        },
      },
      {
        id: 2,
        title: `Changes come from more than one place`,
        front: `France's rules come from Parliament and the government through the law, from AFNOR, France's standards body, and from the tax administration, each on its own calendar.`,
        back: {
          lead: `We've counted {published} changes since {since}, and this is where each of them came from.`,
          points: [
            `{body:law} through Parliament and the government`,
            `{body:afnor} from AFNOR`,
            `{body:tax} from the tax administration`,
          ],
          then: `Anyone watching only the law would have missed {missed:law} of them.`,
        },
      },
      {
        id: 3,
        title: `A change can fall between your providers`,
        front: `Your certified platform and your other providers each look after what they supply, but checking that it all still works together is likely left to you.`,
        back: {
          points: [
            `A change from the law, AFNOR or the tax administration can affect your platform and your other providers at the same time`,
            `Each of them is likely to update its own part, and on your side it may be nobody's job to check that it all still fits`,
          ],
        },
      },
    ],
  },

  fanout: {
    show: false,
    topAfter: `changes to France's own e-invoicing rules since {since}`,
    heading: `We've counted {total} changes to France's own e-invoicing rules since {since}`,
    intro: `The July package is among them, and if you open the box for the invoicing function you look after, you'll see how many of them touched it.`,
    openLine: `Open the box for the invoicing function you look after to see which of these changes touched it.`,
    more: `and {n} more`,
    changesOne: `change`,
    changesMany: `changes`,
    sourcesNote: `Most of these changes were published in French law and the tax code, which we read in the official publisher's own text, and the rest came in format standards or from the administration. Each line in a box shows the site it came from.`,
    about: {
      summary: `Two of these changes, from July 2025, were read from copies of AFNOR standards`,
      text: `AFNOR only publishes the edition of a standard that's in force now, so we read the July 2025 editions of two of its format standards from copies downloaded from third-party sites that carry AFNOR's cover notice. We checked them against AFNOR's own catalogue, which lists those editions as since replaced, and one of them against a second independent copy with the same version table. That establishes that the editions existed and what their version tables say, not the authoritative wording of any sentence. Closing that gap takes an AFNOR Editions account and a request for the earlier edition, rather than a sum we can name.`,
    },
  },

  followed: {
    h2: `A real example from July 2026`,
    intro: `On 28 July 2026, five weeks before go-live on 1 September, France published a decree and an order that we count as one change, with 11 rules that affect invoicing.`,
    stepLabels: { arrives: `What was published`, lands: `What it means for you`, reaches: `Who would have heard from us` },
    arrives: {
      date: `28 Jul 2026`,
      text: ``,
      source: `Journal officiel of 28 July 2026: <a href='https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000054499487'>the decree</a> and <a href='https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000054499535'>the order</a>, legifrance.gouv.fr`,
    },
    shows: [],
    closing: {
      title: `Every invoicing function had work to do`,
      lead: `One change, published on 28 July`,
      chain: [
        `11 rules in it`,
        `Each rule affects one or more invoicing functions`,
        `23 work items to check or prepare`,
      ],
      then: `Miss a change like it, and the first sign may be invoices rejected and payments left waiting.`,
    },
    grid: [`oi`, `coi`, `oia`, `om`, `to`, `to`, `to`, `tc`, `m`, `cma`, `c`],
    gridPrompt: `11 rules`,
    gridAxisY: `Invoicing functions`,
    gridFor: `What in this rule affects your`,
    gridCaption: `Each filled square is a rule that affects that invoicing function.`,
    countLabel: ``,
    countHead: ``,
    totalLabel: `Total work items`,
    changes: [
      { id: `FR-E48`, title: `The invoice formats are written into law`, parts: [
        { f: `oi`, text: `The law now lists the formats invoices must travel in, defined in an AFNOR standard with no edition named.` },
      ] },
      { id: `FR-E49`, title: `Standards for connections and use cases`, parts: [
        { f: `c`, text: `A platform must follow an AFNOR standard for any standard connection (API) it offers,` },
        { f: `oi`, text: `and another for each kind of invoicing case it handles,` },
        { f: `coi`, text: `again with no edition named.` },
      ] },
      { id: `FR-E50`, title: `Converting between formats`, parts: [
        { f: `o`, text: `The sending platform converts an invoice into one of the listed formats.` },
        { f: `a`, text: `If the conversion cannot keep every detail, a readable copy of everything in the original must travel with it.` },
        { f: `i`, text: `The receiving platform has the same duty.` },
      ] },
      { id: `FR-E51`, title: `Every invoice number must be unique`, parts: [
        { f: `o`, text: `Your certified platform now has to check that every invoice number is unique.` },
        { f: `m`, text: `A reused number would most likely come from how your own software numbers invoices.` },
      ] },
      { id: `FR-E52`, title: `A new entry in the invoice data`, parts: [
        { f: `t`, text: `Price surcharges for fees and charges join the data a company has to transmit,` },
        { f: `o`, text: `so your invoices have to be able to carry them.` },
      ] },
      { id: `FR-E53`, title: `Two dates moved`, parts: [
        { f: `to`, text: `Two dates in the rules on invoice data move to 1 September 2026 and 1 September 2027, so they now match the mandate's own timetable.` },
      ] },
      { id: `FR-E54`, title: `Sales and payment data redefined`, parts: [
        { f: `to`, text: `The data you report on sales and payments is redefined, with the total amount becoming the total taxable base and the amount collected now reported in euros, while two entries go.` },
      ] },
      { id: `FR-E55`, title: `A fixed timetable for e-reporting`, parts: [
        { f: `t`, text: `E-reporting follows a fixed timetable instead of a minimum frequency, and a period with no transactions needs no report.` },
        { f: `c`, text: `The timetable applies separately to each platform a company uses.` },
      ] },
      { id: `FR-E56`, title: `VAT groups in the directory`, parts: [
        { f: `m`, text: `The central directory must now list the members of a VAT group, and each routing code gets a label.` },
      ] },
      { id: `FR-E57`, title: `Changing platform gets fixed deadlines`, parts: [
        { f: `c`, text: `Moving to a new receiving platform becomes a set procedure, with two working days to tell the old platform and five for it to object.` },
        { f: `m`, text: `The directory is then updated within a set time.` },
        { f: `a`, text: `The signed agreement behind the move is kept for three years.` },
      ] },
      { id: `FR-E58`, title: `Stricter terms for certified platforms`, parts: [
        { f: `c`, text: `Certified platforms face stricter conditions to register and stay certified, including security certification from an accredited body and connection tests with the directory and another platform.` },
      ] },
    ],
    gridStart: { col: 3, fn: `o` },
    notTouched: `not affected`,
    touched: [],
    untouched: [],
    ofTotal: 11,
    owners: [
      { name: `Outbound invoicing`, line: `7 of 11`, items: 7 },
      { name: `Inbound invoicing`, line: `3 of 11`, items: 3 },
      { name: `Connectivity`, line: `4 of 11`, items: 4 },
      { name: `Tax engine`, line: `4 of 11`, items: 4 },
      { name: `Master data`, line: `3 of 11`, items: 3 },
      { name: `Archiving`, line: `2 of 11`, items: 2 },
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
      { lead: `Look beyond our sources.`, text: `We read {weekly} of France's official sources every week, and we tell you about the changes we find there and nowhere else.` },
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
