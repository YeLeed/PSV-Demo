/*
 * Single source of per-customer data for the PSV Test Drive. The site is English only.
 * All supporters, orders and figures are made up; mock dates hang off an assumed demo day of Wed 9 Dec 2026.
 */
window.DEMO_CONFIG = {
  appId: 'aekxbbia',
  region: 'eu',
  apiBase: '',
  storagePrefix: 'psv',
  brand: {
    name: 'PSV',
    assistantName: 'Fin',
    logo: 'https://www.psv.nl/upload/555ded0f-e958-4d10-963d-7936031222cd_PSV_logo_color.svg',
    accountArea: 'Mijn PSV',
    footerNote: 'Demo environment built for PSV, not the real psv.nl. Every supporter, order and figure on this site is made up.'
  },
  languages: [ { code: 'en', label: 'EN', intercomLocale: 'en' } ],
  defaultLanguage: 'en',
  nav: [
    { label: 'Media' },
    { label: 'PSV Play' },
    { label: 'Match Center' },
    { label: 'Teams' },
    { label: 'Ticketinfo', href: 'index.html', active: 'faq' },
    { label: 'Fanstore' },
    { label: 'Contact' }
  ],
  strings: {
    en: {
      pageTitleFaq: 'PSV Fandesk',
      pageTitleAccount: 'Mijn PSV',
      login: 'Log in',
      logout: 'Log out',
      ask: 'Ask',
      heroTitle: 'Fandesk',
      heroLede: 'Tickets, away matches, memberships and the FANstore. Find the answer here, or ask our assistant anything.',
      heroNote: 'The assistant answers 24/7, also on match day.',
      searchPlaceholder: 'Ask a question, e.g. when do tickets go on sale?',
      explore: 'Topics',
      cantFind: 'Not covered here?',
      cantFindBody: 'Ask the assistant. Logged in to Mijn PSV, it can check your membership, season card and FANstore orders.',
      signInTitle: 'Log in to Mijn PSV',
      signInIntro: 'Normally you log in with your Mijn PSV account. For the demo, choose a supporter.',
      signInFoot: 'Real supporters log in with their own Mijn PSV account.',
      cancel: 'Cancel',
      welcome: 'Hi {name}, welcome to Mijn PSV',
      yourDetails: 'Your membership',
      recentActivity: 'Your cards and orders',
      quickActions: 'What would you like to do?',
      askAssistant: 'Ask the Fandesk',
      askAssistantSub: 'Tickets, away matches, orders and your membership',
      askAboutThis: 'Ask about this',
      noActivity: 'Nothing here yet.',
      breadcrumbHome: 'Home',
      breadcrumbHelp: 'Fandesk'
    }
  },
  faq: [
    {
      section: 'Tickets',
      items: [
        {
          q: 'When do tickets for the next home match go on sale?',
          a: 'Sales open in phases. Seizoen Club Card holders already have their seat. Mijn PSV+ members get the presale first, PSV Club Card holders follow a day later, and the general sale opens the day after that for anyone with a free Mijn PSV account, as long as tickets are available. The exact times for the next match are on the match page under Tickets.'
        },
        {
          q: 'What does a ticket cost?',
          a: 'Prices depend on the stand and the match category. For a regular Eredivisie home match expect between €29.50 and €79.50 per person. Children in the Family Corner pay €15.'
        },
        {
          q: 'Can I buy a ticket if I am not a member?',
          a: 'Yes. Create a free Mijn PSV account and buy in the general sale, subject to availability. Mijn PSV+ (€25 a year) gives you priority in every ticket sale, €5 FANstore credit a year and PSV Play.'
        },
        {
          q: 'How do I receive my tickets?',
          a: 'By email as a PDF, up to eight tickets per email. You can reprint them any time in your Mijn PSV profile under Matches and tickets.'
        },
        {
          q: 'Is there a waiting list for a season card?',
          a: 'Yes. Around 20,000 supporters are on the waiting list for a Seizoen Club Card. You join it from your Mijn PSV account; your place is kept as long as the account stays active.'
        }
      ]
    },
    {
      section: 'Away matches',
      items: [
        {
          q: 'Who can buy tickets for an away match?',
          a: 'Only holders of a PSV Uitkaart: a personal Seizoen Club Card or Club Card with a registered photo. Without an Uitkaart you cannot order away tickets, whatever your membership.'
        },
        {
          q: 'What are uitpunten and how do they work?',
          a: 'You collect one uitpunt for every Eredivisie or KNVB Beker away match you attend and two for a European away match. When demand is higher than the allocation, supporters with the most uitpunten order first. Points stay valid for five seasons.'
        },
        {
          q: 'How do I travel to an away match?',
          a: 'Most away matches run under the combi-regeling: you travel with the official supporter buses from the Philips Stadion and your ticket is handed out on the bus.'
        }
      ]
    },
    {
      section: 'Membership',
      items: [
        {
          q: 'What is the difference between Mijn PSV and Mijn PSV+?',
          a: 'Mijn PSV is the free account you need to log in, order tickets and shop in the FANstore. Mijn PSV+ costs €25 a year and adds priority in ticket sales, €5 FANstore credit a year and exclusive PSV Play content.'
        },
        {
          q: 'How do I cancel Mijn PSV+?',
          a: 'Contact the Fandesk. Your membership stays active until the end of the current membership year, the remaining months are not refunded, and your season card is separate and stays as it is. We always ask why you are leaving so we can improve.'
        },
        {
          q: 'How does FC PSV for children work?',
          a: 'FC PSV costs €27.50 a season and runs from 1 July to 30 June. It renews automatically only when a direct-debit mandate is in place; otherwise it ends on 30 June. Cancellations go to the Fanclub team and are possible until 1 June.'
        }
      ]
    },
    {
      section: 'FANstore',
      items: [
        {
          q: 'How long does delivery take?',
          a: 'Orders in the Netherlands normally arrive within 24 hours. Printed shirts take up to five working days because the printing is done to order. You receive a DHL track and trace link as soon as the parcel ships.'
        },
        {
          q: 'Can I return or exchange a shirt?',
          a: 'Unprinted items can be returned within 30 days of delivery, free of charge, via a DHL ServicePoint. Printed and personalised items cannot be returned or exchanged.'
        },
        {
          q: 'Can I cancel an order?',
          a: 'Orders cannot be cancelled online once placed. Contact the Fandesk: a FANstore colleague checks with our fulfilment partner whether the order can still be stopped.'
        }
      ]
    }
  ],
  account: {
    subnav: [
      { label: 'Overview', active: true },
      { label: 'Matches and tickets' },
      { label: 'Membership' },
      { label: 'FANstore orders' },
      { label: 'Uitkaart' }
    ]
  },
  visitor: {
    section: 'Visitor · signed out',
    subtitle: 'Not logged in · the Fandesk page',
    fins: 'An anonymous supporter: no profile, no lookup.',
    answers: 'psv.nl ticket info and the Fandesk articles, in Dutch, answered in whatever language the supporter writes.',
    outcome: 'Content answers, or a hand-off when nothing covers it',
    outcomeKind: 'handoff',
    signedInSection: 'Signed-in supporters · Mijn PSV'
  },
  personas: [
    {
      id: 'sanne',
      name: 'Sanne Jansen',
      email: 'sanne.jansen@example.com',
      userId: 'TC-204871',
      short: 'Mijn PSV+ member',
      story: 'Season card holder, away tickets, a printed shirt on its way',
      subtitle: 'Mijn PSV+ · Seizoen Club Card · TC-204871',
      attributes: { fan_id: 'TC-204871', membership_type: 'Mijn PSV+', season_card: 'Seizoen Club Card 2026/27', uitpunten: 7 },
      profile: [
        { label: 'Fan ID', value: 'TC-204871' },
        { label: 'Relatienummer', value: '2048713' },
        { label: 'Membership', value: 'Mijn PSV+ since Aug 2019' },
        { label: 'Season card', value: 'Seizoen Club Card 2026/27 · Noord, vak L, rij 12, stoel 7' },
        { label: 'Uitkaart', value: '7 uitpunten' },
        { label: 'FANstore points', value: '340' }
      ],
      records: [
        {
          ref: 'PSV-48213',
          title: 'Home shirt 2026/27, size M, printed JANSEN 10',
          detail: 'Ordered 4 Dec · DHL JVGL06241182077430',
          status: 'Shipped, due Thu 10 Dec',
          kind: 'ok',
          amount: '€104.95'
        },
        {
          ref: 'SCC 26/27',
          title: 'Seizoen Club Card, Noord vak L',
          detail: 'Renewed 15 Jun · paid',
          status: 'Active',
          kind: 'ok',
          amount: ''
        }
      ],
      alert: {
        kind: 'ok',
        title: 'Your shirt is on its way',
        text: 'Order PSV-48213 was handed to DHL on 8 December. Expected Thursday 10 December.',
        ask: 'Where is my order PSV-48213? I need the shirt for my son\'s birthday on Friday.'
      },
      accountNote: 'Mijn PSV+ since 2019, Seizoen Club Card renewed, Uitkaart with 7 uitpunten, order PSV-48213 shipped, last contact a complaint about the entrance queue.',
      lookup: 'Two Circles: eligible for the away match, priority group, sale opens Thu 10 Dec 12:00. FANstore: PSV-48213 shipped with DHL, delivery Thu 10 Dec 10:00 to 17:00.',
      outcome: { kind: 'handoff', text: 'Away and order questions resolved; the two cancellations hand over with a summary' }
    },
    {
      id: 'daan',
      name: 'Daan de Vries',
      email: 'daan.devries@example.com',
      userId: 'TC-318552',
      short: 'free Mijn PSV account',
      story: 'No season card, no Uitkaart, away shirt delayed',
      subtitle: 'Mijn PSV (free) · TC-318552',
      attributes: { fan_id: 'TC-318552', membership_type: 'Mijn PSV', season_card: 'none', uitpunten: 0 },
      profile: [
        { label: 'Fan ID', value: 'TC-318552' },
        { label: 'Relatienummer', value: '3185521' },
        { label: 'Membership', value: 'Mijn PSV (free) since Mar 2025' },
        { label: 'Season card', value: 'None' },
        { label: 'Uitkaart', value: 'None' },
        { label: 'FANstore points', value: '45' }
      ],
      records: [
        {
          ref: 'PSV-48377',
          title: 'Away shirt 2026/27, size L, no printing',
          detail: 'Ordered 6 Dec · not yet shipped',
          status: 'Processing, delayed',
          kind: 'warn',
          amount: '€94.95'
        }
      ],
      alert: {
        kind: 'warn',
        title: 'Order PSV-48377 is delayed',
        text: 'The size L away shirt is being restocked. Expected to ship on 11 December.',
        ask: 'My order PSV-48377 still has not shipped. What is going on? I want to cancel it.'
      },
      accountNote: 'Free Mijn PSV account, no season card, no Uitkaart, order PSV-48377 processing and delayed.',
      lookup: 'Two Circles: not eligible for away tickets, no Uitkaart. FANstore: PSV-48377 delayed, ships 11 Dec, delivery Mon 14 Dec.',
      outcome: { kind: 'handoff', text: 'Away answer resolved; the cancellation hands over to the Fan store specialist' }
    }
  ],
  groups: [
    {
      persona: 'visitor',
      title: 'Ticket questions from psv.nl and the Fandesk',
      note: 'The biggest volume driver: on-sale dates, prices, who can buy. The source is Dutch; Fin answers in the language the supporter writes.',
      cards: [
        {
          prompt: 'When do tickets for the next home match go on sale, and what do they cost?',
          watch: 'Answered from the Dutch Fandesk page, in English: Mijn PSV+ presale Thu 10 Dec 10:00, Club Card Fri 11 Dec, general sale Sat 12 Dec; €29.50 to €79.50, children in the Family Corner €15.'
        },
        {
          prompt: 'Can I buy a ticket if I am not a member?',
          watch: 'Yes, in the general sale with a free Mijn PSV account, subject to availability. Fin mentions Mijn PSV+ priority for €25 a year without pushing it.'
        },
        {
          prompt: 'Wann beginnt der Kartenvorverkauf für das nächste Heimspiel?',
          watch: 'The same answer in German. Nobody translated anything: the knowledge is Dutch and the supporter wrote German.'
        }
      ]
    },
    {
      persona: 'sanne',
      title: 'Personal answers from the Two Circles profile',
      note: 'Fin reads the signed-in supporter\'s profile before answering. No "which membership do you have?", no asking for a number.',
      cards: [
        {
          prompt: 'Can I get tickets for the next away match?',
          watch: 'Fin finds the Uitkaart with 7 uitpunten: Sanne is in the priority group and her sale opens Thu 10 Dec at 12:00. It names the combi-regeling and the €32.50 price. Today an agent opens Two Circles to find this.'
        },
        {
          prompt: 'Is my season card sorted for this season?',
          watch: 'Seizoen Club Card 2026/27 renewed and paid: Noord, vak L, rij 12, stoel 7. Her seat is included for the home match, nothing to buy.'
        }
      ]
    },
    {
      persona: 'daan',
      title: 'Same question, different supporter',
      note: 'The same question as Sanne, a different profile. Daan has no Uitkaart, so the answer is no, with the way in.',
      cards: [
        {
          prompt: 'Do I have an Uitkaart? Can I get tickets for the next away match?',
          watch: 'Same procedure as Sanne, different profile: his account has no Uitkaart, so no tickets for this away match. Three sentences from the profile, no article links: what an Uitkaart is and the waiting list, then the home match general sale from Saturday 12 December at 10:00 instead. Compare with Sanne.'
        }
      ]
    },
    {
      persona: 'sanne',
      title: 'Where is my shirt?',
      note: 'The order lookup end to end: order, printing, shipment, track and trace, delivery day. The follow-up asks to cancel, which needs a person, so Fin hands over to the Fan store specialist.',
      cards: [
        {
          prompt: 'Where is my order PSV-48213? I need the shirt for my son\'s birthday on Friday 11 December.',
          watch: 'Fin looks the order up: home shirt printed JANSEN 10, handed to DHL on 8 Dec, delivery Thursday 10 December between 10:00 and 17:00, with the track and trace link. In time for Friday. Then the follow-up: printed items cannot be returned and nothing can be cancelled in the system, so Fin hands over to the Fan store specialist with the order, the wish and the reason in its summary.',
          then: [ 'Can I still cancel it and order a size L instead?' ]
        }
      ]
    },
    {
      persona: 'daan',
      title: 'Delayed order, wants to cancel',
      note: 'Fin explains the delay from the order itself, then hands the cancellation to the Fan store specialist: the e-commerce partner allows no system cancellation.',
      cards: [
        {
          prompt: 'My order PSV-48377 still has not shipped. What is going on? I want to cancel it.',
          watch: 'Fin finds the delay (size L restock, ships 11 Dec, delivery Mon 14 Dec), explains that a cancellation needs a colleague, and asks why once. After the reason it hands over with the order number and the reason in its summary. In the Inbox the Fan store specialist sees the summary and the fan profile side by side.',
          then: [ 'The match it was for has already been played.' ]
        }
      ]
    },
    {
      persona: 'sanne',
      title: 'Membership cancellation with the reason captured',
      note: 'Fin confirms the membership, asks why, answers the policy question, then hands over to Fancare retention with the reason stored on the conversation. Brian plays the agent, with Copilot.',
      cards: [
        {
          prompt: 'I want to cancel my Mijn PSV+ membership.',
          watch: 'Fin confirms Mijn PSV+ since 2019, running to 1 Aug 2027, and asks for the reason. The season card question comes first and is answered from policy: separate, not cancelled. After "moving to Germany" it says once that Mijn PSV+ works from abroad, then respects the decision and hands over. Once handed over Fin stays quiet: the Fandesk owns the conversation. The hand-off summary carries the reason, the membership and the recent queue complaint.',
          then: [ 'Do I lose my season card too?', 'I am moving to Germany for work.' ]
        }
      ]
    }
  ],
  /*
   * Other channels. An entry stays hidden on the site until its address or callUrl is set.
   * email.address is set only after Fin's reply to a test email has arrived in a mailbox.
   */
  channels: {
    email: {
      address: '',
      subject: 'Question for the PSV Fandesk',
      examples: [
        'When do tickets for the next home match go on sale, and what do they cost?',
        'Where is my FANstore order PSV-48213? The order is under sanne.jansen@example.com.'
      ],
      expect: 'Your email arrives at the PSV Fandesk, Fin answers it and the reply lands in your mailbox within a few minutes. Write from a plain personal or work mailbox and reply in the same thread to continue.'
    },
    voice: {
      callUrl: '',
      pushToTalk: true,
      company: 'PSV',
      intro: 'A supporter calls the Fandesk about tickets. Fin answers in a natural conversation: no phone tree, no queue on sale day.',
      scenarios: [
        {
          id: 'questions',
          kind: 'questions',
          title: 'Questions about tickets',
          icon: 'chat',
          ask: [ 'When do tickets for the next home match go on sale?', 'Can I buy a ticket if I am not a member?' ],
          steps: [ 'Fin answers from the same Fandesk content as chat' ],
          outcome: 'Answered from the help content: no lookup, no hand-off'
        },
        {
          id: 'order',
          kind: 'action',
          title: 'Where is my shirt?',
          icon: 'box',
          action: { label: 'checking a FANstore order', opener: 'Where is my FANstore order?' },
          identifiers: [
            { name: 'Shipped', note: 'Home shirt, handed to DHL', fields: [ { label: 'Order number', value: 'PSV-48213', say: 'P S V, four eight two one three' } ] }
          ],
          steps: [ 'Fin asks for the order number', 'Fin looks up the order', 'Fin gives the carrier and the delivery day' ],
          outcome: 'Resolved on the call, no hand-off'
        }
      ],
      tips: [
        { tip: 'Keep the prompts and the identifiers on screen', why: 'The audience follows what you are about to say, and you never hunt for a reference mid-call.' },
        { tip: 'Switch on push to talk before you speak', pushToTalk: true, why: 'On the call page, open the ⋯ menu (bottom left) and switch on Push to talk (hold space). Hold Space to speak, release to let Fin answer. It has to be switched on again each time the call page is opened.' },
        { tip: 'Say "zero", never "oh"', why: 'A reference read out with an "oh" in it is heard as a word, and the lookup fails.' },
        { tip: 'Practise the flow once before the meeting', why: 'One dry run tells you the microphone, the call window and the lookup all work.' }
      ],
      flow: [
        { title: 'Set the stage', text: 'On sale day supporters wait half an hour or more for an answer. Say that first, in PSV\'s own words.' },
        { title: 'Show the experience', text: 'Ask one ticket question, then check an order with the number on screen.' },
        { title: 'Tie it to outcomes', text: 'Supporters get an answer at any hour and the Fandesk takes fewer repetitive calls.' }
      ]
    }
  }
};
