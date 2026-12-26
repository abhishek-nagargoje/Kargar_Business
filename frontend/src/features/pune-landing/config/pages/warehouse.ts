import type { PageReview, PuneLandingPageContent } from '../../domain/types';
import { heroImages } from '../heroImages';

const reviewed = (pendingFacts: string[]): PageReview => ({
  status: 'published',
  owner: 'Operations head (service facts) with marketing (search and copy)',
  lastReviewed: '2026-12-23',
  pendingFacts,
});

const FM_PILLAR = { label: 'Facility Management Company Pune', href: '/facility-management-company-pune' };
const SECURITY_PILLAR = { label: 'Security Services Pune', href: '/security-services-pune' };

/**
 * Warehouse service pages. The URL and H1 use the target keyword word for word (owner's rule, 2026-12-23).
 *
 * NOT claimed until the business supplies evidence: PSARA licence, warehouse clients, headcounts,
 * prices, deployment times, forklift operators, or how the Mathadi Act applies to a site.
 */
export const warehousePages: PuneLandingPageContent[] = [
  // ───────────────────────────── WAREHOUSE SECURITY ─────────────────────────────
  {
    path: '/warehouse-security-services-in-pune',
    cluster: 'security',
    parent: SECURITY_PILLAR,
    breadcrumbLabel: 'Warehouse Security',
    summary: 'Gate, dock and night guards for warehouses, godowns and distribution centres in Pune.',
    seo: {
      description:
        'Warehouse security services in Pune for godowns and distribution centres: gate and dock guards, vehicle checks, dispatch records and planned night patrols.',
      keywords: ['Warehouse Security Services in Pune', 'Warehouse Security Guard Services', 'Security Guard for Warehouse', 'Godown Security Services'],
    },
    h1: 'Warehouse Security Services in Pune',
    heroSubtitle:
      'Police-verified guards for warehouses, godowns and distribution centres, posted where goods, vehicles and people change hands.',
    heroImage: heroImages.security,
    intro: [
      'KARGAR provides warehouse security services in Pune for storage sites, godowns, distribution centres and factory finished-goods stores. Warehouse losses are often quiet: a carton that was never recorded, a vehicle that left without a check, or a side door left open after a late dispatch. Guards are most useful at the points where goods change hands.',
      'We start with a site walk, agree the guard posts and shifts with you, and write down what each guard must check. Guards are KARGAR employees, police-verified before deployment, with PF and ESIC handled by us.',
    ],
    sections: [
      {
        kind: 'table',
        heading: 'Warehouse Security Guard Posts',
        intro: 'Few warehouses need every post. The list is a starting point for the site walk.',
        caption: 'Guard posts in a warehouse, what the guard checks and what is recorded',
        columns: ['Post', 'What the guard checks', 'What is recorded'],
        rows: [
          ['Vehicle gate', 'Vehicle number, driver identity and delivery papers', 'Arrival and exit times'],
          ['Dock doors', 'Only the allotted vehicle is at the dock, and unused doors stay shut', 'Dock used and any exception'],
          ['Dispatch bay', 'The vehicle leaves with the document your procedure asks for', 'Document number and exit time'],
          ['Returns area', 'Returned goods are kept apart from outgoing goods', 'Returns received at the gate'],
          ['Staff entry', 'Identity, visitor passes and your bag-check policy', 'Attendance and visitor entries'],
          ['Yard and boundary', 'Fence, lighting, parked vehicles and side doors', 'Patrol times and faults found'],
        ],
        note: 'To list your own posts and add up the hours, use the [security guard post planning sheet](/resources/security-guard-post-planning-pune).',
      },
      {
        kind: 'steps',
        heading: 'How a Truck Is Checked',
        intro: 'The checks follow your own procedure. A typical visit runs like this.',
        steps: [
          { title: 'Arrival', description: 'The guard records the vehicle, driver and papers, and tells the dock team.' },
          { title: 'Dock allocation', description: 'The vehicle waits in the yard until your team allots a dock.' },
          { title: 'Seal check', description: 'If your procedure uses seals, the seal number is compared with the paperwork before the doors open. A broken or mismatched seal is noted and reported, and the vehicle waits until your team decides what to do.' },
          { title: 'Loading or unloading', description: 'The dock stays limited to the people assigned to that vehicle.' },
          { title: 'Exit', description: 'The guard compares the vehicle with the dispatch document or gate pass, then records the exit.' },
        ],
      },
      {
        kind: 'prose',
        heading: 'Godown Security Services',
        paragraphs: [
          'A small godown may need only one post. The plan then has to settle who holds the keys, how opening and closing are recorded, and whom the guard calls at night. One post that must be manned round the clock still needs several guards, because shifts and weekly offs have to be covered.',
          'If your godown has a second gate, a separate loading area or a yard that cannot be seen from the main post, we discuss whether one guard is enough or whether patrol rounds should be added.',
        ],
      },
      {
        kind: 'cards',
        heading: 'Night Security for Warehouses',
        columns: 2,
        items: [
          { title: 'Patrol rounds', description: 'Fixed points are checked at agreed intervals, including dock shutters, emergency exits and the rear boundary.' },
          { title: 'Late vehicles', description: 'Trucks arriving after hours are handled by a written rule: who may allow entry and where the vehicle waits.' },
          { title: 'Call list', description: 'Each post keeps the numbers for your manager, the supervisor and emergency services, with the order to call them.' },
          { title: 'Morning handover', description: 'Open entries, vehicles still inside and faults found overnight are passed to the day shift.' },
        ],
      },
      {
        kind: 'checklist',
        heading: 'Warehouse Theft Prevention Checklist',
        intro: 'Guards help most when the site’s own controls are in place too.',
        groups: [
          { title: 'Gate and yard', items: ['One controlled gate for goods vehicles', 'Drivers kept out of storage aisles', 'Working lights at the gate, docks and rear boundary'] },
          { title: 'Dock and dispatch', items: ['Dock doors shut when not in use', 'Counts signed by your stock team', 'No vehicle leaves without an approved document'] },
          { title: 'People and records', items: ['A written search and bag-check policy applied to everyone equally', 'A key register', 'Incident notes reviewed with the supervisor'] },
        ],
      },
      {
        kind: 'prose',
        heading: 'Warehouse Security Areas in Pune',
        paragraphs: [
          'We operate from Baner and plan guarding for sites across Pune and Pimpri-Chinchwad, including industrial areas such as Chakan, Bhosari and Talegaon. Coverage for a specific site is confirmed during the site visit.',
          'For production plants with contractor gates and shift changeovers, see [industrial security services in Pune](/industrial-security-services-pune). The same site can also take [warehouse manpower](/warehouse-manpower-services-in-pune) and [warehouse housekeeping](/industrial-housekeeping-services-pune) from KARGAR. If you are setting shift numbers at the same time, our [warehouse manpower planning guide](/resources/warehouse-manpower-planning) shows the calculation.',
        ],
      },
    ],
    faqs: [
      { question: 'What does a warehouse security guard do?', answer: 'A warehouse guard controls entry and exit, checks vehicles and documents against your procedure, watches the docks, patrols the yard and records incidents.' },
      { question: 'How many guards does a warehouse need?', answer: 'It depends on the number of gates, active docks, working hours and yard size. We work it out from posts and shifts during the site visit.' },
      { question: 'Do guards count stock?', answer: 'No. Stock counts stay with your warehouse team. Guards check vehicles and documents as your procedure requires.' },
      { question: 'Can guards monitor our CCTV?', answer: 'Yes. A surveillance operator can be posted at a monitoring desk that uses your cameras.' },
      { question: 'Do you provide security for small godowns?', answer: 'Yes. A godown can start with one post. The site visit settles the hours, key control and relief cover.' },
    ],
    relatedLinks: [
      { label: 'Industrial Security Services', href: '/industrial-security-services-pune' },
      { label: 'Warehouse Manpower Services', href: '/warehouse-manpower-services-in-pune' },
      { label: 'Industrial Housekeeping Services', href: '/industrial-housekeeping-services-pune' },
      { label: 'Guard Post Planning Sheet', href: '/resources/security-guard-post-planning-pune' },
    ],
    ctaHeading: 'Get a Warehouse Security Plan',
    ctaText: 'Share your locality, number of gates and dock doors, working hours and current security arrangement. We will arrange a site visit and send a written post plan.',
    ctaLabel: 'Request Warehouse Security',
    serviceType: 'Warehouse Security Services',
    enquiryService: 'security',
    review: reviewed(['PSARA licence number and validity', 'Warehouse client reference and site photographs']),
  },

  // ───────────────────────────── WAREHOUSE MANPOWER ─────────────────────────────
  {
    path: '/warehouse-manpower-services-in-pune',
    cluster: 'facility-management',
    parent: FM_PILLAR,
    breadcrumbLabel: 'Warehouse Manpower',
    summary: 'Warehouse helpers, pickers, packers and supervisors for sites in Pune, on KARGAR’s payroll.',
    seo: {
      description:
        'Warehouse manpower services in Pune: helpers, pickers, packers and supervisors on KARGAR’s payroll, police-verified, with attendance, PF and ESIC handled.',
      keywords: ['Warehouse Manpower Services in Pune', 'Warehouse Staffing Services in Pune', 'Warehouse Labour Contractor in Pune', 'Picker Packer Manpower in Pune'],
    },
    h1: 'Warehouse Manpower Services in Pune',
    heroSubtitle:
      'Helpers, pickers, packers and supervisors for warehouses and distribution centres, employed and verified by KARGAR.',
    heroImage: heroImages.meeting,
    intro: [
      'KARGAR provides warehouse manpower services in Pune for storage sites, distribution centres, fulfilment operations and factory stores. Warehouse work rises and falls with inbound trucks, dispatch cut-offs and sale periods, so the staffing plan has to follow the shift and not only a monthly headcount.',
      'We supply people and supervision. Your business keeps control of stock, systems and transport. We do not offer storage space, freight or warehouse software.',
    ],
    sections: [
      {
        kind: 'table',
        heading: 'Warehouse Manpower Roles',
        intro: 'Tell us which roles you need. The number for each shift is agreed after we understand your volumes.',
        caption: 'Warehouse manpower roles, their work and where they are placed',
        columns: ['Role', 'Main work', 'Where'],
        rows: [
          ['Warehouse helper', 'Moving, stacking, put-away and general floor support', 'Receiving and storage'],
          ['Picker', 'Collecting items against a pick list and checking item and quantity', 'Storage aisles'],
          ['Packer', 'Packing, sealing and labelling to your standard', 'Packing benches'],
          ['Sorter and dispatch helper', 'Sorting by route or courier and staging for loading', 'Dispatch area'],
          ['Shift supervisor', 'Attendance, work allocation and daily reporting', 'Whole shift'],
        ],
        note: 'For truck and container work, see [loading and unloading labour in Pune](/loading-unloading-labour-contractor-in-pune). If helpers will also keep aisles and docks clear, agree the tasks from our [warehouse housekeeping checklist](/resources/warehouse-housekeeping-checklist).',
      },
      {
        kind: 'cards',
        heading: 'Picker Packer Manpower in Pune',
        intro: 'Picking and packing errors reach your customer, so these roles need clear instructions from the first shift.',
        columns: 3,
        items: [
          { title: 'Order picking', description: 'Staff work from your pick list or scanner, check the item and quantity, and move picked goods to packing.' },
          { title: 'Packing and labelling', description: 'Staff pack to your sample or standard, seal and label each parcel, and keep the bench clear of waste.' },
          { title: 'Sorting and dispatch', description: 'Parcels are grouped by route or courier and staged for the vehicle, with your team confirming the count.' },
        ],
      },
      {
        kind: 'steps',
        heading: 'How Warehouse Staffing Works',
        steps: [
          { title: 'Site visit', description: 'We look at the layout, shifts, volumes and the work you want covered.' },
          { title: 'Role and shift plan', description: 'Roles, numbers, timings and reporting lines are written down and agreed.' },
          { title: 'Verification and induction', description: 'Staff are police-verified before deployment, then inducted on your safety and site rules.' },
          { title: 'Start of work', description: 'Attendance is checked against the plan, and people are allotted to zones or tasks.' },
          { title: 'Review', description: 'Attendance, absence and work quality are reviewed with you, and the plan is adjusted.' },
        ],
      },
      {
        kind: 'compare',
        heading: 'Direct Hiring or a Warehouse Labour Contractor',
        left: {
          title: 'Hiring directly',
          items: ['You recruit for every role and every exit', 'Your team runs verification, attendance and payroll', 'You arrange cover when someone is absent'],
        },
        right: {
          title: 'Contracting through KARGAR',
          items: ['One provider for the agreed warehouse roles', 'Staff are employed and paid by KARGAR, with PF and ESIC handled', 'Relief cover is planned with you before work starts'],
        },
      },
      {
        kind: 'checklist',
        heading: 'Warehouse Manpower Planning',
        intro: 'These details lead to a better proposal. Our [warehouse manpower planning guide](/resources/warehouse-manpower-planning) shows how to turn them into a headcount.',
        groups: [
          { title: 'Volume', items: ['Orders, cartons or tonnes per shift', 'Inbound trucks per day', 'Peak dates and expected increase'] },
          { title: 'Shifts', items: ['Working hours and weekly off', 'Dispatch cut-off times', 'Night work, if any'] },
          { title: 'Site', items: ['Locality and floor layout', 'Scanners or systems staff must learn', 'Safety rules and protective equipment'] },
        ],
      },
      {
        kind: 'prose',
        heading: 'Warehouse Labour Compliance',
        paragraphs: [
          'When you use contract labour, your company may still carry duties as the principal employer. Ask any contractor for proof of PF and ESIC payments, wage records, attendance and the registrations that apply to your site. KARGAR staff are on our payroll, and you can ask what the people at your site are paid.',
          'We operate from Baner and plan manpower for sites across Pune and Pimpri-Chinchwad, including Chakan, Bhosari, Talegaon and Hadapsar. Coverage and numbers for each site are confirmed after the visit. For office, technical or front-desk roles, see [facility staffing services in Pune](/facility-staffing-services-pune).',
        ],
      },
    ],
    faqs: [
      { question: 'Do you provide warehouse space or transport?', answer: 'No. We provide people and supervision for your warehouse. Storage, transport and software stay with you or your logistics partner.' },
      { question: 'Who employs the warehouse staff?', answer: 'KARGAR does. We handle police verification, wages, PF and ESIC for the people we deploy.' },
      { question: 'Can we ask for extra staff during a sale period?', answer: 'Yes. Share the dates and expected volume early. We confirm in writing the number we can provide.' },
      { question: 'Will pickers and packers know our system?', answer: 'Your team trains them on your scanners and software during induction. We cover general conduct, safety and attendance.' },
      { question: 'Can security and housekeeping be added?', answer: 'Yes. See [warehouse security](/warehouse-security-services-in-pune) and [industrial housekeeping](/industrial-housekeeping-services-pune).' },
      { question: 'Are you hiring warehouse workers?', answer: 'This page is for companies that need staff. If you are looking for a job, email your details to hrdesk@kargar.co.in.' },
    ],
    relatedLinks: [
      { label: 'Loading Unloading Labour', href: '/loading-unloading-labour-contractor-in-pune' },
      { label: 'Warehouse Security Services', href: '/warehouse-security-services-in-pune' },
      { label: 'Industrial Facility Management', href: '/industrial-facility-management-pune' },
      { label: 'Warehouse Manpower Planning Guide', href: '/resources/warehouse-manpower-planning' },
    ],
    ctaHeading: 'Request Warehouse Manpower',
    ctaText: 'Share the roles, number of people per shift, timings and locality. We will arrange a site visit and send a staffing proposal.',
    ctaLabel: 'Request Warehouse Manpower',
    serviceType: 'Warehouse Manpower Supply',
    enquiryService: 'staffing',
    showInFooter: true,
    review: reviewed(['Roles, minimum team size and notice for extra staff', 'Contract labour licence position']),
  },

  // ───────────────────────────── LOADING AND UNLOADING ─────────────────────────────
  {
    path: '/loading-unloading-labour-contractor-in-pune',
    cluster: 'facility-management',
    parent: FM_PILLAR,
    breadcrumbLabel: 'Loading Unloading Labour',
    summary: 'Loading and unloading labour for warehouses, factories and other business sites in Pune.',
    seo: {
      description:
        'Loading unloading labour contractor in Pune for warehouses and factories: teams for trucks, containers and dock work on contract. Not for house shifting.',
      keywords: ['Loading Unloading Labour Contractor in Pune', 'Loader Unloader Manpower Supply in Pune', 'Truck Unloading Labour', 'Container Unloading Labour'],
    },
    h1: 'Loading Unloading Labour Contractor in Pune',
    heroSubtitle:
      'Loading and unloading teams for warehouses, factories and distribution centres. This is a contract service for businesses, not house shifting.',
    heroImage: heroImages.building,
    intro: [
      'KARGAR works as a loading unloading labour contractor in Pune for business sites that receive or dispatch goods. A late or short team at the dock holds up vehicles, blocks the yard and pushes dispatch past its cut-off. The work needs the right number of people, at the right hours, with one person responsible for them.',
      'We do not provide packers and movers, transport, household shifting or construction labour. Your business arranges the vehicles and goods, and we agree the labour, timings and supervision with you.',
    ],
    sections: [
      {
        kind: 'cards',
        heading: 'Loading and Unloading Services',
        intro: 'The exact work, goods and weights are agreed for each site before a team is assigned.',
        columns: 3,
        items: [
          { title: 'Truck loading and unloading', description: 'Cartons, bags and packed goods moved between the vehicle and the dock or staging area.' },
          { title: 'Container unloading', description: 'Cartons removed in a planned order, then sorted or stacked as your receiving team directs.' },
          { title: 'Stacking and shifting', description: 'Goods stacked, restacked or moved by hand inside the warehouse, within agreed height and weight limits.' },
        ],
      },
      {
        kind: 'table',
        heading: 'Loading Labour for Regular and Peak Work',
        caption: 'Ways to plan a loading and unloading team',
        columns: ['Need', 'How it is planned', 'What we need from you'],
        rows: [
          ['Trucks every day', 'A regular team for each shift', 'Average vehicles per shift and dock hours'],
          ['Busy days or month-end', 'Extra people for agreed dates', 'Dates and expected volume, as early as possible'],
          ['Container arrivals', 'A team booked around the arrival time', 'Container size, packing type and unloading area'],
        ],
        note: 'To turn vehicles and cartons per shift into a team size, use our [warehouse manpower planning guide](/resources/warehouse-manpower-planning). For pickers, packers and floor helpers, see [warehouse manpower services in Pune](/warehouse-manpower-services-in-pune).',
      },
      {
        kind: 'cards',
        heading: 'Loading Supervisor Duties',
        columns: 2,
        items: [
          { title: 'Team allocation', description: 'People are assigned to vehicles or docks at the start of the shift.' },
          { title: 'Safe lifting', description: 'Heavy items are lifted by two or more people, or moved with suitable equipment.' },
          { title: 'Damage reporting', description: 'Damaged cartons are set aside and shown to your team before the vehicle leaves.' },
          { title: 'Vehicle record', description: 'Start and finish times are noted so that delays can be traced.' },
        ],
      },
      {
        kind: 'checklist',
        heading: 'Safe Loading and Unloading',
        intro: 'Safety needs action from both sides. These points are settled before work begins.',
        groups: [
          { title: 'People', items: ['Suitable footwear and gloves', 'A briefing on lifting and stacking', 'Rest breaks and drinking water'] },
          { title: 'Dock', items: ['Vehicle parked, braked and switched off', 'Clear, dry and well-lit walkway', 'Ramp or dock plate in good condition'] },
          { title: 'Goods', items: ['Weights marked on heavy items', 'Fragile or hazardous goods declared in advance', 'Stacking height agreed'] },
        ],
      },
      {
        kind: 'table',
        heading: 'Loading and Unloading Labour Charges',
        intro: 'We do not publish one rate, because the same truck can need very different effort. These factors decide the quotation.',
        caption: 'Factors that affect loading and unloading labour charges',
        columns: ['Factor', 'Why it matters'],
        rows: [
          ['Weight and packing', 'Loose cartons, heavy bags and large items need different team sizes'],
          ['Vehicles per shift', 'Steady work is easier to staff than a few unplanned arrivals'],
          ['Dock and distance', 'A raised dock is quicker than lifting from ground level or carrying over a distance'],
          ['Timing', 'Night work, holidays and waiting time affect the plan'],
          ['Equipment', 'Trolleys, pallet trucks and who supplies them are agreed in the scope'],
        ],
      },
      {
        kind: 'callout',
        heading: 'Mathadi Act and Loading Work',
        text: 'Maharashtra has a separate law for mathadi, hamal and other manual workers, passed in 1969 and run through statutory boards. Whether it applies depends on the type of work and the site. Have this checked for your site before you appoint any loading contractor. We settle the registration position with you before work starts.',
      },
      {
        kind: 'prose',
        heading: 'Loading Unloading Labour Areas in Pune',
        paragraphs: [
          'We take enquiries from warehouses, factories, transport hubs and distribution centres across Pune and Pimpri-Chinchwad, including Chakan, Bhosari, Talegaon and Hadapsar. We confirm whether we can cover your site after checking the location, timings and type of goods.',
          'If theft or vehicle control at the dock is also a concern, add [warehouse security services in Pune](/warehouse-security-services-in-pune).',
        ],
      },
    ],
    faqs: [
      { question: 'Do you help with house shifting?', answer: 'No. We provide loading and unloading labour to warehouses, factories and other business sites on contract.' },
      { question: 'What are the loading and unloading labour charges?', answer: 'Charges depend on weight, packing, vehicles per shift, dock access and timing. We quote after checking the work.' },
      { question: 'Do you bring trolleys or forklifts?', answer: 'Equipment is agreed in the scope before work starts. Do not assume it is included unless it is written in the proposal.' },
      { question: 'Can we get labour for container unloading?', answer: 'Yes. Share the container size, type of packing, arrival time and unloading area so that the team can be planned.' },
      { question: 'What is loading and unloading in a warehouse?', answer: 'Unloading moves incoming goods from a vehicle to the receiving area. Loading moves checked goods from the staging area to the outgoing vehicle.' },
    ],
    relatedLinks: [
      { label: 'Warehouse Manpower Services', href: '/warehouse-manpower-services-in-pune' },
      { label: 'Warehouse Security Services', href: '/warehouse-security-services-in-pune' },
      { label: 'Facility Staffing Services', href: '/facility-staffing-services-pune' },
    ],
    ctaHeading: 'Request Loading Unloading Labour',
    ctaText: 'Share your locality, type of goods, vehicles per day and working hours. We will confirm whether we can cover the site and send a proposal.',
    ctaLabel: 'Request Loading Labour',
    serviceType: 'Loading and Unloading Labour',
    enquiryService: 'staffing',
    review: reviewed(['Mathadi Act and Board position (labour lawyer)', 'Work types, equipment and charging basis']),
  },
];
