import type { GuidePageContent } from '@/features/pune-landing/domain/types';

/**
 * Informational guides under /resources. Authored by "KARGAR Facility Management" (organization),
 * never an invented person. Dates are the real publish/update dates — update dateModified only
 * when the content materially changes.
 */
export const guidePageList: GuidePageContent[] = [
  // ───────────────────────────── CHOOSING A COMPANY ─────────────────────────────
  {
    path: '/resources/how-to-choose-a-housekeeping-company-pune',
    breadcrumbLabel: 'Choosing a Housekeeping Company',
    summary: 'The questions, documents and red flags that separate a reliable housekeeping contract from a staffing headache.',
    seo: {
      title: 'Choosing a Housekeeping Company',
      description:
        'How to choose a housekeeping company in Pune: what to check on staff verification, supervision, PF/ESIC compliance, scope and contracts before you sign.',
      keywords: ['How to Choose a Housekeeping Company', 'Housekeeping Vendor Selection Pune', 'Housekeeping Contract Checklist'],
    },
    h1: 'How to Choose a Housekeeping Company in Pune',
    standfirst: 'A practical checklist for admin managers, facility heads and society committees comparing housekeeping vendors.',
    datePublished: '2026-10-08',
    dateModified: '2026-10-08',
    intro: [
      'Most housekeeping contracts that go wrong do not fail on cleaning skill. They fail on staffing continuity, supervision and compliance — the things that are hard to see in a sales meeting. This guide lists what to check, what to ask for in writing, and the warning signs to watch for, whichever company you choose.',
    ],
    sections: [
      {
        kind: 'steps',
        heading: 'Step-by-Step Selection Process',
        steps: [
          { title: 'Write down your requirement', description: 'Property type, approximate area, washrooms, working hours and shifts, and whether you want staff only or a managed service. Our [staffing guide](/resources/how-many-housekeeping-staff) helps estimate headcount.' },
          { title: 'Shortlist providers who serve your property type', description: 'A vendor experienced with offices may not understand a housing society’s committee, waste process or residents — and the reverse.' },
          { title: 'Insist on a site survey', description: 'A proposal written without seeing the site is a guess. Good providers walk the property before quoting.' },
          { title: 'Compare written scopes, not just prices', description: 'Line up what each quote includes: tasks and frequencies, supervision, materials, machines, consumables. See [what drives housekeeping cost](/resources/housekeeping-cost-pune).' },
          { title: 'Check compliance documents', description: 'Ask how PF and ESIC are paid and how you can verify it. Compliance gaps can become the principal employer’s problem.' },
          { title: 'Agree how performance will be measured', description: 'Checklists, inspections, reporting and escalation should be in the contract, not just promised.' },
        ],
      },
      {
        kind: 'checklist',
        heading: 'Questions to Ask Every Vendor',
        printLabel: 'Print vendor questions',
        groups: [
          {
            title: 'Staff',
            items: [
              'Are staff police-verified and background-checked before deployment?',
              'What training do they get, and who delivers it?',
              'How are absences and leave covered?',
              'What is your staff turnover?',
            ],
          },
          {
            title: 'Supervision and quality',
            items: [
              'Who supervises, how often, and are inspections recorded?',
              'Do you use daily checklists? Can I see a sample from a live site?',
              'What reports will I receive, and how often?',
              'Who do I escalate to above the supervisor?',
            ],
          },
          {
            title: 'Contract and money',
            items: [
              'Are PF and ESIC paid on actual wages, and can you prove it?',
              'Can I see what the deployed staff are actually paid?',
              'Which materials, machines and consumables are included?',
              'What are the notice and transition terms?',
            ],
          },
        ],
      },
      {
        kind: 'compare',
        heading: 'Green Flags and Red Flags',
        left: {
          title: 'Red flags',
          items: [
            'A per-person rate that looks far below the market, with no breakdown',
            'Vague answers about PF, ESIC or wages',
            'No site visit before the quote',
            'No named supervisor or escalation contact',
            'Scope described as “complete cleaning” with no task list',
          ],
        },
        right: {
          title: 'Green flags',
          items: [
            'A written scope with daily, weekly and monthly tasks',
            'Verification and training explained clearly',
            'Willingness to show what staff are paid',
            'Sample checklists and reports from live sites',
            'A transition plan from your current vendor',
          ],
        },
      },
      {
        kind: 'prose',
        heading: 'Managed Service or Manpower Supply?',
        paragraphs: [
          'Decide early whether you want a provider to own the outcome (a managed housekeeping service with scope, supervision and quality responsibility) or only to supply people who work under your direction (manpower supply). Both are legitimate, but they should be priced and contracted differently. KARGAR offers both: [managed housekeeping services in Pune](/housekeeping-services-pune) and [housekeeping staff and manpower supply](/housekeeping-staff-pune).',
        ],
      },
      {
        kind: 'callout',
        heading: 'How KARGAR answers these questions',
        text: 'KARGAR deploys police-verified, trained staff with supervision and daily checklists, and — under its 100% financial transparency commitment — gives clients the right to ask what the deployed staff are paid. If you are comparing vendors, [request a proposal](/contact-us) and hold us to this list.',
      },
    ],
    faqs: [
      { question: 'Should I always choose the lowest quote?', answer: 'Not without comparing scope and compliance. A low quote can mean fewer staff than needed, no materials, or wages and statutory contributions that are not being paid properly.' },
      { question: 'Is a trial period a good idea?', answer: 'It can be, as long as the scope and performance measures for the trial are written down so the result can be judged fairly.' },
      { question: 'What documents should a housekeeping company provide?', answer: 'A written scope, a commercial breakdown, and evidence of statutory compliance such as PF and ESIC payments for deployed staff, in addition to standard company registration details.' },
    ],
    relatedLinks: [
      { label: 'Housekeeping Services in Pune', href: '/housekeeping-services-pune' },
      { label: 'What Determines Housekeeping Cost', href: '/resources/housekeeping-cost-pune' },
      { label: 'How Many Housekeeping Staff Do You Need?', href: '/resources/how-many-housekeeping-staff' },
    ],
  },

  // ───────────────────────────── OFFICE CHECKLIST ─────────────────────────────
  {
    path: '/resources/office-housekeeping-checklist',
    breadcrumbLabel: 'Office Housekeeping Checklist',
    summary: 'Daily, weekly and monthly housekeeping tasks for offices, organised by area — ready to adapt for your own site.',
    seo: {
      title: 'Office Housekeeping Checklist',
      description:
        'An office housekeeping checklist with daily, weekly and monthly tasks for work areas, washrooms, pantries and meeting rooms — free to adapt for your office.',
      keywords: ['Office Housekeeping Checklist', 'Office Cleaning Checklist', 'Daily Housekeeping Checklist'],
    },
    h1: 'Office Housekeeping Checklist: Daily, Weekly and Monthly Tasks',
    standfirst: 'A working checklist you can adapt for your own office, whether housekeeping is done in-house or by a vendor.',
    datePublished: '2026-10-08',
    dateModified: '2026-10-08',
    intro: [
      'A checklist does two jobs: it tells housekeeping staff exactly what to do, and it gives the office manager something concrete to check against. The lists below are organised by frequency and area. Remove what does not apply to your office, add what is specific to it, and have the supervisor sign off each list.',
    ],
    sections: [
      {
        kind: 'checklist',
        heading: 'Daily Tasks',
        printLabel: 'Print daily tasks',
        groups: [
          { title: 'Work areas', items: ['Sweep and mop floors; vacuum carpets', 'Dust desks, cabinets and window sills', 'Empty bins and replace liners', 'Segregate wet and dry waste'] },
          { title: 'Washrooms', items: ['Clean and disinfect toilets, urinals and basins', 'Clean mirrors and wipe fixtures', 'Refill soap, tissue and hand towels', 'Mop floors and check for odour; repeat on a fixed round'] },
          { title: 'Pantry and common areas', items: ['Clean counters, sinks and appliances', 'Wash crockery and clear dish racks', 'Wipe reception, lift lobby and door handles', 'Reset meeting rooms after use'] },
        ],
      },
      {
        kind: 'checklist',
        heading: 'Weekly Tasks',
        printLabel: 'Print weekly tasks',
        groups: [
          { title: 'Surfaces', items: ['Clean glass partitions and doors', 'Wipe chairs and furniture in detail', 'Dust phones, keyboards and shared equipment (as permitted)'] },
          { title: 'Washrooms and pantry', items: ['Descale taps, basins and tiles', 'Clean refrigerator and microwave interiors', 'Deep-clean waste bins'] },
          { title: 'Checks', items: ['Inventory of consumables', 'Report damaged fixtures or lights', 'Review the week’s checklist gaps with the supervisor'] },
        ],
      },
      {
        kind: 'checklist',
        heading: 'Monthly and Periodic Tasks',
        printLabel: 'Print monthly tasks',
        groups: [
          { title: 'Floors', items: ['Machine scrubbing of hard floors', 'Shampooing or deep vacuuming of carpets (periodic)'] },
          { title: 'High and hidden areas', items: ['High-level dusting of ducts, vents and light fittings', 'Cleaning behind and under furniture', 'Fan and fixture cleaning'] },
          { title: 'Back of house', items: ['Storerooms and pantry storage', 'Server-room surroundings (as permitted by IT)', 'Fire exits and staircases'] },
        ],
      },
      {
        kind: 'table',
        heading: 'How to Use the Checklist',
        caption: 'Checklist governance for office housekeeping',
        columns: ['Who', 'Responsibility'],
        rows: [
          ['Housekeeping staff', 'Complete tasks and mark them on the checklist during the shift'],
          ['Supervisor', 'Inspect a sample of tasks, sign off, and note gaps'],
          ['Office or admin manager', 'Review sign-offs weekly and raise issues with the vendor'],
        ],
        note: 'Not sure how many people it takes to complete this list? Read [how many housekeeping staff your building needs](/resources/how-many-housekeeping-staff).',
      },
      {
        kind: 'prose',
        heading: 'When a Checklist Is Not Enough',
        paragraphs: [
          'A checklist only works if someone supervises against it. If the lists are being ticked but the office still is not clean, the issue is usually staffing or supervision rather than the list. KARGAR’s [office housekeeping services in Pune](/office-housekeeping-services-pune) are built around supervised checklists like these; larger offices may need [corporate housekeeping](/corporate-housekeeping-services-pune) with shift-wise supervision.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Office Housekeeping in Pune', href: '/office-housekeeping-services-pune' },
      { label: 'How to Choose a Housekeeping Company', href: '/resources/how-to-choose-a-housekeeping-company-pune' },
      { label: 'Housekeeping Services in Pune', href: '/housekeeping-services-pune' },
    ],
  },

  // ───────────────────────────── COST ─────────────────────────────
  {
    path: '/resources/housekeeping-cost-pune',
    breadcrumbLabel: 'Housekeeping Cost in Pune',
    summary: 'What actually drives the price of a housekeeping contract in Pune, and how to compare quotes fairly.',
    seo: {
      title: 'Housekeeping Cost in Pune',
      description:
        'What determines housekeeping cost in Pune: staff count, shifts, wages, statutory contributions, materials, machines and supervision — and how to compare quotes.',
      keywords: ['Housekeeping Cost in Pune', 'Housekeeping Services Price Pune', 'Housekeeping Contract Cost'],
    },
    h1: 'What Determines the Cost of Housekeeping Services in Pune',
    standfirst: 'There is no honest single price for housekeeping. Here is what goes into a quote, so you can compare them properly.',
    datePublished: '2026-10-08',
    dateModified: '2026-10-08',
    intro: [
      'Ask ten housekeeping companies in Pune for a price and you will get ten different numbers, often quoted per person per month. The differences usually come from what is — and is not — included. This guide explains the components of a housekeeping quote so you can see why prices differ and which differences matter. We deliberately do not publish rates: any figure without your scope would be misleading.',
    ],
    sections: [
      {
        kind: 'table',
        heading: 'The Main Cost Drivers',
        caption: 'Housekeeping cost drivers and their effect',
        columns: ['Driver', 'Why it changes the cost'],
        rows: [
          ['Number of staff', 'The largest single factor. It follows from area, footfall, washroom count and scope — see our [staffing guide](/resources/how-many-housekeeping-staff)'],
          ['Shifts and hours', 'Extended hours, night shifts and seven-day coverage need more people and relief staff for weekly offs'],
          ['Wages', 'Statutory minimum wages are notified by the Government of Maharashtra and revised periodically; skill level of the role also matters'],
          ['Statutory contributions', 'Employer contributions such as PF and ESIC, plus bonus and leave entitlements, are legally required costs'],
          ['Supervision', 'A dedicated on-site supervisor costs more than visiting supervision, and is worth it for larger teams'],
          ['Materials and consumables', 'Chemicals, liners, tissue and soap may be included or billed separately'],
          ['Machines', 'Scrubbers, vacuum cleaners and other equipment may be provided, rented or excluded'],
          ['Periodic deep cleaning', 'Frequency of deep cleaning and specialised jobs adds to cost'],
          ['Management fee', 'The provider’s margin for recruitment, training, replacement, compliance and management'],
        ],
      },
      {
        kind: 'callout',
        heading: 'Why the cheapest quote can cost more',
        text: 'If a quote is far below others for the same scope, something has to give: fewer staff than needed, no materials, no supervision — or wages and statutory contributions that are not being paid properly. Under Indian labour law, the principal employer can be exposed when a contractor fails on these, so it is worth asking how compliance is evidenced.',
      },
      {
        kind: 'checklist',
        heading: 'How to Compare Quotes Fairly',
        intro: 'For a printable side-by-side sheet and a worked example, see [how to compare housekeeping quotations in Pune](/resources/housekeeping-quotation-comparison-pune).',
        groups: [
          { title: 'Normalise the scope', items: ['Same number of staff and shifts', 'Same task list and frequencies', 'Same supervision level'] },
          { title: 'Check inclusions', items: ['Materials and consumables', 'Machines and equipment', 'Uniforms and safety gear'] },
          { title: 'Check compliance', items: ['Wages at or above statutory minimums', 'PF and ESIC on actual wages', 'How you will be able to verify payments'] },
        ],
      },
      {
        kind: 'prose',
        heading: 'Ways to Control Cost Without Cutting Quality',
        paragraphs: [
          'The most effective lever is scope design: concentrating staff at peak times, scheduling heavy work outside business hours, and using machines where they replace manual effort on large floors. Combining services can also help — one provider running housekeeping alongside security or maintenance can share supervision across functions, which is part of the case for [integrated facility management](/facility-management-company-pune).',
          'KARGAR quotes after a site survey and, under our 100% financial transparency commitment, clients can ask what the deployed staff are paid. To get a costed proposal, see [housekeeping services in Pune](/housekeeping-services-pune) or [contact our team](/contact-us).',
        ],
      },
    ],
    faqs: [
      { question: 'Why do housekeeping companies quote per person per month?', answer: 'Because staff wages and statutory costs make up most of the cost, and they scale with headcount. Materials, machines and supervision should still be shown clearly in the quote.' },
      { question: 'Can I get a price without a site visit?', answer: 'You can get an indicative figure, but an accurate quote depends on area, footfall, hours and scope, which is why a site survey is normally needed.' },
      { question: 'Does KARGAR publish its rates?', answer: 'No. Every quote is built from the site’s scope after a survey, so a published rate would not reflect what you would actually pay.' },
    ],
    relatedLinks: [
      { label: 'How Many Housekeeping Staff Do You Need?', href: '/resources/how-many-housekeeping-staff' },
      { label: 'How to Choose a Housekeeping Company', href: '/resources/how-to-choose-a-housekeeping-company-pune' },
      { label: 'Housekeeping Services in Pune', href: '/housekeeping-services-pune' },
    ],
  },

  // ───────────────────────────── STAFFING ─────────────────────────────
  {
    path: '/resources/how-many-housekeeping-staff',
    breadcrumbLabel: 'How Many Housekeeping Staff?',
    summary: 'A step-by-step method for estimating housekeeping headcount from tasks, hours and coverage.',
    seo: {
      title: 'How Many Housekeeping Staff?',
      description:
        'How many housekeeping staff does a building need? A step-by-step method to estimate headcount from areas, tasks, shifts and relief for offices and societies.',
      keywords: ['How Many Housekeeping Staff', 'Housekeeping Staff Calculation', 'Housekeeping Manpower Planning'],
    },
    h1: 'How Many Housekeeping Staff Does Your Building Need?',
    standfirst: 'There is no universal ratio per square foot. Here is the method we use to work out headcount from the work itself.',
    datePublished: '2026-10-08',
    dateModified: '2026-10-08',
    intro: [
      'Square-foot ratios are popular because they are easy, but they ignore what really drives workload: how many washrooms there are, how many people use the space, how long it is open, and what standard is expected. Two buildings of the same size can need very different teams. The method below builds headcount up from the tasks instead.',
    ],
    sections: [
      {
        kind: 'steps',
        heading: 'The Five-Step Method',
        steps: [
          { title: 'List areas and tasks', description: 'Break the property into areas (work floors, washrooms, pantry, lobbies, stairs, parking, grounds) and list the daily tasks for each. Our [office housekeeping checklist](/resources/office-housekeeping-checklist) is a starting point.' },
          { title: 'Estimate time per task', description: 'Estimate how long each task takes and how many times a day it is repeated. Washroom rounds and lobby cleaning are repeated; desk dusting usually is not.' },
          { title: 'Add up daily person-hours', description: 'Multiply and total to get the person-hours of work needed per day, split by shift if the property runs more than one.' },
          { title: 'Divide by productive hours per person', description: 'A shift is not all productive time — allow for breaks, movement and material handling. Divide daily person-hours by realistic productive hours per person per shift.' },
          { title: 'Add relief and supervision', description: 'Add relief cover for weekly offs and leave if the property needs cleaning every day, then decide whether supervision is on-site or visiting.' },
        ],
      },
      {
        kind: 'table',
        heading: 'Illustrative Example',
        intro: 'The numbers below are assumptions chosen to show the arithmetic — not a benchmark for any real property.',
        caption: 'Illustrative housekeeping headcount calculation',
        columns: ['Step', 'Assumption', 'Result'],
        rows: [
          ['Daily work', 'Tasks across all areas add up to 30 person-hours per day', '30 person-hours'],
          ['Productive time', 'About 7 productive hours in an 8-hour shift', '30 ÷ 7 ≈ 4.3, rounded up to 5 people on duty'],
          ['Relief', 'Property is cleaned 7 days a week; each person works 6 days', 'About 1 extra person for weekly-off cover'],
          ['Supervision', 'Team of six is large enough for a working supervisor', 'Supervisor role defined within or above the team'],
        ],
        note: 'Change any assumption and the answer changes — which is exactly why a site survey matters.',
      },
      {
        kind: 'cards',
        heading: 'What Pushes Headcount Up or Down',
        columns: 2,
        items: [
          { title: 'Pushes it up', description: 'High footfall, many washroom blocks, long or multiple shifts, seven-day operation, food service, strict hygiene standards (schools, healthcare).' },
          { title: 'Pushes it down', description: 'Machine scrubbing of large floors, scheduling heavy work outside business hours, compact layouts, limited operating hours.' },
          { title: 'Societies specifically', description: 'Number of towers and lifts, amenities like clubhouses and pools, and the waste process — see [society housekeeping](/society-housekeeping-services-pune).' },
          { title: 'Offices specifically', description: 'Headcount, pantry use and meeting-room turnover — see [office housekeeping](/office-housekeeping-services-pune).' },
        ],
      },
      {
        kind: 'prose',
        heading: 'Getting a Headcount for Your Property',
        paragraphs: [
          'Headcount is the biggest driver of housekeeping cost (see [what determines housekeeping cost in Pune](/resources/housekeeping-cost-pune)), so it is worth getting right. KARGAR works out staffing during a site survey using this method, and supplies the team either as a managed service or as [housekeeping manpower](/housekeeping-staff-pune).',
        ],
      },
    ],
    faqs: [
      { question: 'Is there a standard ratio of cleaners per square foot?', answer: 'Not a reliable one. Footfall, washroom count, hours and expected standard matter more than area alone, which is why task-based estimation is more accurate.' },
      { question: 'Why add relief staff?', answer: 'If the property must be cleaned every day but each person works six days a week, someone has to cover weekly offs and leave, or the property goes short-staffed.' },
    ],
    relatedLinks: [
      { label: 'Housekeeping Staff & Manpower', href: '/housekeeping-staff-pune' },
      { label: 'What Determines Housekeeping Cost', href: '/resources/housekeeping-cost-pune' },
      { label: 'Office Housekeeping Checklist', href: '/resources/office-housekeeping-checklist' },
    ],
  },

  // ───────────────────────────── CHOOSING A SECURITY AGENCY ─────────────────────────────
  // Legal references are limited to what the PSARA Act and labour law say in general terms. This
  // guide makes no claim about KARGAR's own licence; see docs/seo/01_SEO_AUDIT_REPORT.md (P0-2).
  {
    path: '/resources/how-to-choose-a-security-agency-pune',
    breadcrumbLabel: 'Choosing a Security Agency',
    summary: 'The licence, compliance, post-plan and supervision checks to make before signing with any security agency in Pune.',
    seo: {
      title: 'Choosing a Security Agency',
      description:
        'How to choose a security agency in Pune: check the PSARA licence, PF/ESIC compliance, guard verification, post plans, supervision and relief cover first.',
      keywords: ['How to Choose a Security Agency', 'Security Agency Selection Pune', 'Hiring Security Guards Checklist'],
    },
    h1: 'How to Choose a Security Agency in Pune',
    standfirst: 'A practical checklist for admin managers, plant heads and society committees comparing security agencies.',
    datePublished: '2026-11-17',
    dateModified: '2026-12-26',
    intro: [
      'Choosing a security agency is mostly about checking things that are easy to promise and hard to see: whether the agency is licensed, whether guards are verified and paid properly, and whether anyone actually supervises the posts. A low monthly rate means little if a post is empty at 2 a.m. or the agency stops paying PF. This guide lists what to check, what to ask for in writing, and the warning signs, whichever agency you choose.',
    ],
    sections: [
      {
        kind: 'steps',
        heading: 'Step-by-Step Selection Process',
        steps: [
          { title: 'Define what you need', description: 'List entrances, working hours, visitor and vehicle volume, valuables and current problems. This becomes the brief every agency quotes against.' },
          { title: 'Ask for a site assessment', description: 'A serious agency walks the site before quoting. A quote given over the phone without seeing the site is a guess.' },
          { title: 'Compare post plans, not headcounts', description: 'Ask each agency to show posts, shifts, relief cover and supervision in writing. Two quotes with the same guard count can deliver very different coverage.' },
          { title: 'Verify licence and compliance', description: 'Check the licence and PF/ESIC compliance before shortlisting (see below), not after you have chosen.' },
          { title: 'Agree records and escalation', description: 'Settle which registers and reports you will receive and who you call above the supervisor, and write it into the contract.' },
        ],
      },
      {
        kind: 'checklist',
        heading: 'Documents to Ask Every Security Agency For',
        printLabel: 'Print document list',
        intro: 'Ask for these in writing. An agency that hesitates over any of them is telling you something.',
        groups: [
          { title: 'Licence', items: ['A current licence under the Private Security Agencies (Regulation) Act, 2005 (PSARA), issued by the state’s Controlling Authority', 'Confirmation that the licence covers the area where your site is located'] },
          { title: 'Statutory compliance', items: ['PF and ESIC registration numbers', 'Proof that contributions for deployed guards are paid, such as recent challans', 'How wages compare with the applicable minimum wage'] },
          { title: 'People', items: ['Police verification records for guards deployed to your site', 'Training records and who conducts training', 'The supervisor’s name and visit or check schedule'] },
        ],
      },
      {
        kind: 'table',
        heading: 'Questions to Ask in the Meeting',
        caption: 'Questions to ask a security agency and what a good answer looks like',
        columns: ['Question', 'What a good answer looks like'],
        rows: [
          ['What happens when a guard does not turn up?', 'A named relief process and a time within which the post is covered, written into the contract'],
          ['Who checks the posts, and how often?', 'A supervisor with a defined round, and a record of each check'],
          ['What records will we receive?', 'Visitor and vehicle registers, attendance, incident reports and a periodic review'],
          ['How are guards briefed on our rules?', 'Written post instructions for each post, agreed with you before deployment'],
          ['Can we see what the guards are paid?', 'A clear yes. Underpaid guards leave, and high turnover weakens security'],
          ['How do you handle a changeover from our current agency?', 'A planned handover date with every post covered on day one'],
        ],
      },
      {
        kind: 'compare',
        heading: 'Warning Signs and Good Signs',
        left: {
          title: 'Warning signs',
          items: [
            'Cannot or will not show a PSARA licence',
            'Quotes a rate per guard that looks below the legal wage plus PF and ESIC',
            'No site visit before quoting',
            'No named supervisor, or supervision is “as needed”',
            'Vague about relief for weekly offs and leave',
          ],
        },
        right: {
          title: 'Good signs',
          items: [
            'Licence and compliance documents shared without being chased',
            'A written post plan with shifts, relief and supervision',
            'Post instructions drafted for your site',
            'Clear records and an escalation path above the supervisor',
            'Willing to discuss guard pay openly',
          ],
        },
      },
      {
        kind: 'prose',
        heading: 'Why Compliance Is Your Problem Too',
        paragraphs: [
          'When you outsource security, your organisation or society is generally treated as the principal employer for the deployed guards. If an agency fails to pay PF or ESIC contributions, the principal employer can end up liable for them. That is why proof of payment matters more than a registration number on a letterhead.',
          'Read the licence itself, not only the claim. The Ministry of Home Affairs [FAQ on PSARA licences](https://www.mha.gov.in/files/documents/FAQ_10012023.pdf), dated January 2023, says the licence is granted by the state’s Controlling Authority, can cover one district, several districts or the whole state, and is valid for five years. Check that your district is listed and that the date has not passed.',
          'Under-pricing is the usual cause. A rate that cannot cover the legal wage, contributions and relief staff means something is being cut, and it is usually the guards’ pay or the relief cover. Our [housekeeping cost guide](/resources/housekeeping-cost-pune) explains the same cost structure for housekeeping contracts, and it applies to security in the same way.',
        ],
      },
      {
        kind: 'prose',
        heading: 'Working Out How Many Guards You Need',
        paragraphs: [
          'Count posts and hours, not floor area. One post manned round the clock needs three guards on duty each day plus relief for weekly offs, so about four people for that post. Add day-only posts, patrols and a supervisor where there are several posts. Then compare agencies on that same plan. Our [security guard post planning sheet](/resources/security-guard-post-planning-pune) lays out each post and adds up the hours for you.',
          'KARGAR provides [security services in Pune](/security-services-pune) using this method, with separate set-ups for [corporate offices and commercial buildings](/corporate-security-services-pune), [factories and warehouses](/industrial-security-services-pune) and [housing societies](/society-security-services-pune).',
        ],
      },
    ],
    faqs: [
      { question: 'Does a security agency in Maharashtra need a licence?', answer: 'Yes. The Private Security Agencies (Regulation) Act, 2005 requires a private security agency to hold a licence from the state’s Controlling Authority. Ask to see it and check that it is current.' },
      { question: 'Should I choose the cheapest security agency?', answer: 'Compare post plans, compliance and supervision first. A rate below the cost of legal wages, PF, ESIC and relief staff usually means guard pay or cover is being cut.' },
      { question: 'What records should a security agency give us?', answer: 'Visitor and vehicle registers, guard attendance, incident reports and a periodic performance review, plus the post instructions for each post.' },
    ],
    relatedLinks: [
      { label: 'Security Services in Pune', href: '/security-services-pune' },
      { label: 'Corporate Security Services', href: '/corporate-security-services-pune' },
      { label: 'Industrial Security Services', href: '/industrial-security-services-pune' },
      { label: 'Security Guard Post Planning Sheet', href: '/resources/security-guard-post-planning-pune' },
    ],
  },

  // ───────────────────────────── FACILITY MANAGEMENT COST ─────────────────────────────
  // Same rule as the housekeeping cost guide: no rates, no ranges. Cost drivers only, each tied to
  // a scope decision the buyer controls. Spares and out-of-hours terms are not claimed (pending facts).
  {
    path: '/resources/facility-management-cost-pune',
    breadcrumbLabel: 'Facility Management Cost',
    summary: 'What drives the price of a facility management contract, and how single-service and integrated quotes compare.',
    seo: {
      title: 'Facility Management Cost, Pune',
      description:
        'What drives facility management cost in Pune: manpower, shifts, statutory costs, supervision, maintenance coverage, materials, and comparing integrated quotes.',
      keywords: ['Facility Management Cost Pune', 'Facility Management Contract Cost', 'Integrated Facility Management Pricing'],
    },
    h1: 'What Determines Facility Management Cost in Pune',
    standfirst: 'A guide for committees, admin and plant teams reading a facility management quote for the first time.',
    datePublished: '2026-12-12',
    dateModified: '2026-12-12',
    intro: [
      'A facility management quote is several quotes in one: manpower for housekeeping and security, technical coverage for the building’s systems, support services, and a management fee on top. Two quotes for the same property can differ widely because they assume different staffing, coverage and inclusions. This guide explains each part so you can compare quotes on the same basis. We do not publish rates, because a figure without your scope would mislead more than it helps.',
    ],
    sections: [
      {
        kind: 'table',
        heading: 'The Parts of a Facility Management Quote',
        caption: 'Facility management cost components and what changes them',
        columns: ['Component', 'What changes the cost'],
        rows: [
          ['Soft services manpower', 'Housekeeping staff, guards, gardeners and other deployed roles, by shift. Usually the largest part of the quote. See the [housekeeping staffing guide](/resources/how-many-housekeeping-staff).'],
          ['Wages and statutory costs', 'Statutory minimum wages notified by the Government of Maharashtra, employer PF and ESIC contributions, bonus and leave entitlements for every deployed person'],
          ['Relief cover', 'Posts that run seven days or round the clock need extra people for weekly offs and leave'],
          ['Supervision and site management', 'A resident facility or site manager and supervisors cost more than visiting supervision, and matter more as the team grows'],
          ['Technical coverage model', 'Resident technicians, an AMC, or on-call support for electrical, plumbing, HVAC, DG, fire and STP/WTP systems. Each model prices differently'],
          ['Planned maintenance scope', 'Which assets are on a preventive maintenance schedule as per OEM recommendations, and which stay under existing OEM or vendor AMCs'],
          ['Materials, consumables and machines', 'Cleaning chemicals, washroom consumables and cleaning machines may be included or billed separately; for maintenance, agree how spares and parts are handled'],
          ['Support services', 'Helpdesk and ticketing, reporting, statutory documentation and registers, mailroom or front desk where included'],
          ['Management fee', 'The provider’s margin for recruitment, training, replacement, compliance and management'],
        ],
      },
      {
        kind: 'compare',
        heading: 'Single-Service Contracts vs. Integrated Facility Management',
        intro: 'Integrated facility management is not automatically cheaper. What it changes is how costs and responsibility are organised.',
        left: {
          title: 'Several single-service contracts',
          items: [
            'Each vendor prices its own supervision and management fee',
            'Easy to compare one service at a time',
            'Gaps between vendors are managed by your team or committee',
          ],
        },
        right: {
          title: 'One integrated contract',
          items: [
            'Supervision and site management can be shared across services',
            'One management fee and one set of reports',
            'The site manager owns problems that sit between services',
          ],
        },
      },
      {
        kind: 'checklist',
        heading: 'How to Compare Facility Management Quotes',
        intro: 'Put every quote on the same plan before comparing the totals.',
        groups: [
          { title: 'Same deployment', items: ['Same roles and number of people per shift', 'Same relief cover for weekly offs and leave', 'Same supervision and site management'] },
          { title: 'Same coverage', items: ['Which systems are covered and by which model: resident, AMC or on-call', 'Which assets stay under existing OEM or vendor AMCs', 'How breakdowns outside the plan are charged'] },
          { title: 'Same inclusions', items: ['Materials, consumables and machines', 'Spares and parts for maintenance', 'Uniforms, safety gear and reporting'] },
          { title: 'Same compliance', items: ['Wages at or above statutory minimums', 'PF and ESIC on actual wages', 'How payments to deployed staff can be verified'] },
        ],
      },
      {
        kind: 'callout',
        heading: 'A low quote has to save money somewhere',
        text: 'If one quote is far below the others for the same deployment, check which line is missing: fewer people than the plan needs, no relief cover, no supervision, materials excluded, or wages and statutory contributions not being paid properly. As the principal employer, you can be exposed when a contractor fails on wages or contributions, so ask how compliance will be evidenced.',
      },
      {
        kind: 'prose',
        heading: 'Getting a Quote You Can Rely On',
        paragraphs: [
          'An accurate quote needs a site survey: the property type and size, the services you want, shift timings, the equipment on site and the contracts already in place. KARGAR quotes after a survey and, under our 100% financial transparency commitment, clients can ask what the deployed staff are paid.',
          'For the services themselves, see [facility management in Pune](/facility-management-company-pune), [facility management for housing societies](/facility-management-for-societies-pune) and [industrial facility management](/industrial-facility-management-pune). For housekeeping-only contracts, the [housekeeping cost guide](/resources/housekeeping-cost-pune) goes into more detail.',
        ],
      },
    ],
    faqs: [
      { question: 'How is facility management usually priced?', answer: 'Manpower is usually priced per person per month by role, technical coverage as a monthly AMC or per-visit charge, and a management fee on top. The exact structure differs by provider, which is why quotes should be compared line by line.' },
      { question: 'Is integrated facility management cheaper than separate vendors?', answer: 'Not always. It can reduce duplicated supervision and management fees, but its main benefit is one accountable provider. Compare it on the same deployment and coverage as your current contracts.' },
      { question: 'Can I get a facility management price without a site visit?', answer: 'You can get an indicative figure, but an accurate quote depends on deployment, shifts, equipment and existing contracts, which normally needs a site survey.' },
      { question: 'Does KARGAR publish facility management rates?', answer: 'No. Every quote is built from the site’s scope after a survey, so a published rate would not reflect what you would pay.' },
    ],
    relatedLinks: [
      { label: 'Facility Management Company in Pune', href: '/facility-management-company-pune' },
      { label: 'Housekeeping Cost in Pune', href: '/resources/housekeeping-cost-pune' },
      { label: 'Society Facility Management Checklist', href: '/resources/housing-society-facility-management-checklist' },
    ],
  },

  // ───────────────────────────── SOCIETY FM CHECKLIST ─────────────────────────────
  // Covers both selection and vendor handover (the proposed separate handover checklist is merged
  // here). Society administration items mirror the co-op services on the society FM page.
  {
    path: '/resources/housing-society-facility-management-checklist',
    breadcrumbLabel: 'Society FM Checklist',
    summary: 'A managing committee’s checklist for scoping, choosing and handing over to a facility management provider.',
    seo: {
      title: 'Housing Society FM Checklist',
      description:
        'A housing society facility management checklist for committees: scope, staffing, compliance, reporting and a clean handover from the outgoing vendor.',
      keywords: ['Housing Society Facility Management Checklist', 'Society Facility Management Checklist', 'Society Vendor Handover Checklist'],
    },
    h1: 'Housing Society Facility Management Checklist for Committees',
    standfirst: 'For managing committees in Pune moving to a new facility management provider, or reviewing the one they have.',
    datePublished: '2026-12-12',
    dateModified: '2026-12-12',
    intro: [
      'Committee members change every few years, but the society’s services have to run every day. A written checklist keeps the scope, the vendor’s obligations and the handover clear, whoever is on the committee. This one is in four parts: defining the scope, checking a provider, setting up reporting, and handing over from the outgoing vendor.',
    ],
    sections: [
      {
        kind: 'checklist',
        heading: '1. Define What the Society Needs',
        intro: 'List every service and asset before asking for proposals, so every provider prices the same scope.',
        groups: [
          { title: 'Services', items: ['Housekeeping of common areas, lobbies, lifts, staircases, basements and amenities', 'Security at gates and patrols, with visitor and vehicle management', 'Waste management with wet/dry segregation, and OWC operation if the society has one', 'Gardening and landscaping'] },
          { title: 'Technical assets', items: ['STP and WTP, with their capacity in KLD', 'Lifts, DG set, pumps and electrical panels', 'Fire alarm and fire-fighting systems, solar, CCTV and access control', 'Which assets already have an AMC, and with whom'] },
          { title: 'Amenities', items: ['Clubhouse, gym and swimming pool', 'Multi-level car parking, if any', 'Staff needed for each: gym instructor, lifeguard, MLCP operator'] },
        ],
      },
      {
        kind: 'checklist',
        heading: '2. Check the Provider',
        groups: [
          { title: 'People', items: ['Police verification and background checks before deployment', 'Who employs the staff, and how replacements are handled', 'Training: what is covered and who delivers it'] },
          { title: 'Compliance', items: ['Wages at or above statutory minimums', 'PF and ESIC on actual wages, with evidence', 'For security, the agency’s licence under the PSARA Act; see [choosing a security agency](/resources/how-to-choose-a-security-agency-pune)'] },
          { title: 'Structure', items: ['Who the committee’s day-to-day contact will be', 'Who supervises each service on each shift', 'How escalation works above the site team'] },
        ],
      },
      {
        kind: 'table',
        heading: '3. Agree Reporting and Escalation',
        intro: 'Decide what the committee receives and how often, and write it into the contract.',
        caption: 'Suggested reporting for a housing society facility management contract',
        columns: ['Report or record', 'Frequency', 'What it shows'],
        rows: [
          ['Staff attendance', 'Daily, reviewed monthly', 'Whether every post and shift was covered'],
          ['Visitor and vehicle registers', 'Kept daily', 'Who entered the society and when'],
          ['STP/WTP log', 'Daily', 'Plant operation and readings recorded by the operator'],
          ['Complaints and requests', 'Weekly', 'Requests raised by residents and when each was closed'],
          ['Maintenance record', 'Monthly', 'Planned maintenance done, breakdowns and pending items'],
          ['Performance review', 'Monthly or quarterly', 'Issues, improvements and scope changes, reviewed with the committee'],
        ],
        note: 'These are suggestions to adapt, not a statutory list. Your society’s bye-laws and the registrar’s requirements govern its own records.',
      },
      {
        kind: 'checklist',
        heading: '4. Hand Over From the Outgoing Vendor',
        printLabel: 'Print handover checklist',
        intro: 'Most problems in a vendor change come from things nobody listed. Collect these before the outgoing vendor leaves.',
        groups: [
          { title: 'Assets and keys', items: ['An asset list with the condition of each item', 'Keys, access cards and passwords for panels, CCTV and access control', 'Tools, machines and stock that belong to the society'] },
          { title: 'Records', items: ['Registers: visitors, vehicles, attendance, complaints', 'STP/WTP logs and maintenance records', 'AMC contracts, warranties and service-provider contacts'] },
          { title: 'Continuity', items: ['A changeover date, or a phased plan if contracts end at different times', 'Whether well-performing staff will be retained by the new provider', 'A short overlap or walk-through so the new team learns the site'] },
        ],
      },
      {
        kind: 'prose',
        heading: 'Where KARGAR Fits',
        paragraphs: [
          'Society management is where KARGAR built its practice. We set up a complete site organisation under one facility or site manager and also support co-operative society administration such as registration and handover, account audit and statutory documentation, conveyance and deemed conveyance, and AGM and registrar filings. See [facility management for housing societies](/facility-management-for-societies-pune), or the individual services: [society housekeeping](/society-housekeeping-services-pune), [society security](/society-security-services-pune) and [STP operation and maintenance](/stp-operation-maintenance-pune).',
        ],
      },
    ],
    faqs: [
      { question: 'Should a society hire one facility management company or separate vendors?', answer: 'Either can work. One provider gives the committee one point of accountability for gaps between services; separate vendors are easier to compare individually. Use the same scope list for both options.' },
      { question: 'What should a society ask the outgoing vendor to hand over?', answer: 'The asset list, keys and access credentials, registers and logs, AMC contracts and warranties, and any tools or stock that belong to the society.' },
      { question: 'How often should the committee review the facility management provider?', answer: 'A monthly or quarterly review against attendance, complaints, maintenance records and agreed scope works for most societies.' },
      { question: 'Can staff from the old vendor continue under the new one?', answer: 'Often, yes. Retaining staff who already know the society is worth discussing with the new provider, subject to their verification and employment process.' },
    ],
    relatedLinks: [
      { label: 'Facility Management for Societies', href: '/facility-management-for-societies-pune' },
      { label: 'Facility Management Cost in Pune', href: '/resources/facility-management-cost-pune' },
      { label: 'Choosing a Security Agency', href: '/resources/how-to-choose-a-security-agency-pune' },
    ],
  },
  // ───────────────────────────── SECURITY POST PLANNING (2026-12-17) ─────────────────────────────
  // Worksheet only: coverage hours from the buyer's own inputs. No statutory advice, no headcount
  // promise, no rates. The worked example numbers are checked in tests/worksheet-math.test.ts.
  {
    path: '/resources/security-guard-post-planning-pune',
    breadcrumbLabel: 'Security Post Planning Sheet',
    summary: 'A printable sheet to list each guard post with its hours, duties, backup and escalation, and add up the coverage hours before you ask for quotes.',
    seo: {
      title: 'Security Guard Post Planning',
      description:
        'Security guard post planning for Pune properties: a printable sheet to list each post with its hours, duties, backup and escalation, and add up coverage hours.',
      keywords: ['Security Guard Post Planning', 'Security Post Plan Pune', 'Security Guard Coverage Hours'],
    },
    h1: 'Security Guard Post Planning Sheet for Pune Properties',
    standfirst: 'For society committees, admin managers and plant teams who want to agree where guards are needed, and when, before comparing security agencies.',
    datePublished: '2026-12-17',
    dateModified: '2026-12-17',
    intro: [
      'A security quote is easier to judge when you already know what you are buying: which posts must be manned, for how many hours, on which days, and what each guard records. This sheet helps you write that down for your Pune property and adds up the coverage hours as you go. It does not decide how many guards you need; that comes from a roster review, explained below.',
    ],
    sections: [
      {
        kind: 'table',
        heading: 'Worked Example: One Gate and a Delivery Bay',
        intro: 'An illustrative site with a main gate that is always manned and a delivery bay that is open during the working day.',
        caption: 'Worked example of weekly coverage hours for two security posts',
        columns: ['Post', 'Hours manned', 'Days per week', 'Handover overlap', 'Weekly coverage'],
        rows: [
          ['Main gate', 'Round the clock (24 hours)', '7', '45 minutes a day (three handovers of 15 minutes)', '24.75 × 7 = 173.25 hours'],
          ['Delivery bay', '8:00 am to 6:00 pm (10 hours)', '6', 'None', '10 × 6 = 60 hours'],
          ['Total', '', '', '', '233.25 hours a week'],
        ],
        note: '233.25 hours is about 29 eight-hour shifts a week. That is a measure of coverage, not the number of guards: shift pattern, weekly offs, leave, relief cover and supervision still have to be planned.',
      },
      {
        kind: 'tool',
        heading: 'Plan Your Own Posts',
        intro: 'The sheet opens with the worked example. Change the values, add posts, or start blank, then print it for your committee or admin team. Nothing you type is saved or sent.',
        tool: 'security-post-plan',
      },
      {
        kind: 'checklist',
        heading: 'What to Write in Each Field',
        groups: [
          { title: 'Where and when', items: ['Post: one line per place a guard must stand or patrol, such as a gate, lobby, loading bay or round', 'Hours and days: when the post must be manned, not when the building is open', 'Handover overlap: the minutes per day one guard spends briefing the next'] },
          { title: 'What the post does', items: ['Duties: what the guard checks and what they record, for example a visitor log or material gate passes', 'Backup: who covers the post during breaks or a short absence', 'Escalation: who the guard calls first when something goes wrong'] },
        ],
      },
      {
        kind: 'callout',
        heading: 'From Coverage Hours to a Roster',
        text: 'Coverage hours tell you how much guarding the site needs. Turning them into a headcount means deciding shift lengths, weekly offs, leave and relief cover, and whether the site needs a supervisor, all within the labour rules that apply to the agency’s staff. That roster review is the security agency’s job, and this sheet is not legal or statutory advice. Ask each agency to show its roster against your post list, as our [guide to choosing a security agency](/resources/how-to-choose-a-security-agency-pune) recommends.',
      },
      {
        kind: 'prose',
        heading: 'Using the Sheet With KARGAR',
        paragraphs: [
          'Bring the printed sheet to the site assessment, or attach the details to your enquiry. We check the posts on the ground, then propose the roster, supervision and relief cover in writing. See how we set up [security guard services in Pune](/security-services-pune), and how posts work for [housing society security](/society-security-services-pune).',
        ],
      },
    ],
    faqs: [
      { question: 'Does the sheet tell me how many guards I need?', answer: 'No. It adds up coverage hours. The guard count also depends on the shift pattern, weekly offs, leave, relief cover and supervision, which are worked out in a roster review for your site.' },
      { question: 'Is anything I type saved or sent to KARGAR?', answer: 'No. The sheet works in your browser only. Nothing is stored or sent unless you choose to contact us separately.' },
      { question: 'How do I record a post that runs overnight?', answer: 'Enter the start time and an earlier end time, for example 8:00 pm to 8:00 am. Enter the same start and end time for a post that is manned round the clock.' },
    ],
    relatedLinks: [
      { label: 'Security Services in Pune', href: '/security-services-pune' },
      { label: 'Society Security Services', href: '/society-security-services-pune' },
      { label: 'Choosing a Security Agency', href: '/resources/how-to-choose-a-security-agency-pune' },
    ],
    cta: {
      enquiryService: 'security',
      heading: 'Request a Security Staffing Proposal',
      text: 'Send us your posts and hours. We check them at a site assessment and propose the roster, supervision and relief cover in writing.',
      label: 'Request a security staffing proposal',
    },
  },

  // ───────────────────────────── HOUSEKEEPING QUOTATION COMPARISON (2026-12-17) ─────────────────────────────
  // No market rates: amounts are typed by the buyer. Distinct from the cost guide (what drives
  // price), the choosing guide (vendor checks) and the staffing guide (headcount).
  {
    path: '/resources/housekeeping-quotation-comparison-pune',
    breadcrumbLabel: 'Comparing Housekeeping Quotations',
    summary: 'A printable side-by-side sheet for housekeeping quotations: coverage, supervision, leave cover, consumables, equipment, exclusions, tax and the monthly total.',
    seo: {
      title: 'Compare Housekeeping Quotes',
      description:
        'Housekeeping quotation comparison for Pune buyers: a printable sheet to line up coverage, supervision, leave cover, consumables, equipment, tax and totals.',
      keywords: ['Housekeeping Quotation Comparison', 'Compare Housekeeping Quotes Pune', 'Housekeeping Vendor Comparison'],
    },
    h1: 'How to Compare Housekeeping Quotations in Pune',
    standfirst: 'For admin managers, procurement teams and society committees holding two or three housekeeping quotations that do not quite match.',
    datePublished: '2026-12-17',
    dateModified: '2026-12-26',
    intro: [
      'Two housekeeping quotations for the same building can differ because they cover different things: one includes consumables and a supervisor, another leaves them out. Comparing the monthly totals alone hides that. This guide gives you one sheet to line the quotations up item by item, and a way to make their totals comparable.',
    ],
    sections: [
      {
        kind: 'prose',
        heading: 'How This Guide Differs From Our Other Guides',
        paragraphs: [
          'Our [housekeeping cost guide](/resources/housekeeping-cost-pune) explains what drives the price. The guide to [choosing a housekeeping company](/resources/how-to-choose-a-housekeeping-company-pune) covers the checks to make on a vendor, and the [staffing guide](/resources/how-many-housekeeping-staff) helps estimate headcount. This page is for the step after that: you have quotations in hand and need to compare them fairly.',
        ],
      },
      {
        kind: 'table',
        heading: 'Worked Example: Two Offers, One Difference',
        intro: 'An illustrative case. Both offers cover the same hours, staff and supervision. Only one includes consumables.',
        caption: 'Worked example comparing two housekeeping quotations that differ on consumables',
        columns: ['Item', 'Quote A', 'Quote B'],
        rows: [
          ['Coverage hours and staff', 'Same scope', 'Same scope'],
          ['Supervision', 'Same', 'Same'],
          ['Consumables (tissue, soap, liners, chemicals)', 'Not included', 'Included'],
          ['Monthly total, as quoted', 'Amount A', 'Amount B'],
          ['Comparable monthly total', 'Amount A + your own consumables estimate', 'Amount B'],
        ],
        note: 'If Amount A looks lower, check whether the gap is larger than what you would spend on consumables yourself. Use your own purchase records for that estimate; this guide does not assume a price.',
      },
      {
        kind: 'tool',
        heading: 'Compare Your Quotations',
        intro: 'Fill in one column per quotation, exactly as each one is written. Add your own estimate for anything a quotation excludes. Print the sheet for your committee or approval file. Nothing you type is saved or sent.',
        tool: 'housekeeping-quote-compare',
      },
      {
        kind: 'checklist',
        heading: 'Before You Fill In the Sheet',
        groups: [
          { title: 'Make the scope match', items: ['Ask every company to quote the same areas, hours and shifts', 'Ask each to state supervision: on-site, visiting or none', 'Ask how leave and absences are covered, and whether that is in the price'] },
          { title: 'Get it in writing', items: ['Which consumables, equipment and machines are included', 'What is excluded, such as deep cleaning or high-level glass', 'How tax is shown: as a separate line or included in the total'] },
          { title: 'Read the totals carefully', items: ['Compare totals on the same tax basis as each quotation states it', 'Add your estimate for excluded items before comparing', 'Ask about any figure you cannot explain rather than assuming'] },
        ],
      },
      {
        kind: 'prose',
        heading: 'Checking the PF and ESIC Lines',
        paragraphs: [
          'If a quotation lists PF and ESIC, look the company up yourself. The [EPFO establishment search](https://unifiedportal-emp.epfindia.gov.in/publicPortal/no-auth/misReport/home/loadEstSearchHome) and the [ESIC employer search](https://portal.esic.gov.in/EmployerSearch) are both public. Search by the exact legal name on the quotation, because trading names are often not listed.',
          'A listing shows that an employer is registered. It does not show that contributions are being paid for the people who will work at your site, so still ask each company for recent challans and how you can check them during the contract.',
        ],
      },
      {
        kind: 'prose',
        heading: 'Managed Contract and Manpower Quotations',
        paragraphs: [
          'A managed housekeeping contract and a manpower supply quotation are not the same product, so their totals are not directly comparable. In a managed contract the provider owns the scope, supervision and quality checks; with manpower supply your own team directs the staff. The [comparison of the two models](/housekeeping-services-pune#compare-staffing) on our housekeeping page shows who provides what. If you want staff only, see [housekeeping staff in Pune](/housekeeping-staff-pune).',
        ],
      },
    ],
    faqs: [
      { question: 'Why do two housekeeping quotations for the same building differ so much?', answer: 'Usually because they include different things: supervision, leave cover, consumables, equipment or the tax treatment. Lining them up item by item shows where the difference comes from.' },
      { question: 'Does this sheet include typical Pune rates?', answer: 'No. It compares the figures on your own quotations. A market rate would not reflect your site’s scope, hours or inclusions.' },
      { question: 'Is anything I type saved or sent to KARGAR?', answer: 'No. The sheet works in your browser only. Nothing is stored or sent unless you choose to contact us separately.' },
    ],
    relatedLinks: [
      { label: 'Housekeeping Cost in Pune', href: '/resources/housekeeping-cost-pune' },
      { label: 'Choosing a Housekeeping Company', href: '/resources/how-to-choose-a-housekeeping-company-pune' },
      { label: 'Office Housekeeping Services', href: '/office-housekeeping-services-pune' },
    ],
    cta: {
      enquiryService: 'housekeeping',
      heading: 'Request a Housekeeping Proposal',
      text: 'We survey the site, write the scope and staffing, and send a proposal that states what is included, so you can add it to your comparison.',
      label: 'Request a housekeeping proposal',
    },
  },

  // ───────────────────────────── WAREHOUSE HOUSEKEEPING CHECKLIST ─────────────────────────────
  {
    path: '/resources/warehouse-housekeeping-checklist',
    breadcrumbLabel: 'Warehouse Housekeeping Checklist',
    summary: 'Daily, weekly and monthly cleaning tasks for warehouse floors, racking, docks and staff areas.',
    seo: {
      title: 'Warehouse Cleaning Checklist',
      description:
        'A warehouse housekeeping checklist with daily, weekly and monthly tasks for floors, racking, docks and staff areas, plus 5S steps and safe floor cleaning.',
      keywords: ['Warehouse Housekeeping Checklist', 'Warehouse Cleaning Checklist', '5S in Warehouse'],
    },
    h1: 'Warehouse Housekeeping Checklist',
    standfirst: 'A working list for warehouse managers and supervisors. Adjust the areas and frequencies to your own site.',
    datePublished: '2026-12-23',
    dateModified: '2026-12-26',
    intro: [
      'Warehouse housekeeping means keeping floors, aisles, docks, storage areas and staff facilities clean, clear and in order. It matters because loose wrap, broken pallets, spills and dust can cause falls, damage stock and slow down picking.',
      'Use the checklist below as a starting point. Busy docks need attention more often than a reserve storage aisle, so set the frequency from traffic and not from floor area alone.',
    ],
    sections: [
      {
        kind: 'checklist',
        heading: 'Warehouse Cleaning Checklist',
        printLabel: 'Print cleaning checklist',
        groups: [
          { title: 'Daily', items: ['Clear shrink-wrap, straps and carton waste from aisles', 'Sweep picking aisles and dock areas', 'Clean up spills at once and mark the wet area', 'Empty bins at packing benches', 'Clean washrooms, pantry and rest areas', 'Check that exits and fire equipment are not blocked'] },
          { title: 'Weekly', items: ['Clean under the lowest rack level', 'Remove broken pallets', 'Wipe packing benches, handrails and switch areas', 'Clean dock doors and the area around dock plates', 'Clear the yard, drains and entrance'] },
          { title: 'Monthly', items: ['Clean less-used aisles and corners', 'Check floor markings and report worn lines', 'Look for signs of pests and leaks', 'Plan high-level dust removal with trained people and proper access equipment'] },
        ],
      },
      {
        kind: 'steps',
        heading: 'How to Clean a Warehouse Floor',
        steps: [
          { title: 'Close the area', description: 'Agree the time with the shift supervisor and keep people and vehicles out.' },
          { title: 'Remove loose waste', description: 'Pick up wrap, straps, nails and pallet pieces before sweeping.' },
          { title: 'Remove dust', description: 'Use a method that does not spread dust onto stock, such as a dust mop or an industrial vacuum.' },
          { title: 'Treat marks and spills', description: 'Use a cleaner suited to the floor and the spill. Follow the safety sheet for chemicals.' },
          { title: 'Dry and reopen', description: 'Reopen the aisle only when the floor is dry and the signs have been removed.' },
        ],
      },
      {
        kind: 'table',
        heading: '5S in Warehouse',
        intro: '5S is a simple method for keeping a workplace in order. Cleaning is only one of its five steps.',
        caption: 'The five steps of 5S with a warehouse example of each',
        columns: ['Step', 'Meaning', 'Warehouse example'],
        rows: [
          ['Sort', 'Remove what is not needed', 'Take damaged pallets and old cartons out of the aisles'],
          ['Set in order', 'Give everything a place', 'Mark bays for trolleys, bins and empty pallets'],
          ['Shine', 'Clean and inspect', 'Sweep the zone and report leaks or damage'],
          ['Standardise', 'Do it the same way each time', 'Use one checklist for every shift'],
          ['Sustain', 'Keep it going', 'Review the checklist with the supervisor every week'],
        ],
      },
      {
        kind: 'checklist',
        heading: 'Warehouse Housekeeping SOP',
        intro: 'A short standard operating procedure should answer these points.',
        groups: [
          { title: 'Who and when', items: ['Who cleans each zone', 'Time and frequency', 'Who signs the check'] },
          { title: 'How', items: ['Method and tools for each floor type', 'Approved chemicals and protective equipment', 'Where waste is taken'] },
          { title: 'If something is wrong', items: ['Whom to tell about spills, leaks or rack damage', 'When to close an aisle', 'How the fault is recorded'] },
        ],
      },
      {
        kind: 'prose',
        heading: 'Who Should Own Each Task',
        paragraphs: [
          'Cleaning slips when it is an extra job for people who already have one. Decide which tasks belong to a cleaner, which to the floor team and which to the gate. Helpers can clear wrap and pallets as they work, if it is written into the [warehouse manpower](/warehouse-manpower-services-in-pune) plan for the shift. Guards can report blocked exits, poor lighting and open dock doors on their rounds, which is part of [warehouse security](/warehouse-security-services-in-pune). Neither replaces a named person who cleans and signs the sheet.',
        ],
      },
    ],
    faqs: [
      { question: 'What is warehouse housekeeping?', answer: 'It is the routine work of keeping a warehouse clean, clear and in order, including floors, aisles, docks, waste, washrooms and staff areas.' },
      { question: 'Why is housekeeping important in a warehouse?', answer: 'It reduces trip and slip hazards, protects stock from dust and spills, keeps exits clear and helps picking run without interruptions.' },
      { question: 'Can I use this checklist as a PDF or in Excel?', answer: 'You can print this page to PDF from your browser, or copy the lists into a spreadsheet and add columns for zone, time and signature.' },
    ],
    relatedLinks: [
      { label: 'Industrial Housekeeping Services', href: '/industrial-housekeeping-services-pune' },
      { label: 'Warehouse Manpower Planning', href: '/resources/warehouse-manpower-planning' },
      { label: 'Office Housekeeping Checklist', href: '/resources/office-housekeeping-checklist' },
    ],
    cta: {
      enquiryService: 'housekeeping',
      heading: 'Request Warehouse Housekeeping',
      text: 'Share the floor area, number of docks and shift timings. We will visit the site and propose staff, tasks and a schedule.',
      label: 'Request warehouse housekeeping',
    },
  },

  // ───────────────────────────── WAREHOUSE MANPOWER PLANNING ─────────────────────────────
  {
    path: '/resources/warehouse-manpower-planning',
    breadcrumbLabel: 'Warehouse Manpower Planning',
    summary: 'How to calculate warehouse headcount from workload, work rate, shifts and absence, with a worked example.',
    seo: {
      title: 'Warehouse Manpower Planning',
      description:
        'Warehouse manpower planning explained: calculate staff from workload, work rate, shift hours and absence, with a worked example and a simple team structure.',
      keywords: ['Warehouse Manpower Planning', 'Warehouse Manpower Calculation', 'Warehouse Staff Structure'],
    },
    h1: 'Warehouse Manpower Planning',
    standfirst: 'A simple method for working out how many people each warehouse shift needs.',
    datePublished: '2026-12-23',
    dateModified: '2026-12-26',
    intro: [
      'Warehouse manpower planning starts with the work, not the floor area. Two warehouses of the same size can need very different teams if one ships full pallets and the other packs single orders.',
      'The method is to measure the work in one shift, divide it by what one person can do, and then add cover for absence and weekly offs. Use figures measured at your own site.',
    ],
    sections: [
      {
        kind: 'steps',
        heading: 'Warehouse Manpower Calculation',
        steps: [
          { title: 'List the tasks', description: 'Separate receiving, put-away, picking, packing, dispatch and support work.' },
          { title: 'Measure the volume', description: 'Count cartons, order lines or parcels per shift for each task.' },
          { title: 'Measure the work rate', description: 'Time several people over normal shifts and use the average, not the fastest result.' },
          { title: 'Use working hours', description: 'Take breaks, briefing and handover out of the shift length.' },
          { title: 'Divide and round up', description: 'People needed = volume divided by (rate per hour x working hours).' },
          { title: 'Add cover', description: 'Add people for weekly offs, leave and absence, based on your own attendance records.' },
        ],
      },
      {
        kind: 'table',
        heading: 'Warehouse Manpower Example',
        intro: 'These figures only show the arithmetic. They are not a benchmark or a KARGAR work rate.',
        caption: 'Illustrative calculation of pickers needed for one shift',
        columns: ['Step', 'Example figure', 'Result'],
        rows: [
          ['Order lines per shift', '2,400', '2,400 lines'],
          ['Lines per person per hour', '50', '50 lines'],
          ['Working hours after breaks', '7', '350 lines per person'],
          ['Pickers on duty', '2,400 divided by 350 = 6.86', '7 pickers'],
          ['Cover for a 7-day site with 6-day weeks', '7 x 7 divided by 6 = 8.17', '9 pickers on the roster'],
        ],
        note: 'Leave and absence are extra. Repeat the calculation for each task, because a person who is picking cannot also be counted at the packing bench.',
      },
      {
        kind: 'table',
        heading: 'Warehouse Staff Structure',
        caption: 'Common warehouse roles and responsibilities',
        columns: ['Role', 'Responsibility'],
        rows: [
          ['Warehouse manager', 'Overall output, safety, stock accuracy and cost'],
          ['Shift supervisor', 'Attendance, task allocation, daily targets and problems on the floor'],
          ['Receiving and put-away staff', 'Unloading checks, sorting and moving goods to storage'],
          ['Pickers', 'Collecting the right item and quantity'],
          ['Packers', 'Packing, labelling and passing parcels to dispatch'],
          ['Dispatch staff', 'Sorting, staging and vehicle handover'],
          ['Support staff', 'Housekeeping, [gate and dock security](/warehouse-security-services-in-pune) and maintenance. Plan these posts by hours to be covered, not by volume'],
        ],
      },
      {
        kind: 'cards',
        heading: 'Warehouse Supervisor Responsibilities',
        columns: 2,
        items: [
          { title: 'Before the shift', description: 'Check attendance, brief the team and assign zones or docks.' },
          { title: 'During the shift', description: 'Move people to where work is building up, and stop unsafe work.' },
          { title: 'At handover', description: 'Pass on pending orders, vehicles, damage and absences.' },
          { title: 'Every week', description: 'Compare planned and actual output, then correct the staffing plan.' },
        ],
      },
      {
        kind: 'checklist',
        heading: 'Warehouse Peak Planning',
        groups: [
          { title: 'Before the peak', items: ['Use last year’s daily volume, not the monthly average', 'Fix the dates and extra shifts', 'Allow time for verification and induction'] },
          { title: 'During the peak', items: ['Check output every few hours', 'Keep trained people on the critical tasks', 'Watch overtime and rest breaks'] },
          { title: 'After the peak', items: ['Record the actual headcount and output', 'Note where work piled up', 'Update the work rates in your plan'] },
        ],
      },
    ],
    faqs: [
      { question: 'How do I calculate manpower requirement in a warehouse?', answer: 'Divide the shift volume by the number of units one person can complete in the working hours. Round up, then add cover for weekly offs, leave and absence.' },
      { question: 'Can I do this in Excel?', answer: 'Yes. Use one row per task with columns for volume, rate per hour, working hours, people on duty and relief cover.' },
      { question: 'Should I plan from the average day or the busiest day?', answer: 'Plan the regular team from a normal busy day, and make a separate plan for known peaks.' },
    ],
    relatedLinks: [
      { label: 'Warehouse Manpower Services in Pune', href: '/warehouse-manpower-services-in-pune' },
      { label: 'Loading Unloading Labour in Pune', href: '/loading-unloading-labour-contractor-in-pune' },
      { label: 'Warehouse Housekeeping Checklist', href: '/resources/warehouse-housekeeping-checklist' },
    ],
    cta: {
      enquiryService: 'staffing',
      heading: 'Request Warehouse Manpower',
      text: 'Share your shift volume, timings and roles. We will visit the site and send a staffing proposal.',
      label: 'Request warehouse manpower',
    },
  },
];

export const guidePagesByPath: Record<string, GuidePageContent> = Object.fromEntries(
  guidePageList.map((guide) => [guide.path, guide]),
);
