import type { PageReview, PuneLandingPageContent } from '../../domain/types';
import { heroImages } from '../heroImages';

/**
 * Specialist commercial pages added 2026-12-12 (seo/kargar-ranking-recovery-2026-12).
 * Each page owns one buyer intent that no existing page answers:
 *  - Industrial FM = several services combined for a plant or warehouse (the existing industrial
 *    housekeeping and industrial security pages each cover one service only).
 *  - Technical manpower = technician roles supplied to work under the client's direction (the
 *    facility staffing page lists these roles in one table row; the maintenance pages sell a
 *    KARGAR-owned maintenance scope, not staff).
 *
 * Fact rules (seo-audit/SEO_CONTENT_PLAN.md §0): every service and role named here is in the Company
 * Brochure p.2 (hard/soft/support services, sectors incl. manufacturing) or the Company Profile
 * org-structure pages; police verification and PF/ESIC compliance come from companyTrust.ts. Nothing
 * here names a client, plant, location of a client site, headcount, licence, certification, price or
 * response time. Open questions for the business are listed in each page's `review.pendingFacts`.
 *
 * Kept in their own file so sitemap lastmod for these pages tracks this file only.
 */

const FM_PILLAR = { label: 'Facility Management Pune', href: '/facility-management-company-pune' };
const MAINTENANCE_PILLAR = { label: 'Facility Maintenance Pune', href: '/facility-maintenance-services-pune' };

const REVIEW: PageReview = {
  status: 'published',
  owner: 'Operations head (service facts) with marketing (search and copy)',
  lastReviewed: '2026-12-12',
};

export const specialistPages: PuneLandingPageContent[] = [
  // ───────────────────────────── INDUSTRIAL FM ─────────────────────────────
  {
    path: '/industrial-facility-management-pune',
    cluster: 'facility-management',
    parent: FM_PILLAR,
    breadcrumbLabel: 'Industrial Facility Management',
    summary: 'Housekeeping, gate security, utilities maintenance and support staff for plants and warehouses, under one site team.',
    seo: {
      title: 'Industrial Facility Management',
      description:
        'Industrial facility management in Pune for plants and warehouses: shift housekeeping, gate security, utilities maintenance and technicians under one site team.',
      keywords: ['Industrial Facility Management Pune', 'Factory Facility Management Pune', 'Manufacturing Facility Management Pune'],
    },
    eyebrow: 'Plants and Warehouses',
    h1: 'Industrial Facility Management Services in Pune',
    heroSubtitle:
      'For plant heads, admin and EHS managers who run a manufacturing unit or warehouse: the non-production services that keep the site working, combined under one contract and one site manager.',
    heroImage: heroImages.technicians,
    intro: [
      'Industrial facility management is everything a plant needs to run that is not production itself: keeping the shop-floor aisles, canteens and washrooms clean across shifts, controlling the gates, keeping utilities such as power distribution, DG sets, water and fire systems maintained, and providing the support staff around them. Manufacturing is one of the six sectors KARGAR serves, and these services can be combined under one KARGAR site manager.',
      'Most plants start with separate vendors for housekeeping, security and each maintenance trade. Combining them gives the plant one contract to manage, one reporting line and one team that coordinates across shift changes. You can also take a single service first: see [industrial housekeeping](/industrial-housekeeping-services-pune) and [industrial security](/industrial-security-services-pune). To discuss a combined scope, [request a site survey](/contact-us#contact-form).',
    ],
    sections: [
      {
        kind: 'table',
        heading: 'What an Industrial Facility Management Contract Can Cover',
        intro: 'Not every plant needs every line. The scope is written after a walk-through of your site and is usually built from these service groups.',
        caption: 'Industrial facility management service groups and typical scope',
        columns: ['Service group', 'Typical scope at a plant or warehouse'],
        rows: [
          ['Housekeeping', 'Shop-floor aisles and walkways, canteens, washrooms and change rooms timed to shift changes, admin block, stores and loading areas, plant surroundings, wet/dry waste segregation. See [industrial housekeeping](/industrial-housekeeping-services-pune).'],
          ['Security', 'Main, material and contractor gates, gate-pass checks against your procedure, visitor and vehicle logs, perimeter patrols across shifts. See [industrial security](/industrial-security-services-pune).'],
          ['Electrical and power', 'LT panels, distribution boards, cabling, UPS rooms and batteries, DG operation and maintenance. See [electrical maintenance](/electrical-maintenance-services-pune).'],
          ['Water and utilities', 'Plumbing and water systems, STP/WTP operation. See [STP operation and maintenance](/stp-operation-maintenance-pune).'],
          ['Fire and building systems', 'Fire alarm and fire-fighting system maintenance, [HVAC maintenance](/hvac-maintenance-services-pune) for admin and amenity areas (AHU, FCU, VRV/VRF), BMS monitoring where installed'],
          ['Maintenance planning', 'Planned preventive maintenance as per OEM schedules and coordination of breakdown maintenance with OEMs and specialist vendors. See [facility maintenance](/facility-maintenance-services-pune).'],
          ['Support services', 'Helpdesk and ticketing, statutory documentation and registers, daily, weekly and monthly reporting, tools, tackles and consumables'],
          ['Grounds', 'Landscaping and horticulture for plant greens. See [landscaping](/landscaping-services-pune).'],
        ],
      },
      {
        kind: 'cards',
        heading: 'How a Plant Differs From an Office',
        intro: 'The services are the same names as in an office building. What changes is how they have to be run.',
        columns: 2,
        items: [
          { title: 'Everything follows the shift pattern', description: 'Canteens, washrooms and gates are busiest at shift changes, so housekeeping rounds, guard deployment and relief cover are planned around your shift timings rather than office hours.' },
          { title: 'Safety rules apply to every person', description: 'Staff are inducted on your plant’s safety rules, restricted zones and PPE before they start, and safety is one of the three tracks of KARGAR’s year-round training, alongside skill and behavioural training.' },
          { title: 'Utilities affect production', description: 'A panel, DG set or water system failure in a plant stops more than comfort. That is why preventive maintenance as per OEM schedules, and clear breakdown escalation, are written into the scope.' },
          { title: 'Contract labour compliance matters', description: 'Plants are usually the principal employer for large contract workforces. KARGAR employs the staff it deploys and handles police verification, PF and ESIC, which is worth checking with any provider you consider.' },
        ],
      },
      {
        kind: 'compare',
        heading: 'Who Looks After What',
        intro: 'Plants usually keep production engineering in house. Agreeing this boundary at the start avoids gaps between your maintenance team and the facility team.',
        left: {
          title: 'Usually stays with your plant team or OEMs',
          items: [
            'Production machinery and process equipment',
            'Process-specific utilities your engineering team already runs',
            'Approvals, permits to work and safety sign-offs for your site',
          ],
        },
        right: {
          title: 'Can be handed to KARGAR',
          items: [
            'Housekeeping of areas, amenities and surroundings',
            'Gate, perimeter and visitor security',
            'Facility systems: electrical distribution, DG, UPS, water, STP/WTP, fire systems, HVAC in non-process areas',
            'Support services, reporting and consumables',
          ],
        },
      },
      {
        kind: 'steps',
        heading: 'Moving a Plant to One Facility Management Contract',
        steps: [
          { title: 'Site walk-through', description: 'We walk the plant with your admin, EHS and maintenance leads and list every service and vendor in place today, by area and by shift.' },
          { title: 'Scope and boundary', description: 'We write the combined scope, the shift-wise deployment and the line between your in-house maintenance and the facility team.' },
          { title: 'Phased changeover', description: 'Services can move together or one at a time as existing contracts end, so the gates and amenities are never uncovered.' },
          { title: 'Induction and handover', description: 'Staff are inducted on your safety rules before deployment, and the site manager takes over reporting and escalation for every service in the contract.' },
        ],
      },
      {
        kind: 'prose',
        heading: 'Warehouses and Logistics Facilities',
        paragraphs: [
          'The same model applies to warehouses, with a different emphasis: floor cleaning and dust control around racking and loading areas, [industrial security services](/industrial-security-services-pune) built around vehicle movement and material gate passes, and upkeep of power, lighting, water and fire systems. Warehouses often run longer hours than offices, so coverage is planned shift by shift in the same way as a plant.',
        ],
      },
      {
        kind: 'prose',
        heading: 'Plants Across Pune and Pimpri-Chinchwad',
        paragraphs: [
          'KARGAR operates from Baner and deploys teams to sites across Pune and Pimpri-Chinchwad, including the PCMC industrial belt. Staff are deployed to each site, so coverage for your plant is confirmed during the survey, based on its location, shifts and the roles required.',
        ],
      },
    ],
    faqs: [
      { question: 'What is industrial facility management?', answer: 'It is the set of non-production services a plant or warehouse needs to operate, such as housekeeping, security, utilities and facility systems maintenance, and support staff, run by one provider under one contract instead of several vendors.' },
      { question: 'Do you maintain production machinery?', answer: 'No. Production machinery and process equipment usually stay with your engineering team or the OEM. Our scope covers facility services and facility systems; any exception is agreed in writing with your plant team.' },
      { question: 'Can you cover all three shifts?', answer: 'Yes. Housekeeping, security and operator roles are planned shift by shift, including relief cover for weekly offs, based on how your plant runs.' },
      { question: 'Can we start with one service and add others later?', answer: 'Yes. Many plants start with housekeeping or security and add maintenance or support services as other contracts end. The site structure grows with the scope.' },
      { question: 'Who employs the staff deployed at our plant?', answer: 'KARGAR. Deployed staff are KARGAR employees, police-verified before deployment, with PF and ESIC handled by us. Under our 100% financial transparency commitment you can ask what they are paid.' },
    ],
    relatedLinks: [
      { label: 'Industrial Housekeeping in Pune', href: '/industrial-housekeeping-services-pune' },
      { label: 'Industrial Security Services', href: '/industrial-security-services-pune' },
      { label: 'Facility Maintenance Services', href: '/facility-maintenance-services-pune' },
      { label: 'Technical Manpower in Pune', href: '/technical-manpower-services-pune' },
      { label: 'Facility Management Company in Pune', href: '/facility-management-company-pune' },
    ],
    ctaHeading: 'Request a Site Survey for Your Plant',
    ctaText: 'Tell us the plant or warehouse type, the shifts you run and which services you want combined. We will walk the site and propose the scope, deployment and changeover plan.',
    ctaLabel: 'Request a Plant Site Survey',
    serviceType: 'Industrial Facility Management',
    enquiryService: 'facility-management',
    review: {
      ...REVIEW,
      pendingFacts: [
        'Confirm: production machinery and process equipment are outside standard scope (page states this)',
        'Provide: manufacturing or warehouse sites that may be named or described, with permission (needed before any PCMC, Chakan, Talegaon or Ranjangaon page)',
      ],
    },
  },

  // ───────────────────────────── TECHNICAL MANPOWER ─────────────────────────────
  {
    path: '/technical-manpower-services-pune',
    cluster: 'maintenance',
    parent: MAINTENANCE_PILLAR,
    breadcrumbLabel: 'Technical Manpower',
    summary: 'Electricians, plumbers, STP and multi-skilled technicians, fire and lift operators supplied on KARGAR’s payroll.',
    seo: {
      title: 'Technical Manpower in Pune',
      description:
        'Technical manpower services in Pune: electricians, plumbers, STP operators, multi-skilled and fire technicians, police-verified and on KARGAR’s payroll.',
      keywords: ['Technical Manpower Services Pune', 'Multi Skilled Technician Pune', 'Technician Outsourcing Pune'],
    },
    eyebrow: 'Technical Staffing',
    h1: 'Technical Manpower Supply and Staffing in Pune',
    heroSubtitle:
      'For facility, maintenance and admin managers who need resident technicians on site: the roles recruited, verified, employed and trained by KARGAR, working to your maintenance plan.',
    heroImage: heroImages.technicians,
    intro: [
      'Technical manpower means technicians and operators supplied to your site to work under your direction, while KARGAR employs them. It suits properties that already have a maintenance plan, or an engineering team, and need reliable people to carry it out: an electrician per shift, an STP operator, a plumber, a multi-skilled technician, or lift and fire technicians.',
      'KARGAR supplies these roles to housing societies, offices, commercial buildings, institutes and plants in Pune and Pimpri-Chinchwad. If you would rather hand over the maintenance outcome as well as the people, see [facility maintenance services](/facility-maintenance-services-pune) instead; the difference is explained below.',
    ],
    sections: [
      {
        kind: 'table',
        heading: 'Technical Roles We Supply',
        intro: 'These are the technical roles in KARGAR’s site organisation structures, grouped by trade. A site usually needs a few of them, sized to its equipment and shifts.',
        caption: 'Technical manpower role families',
        columns: ['Role family', 'Roles'],
        rows: [
          ['Electrical', 'Electricians. For the scope of electrical upkeep, see [electrical maintenance](/electrical-maintenance-services-pune).'],
          ['Water and treatment plants', 'Plumbers, STP and WTP operators. See [STP operation and maintenance](/stp-operation-maintenance-pune).'],
          ['Multi-trade', 'Multi-skilled technicians (MST) for a mix of light electrical, plumbing and general repair work'],
          ['Safety and security systems', 'Fire technicians, access control and CCTV operators'],
          ['Building systems', 'Lift operators, solar system maintenance, MLCP operators'],
        ],
        note: 'For a housing society or commercial building that wants a technician team to run the building’s systems day to day, see [building maintenance services](/building-maintenance-services-pune). HVAC, DG and other equipment on a preventive maintenance schedule as per OEM recommendations is usually better covered by a [maintenance contract](/facility-maintenance-services-pune).',
      },
      {
        kind: 'compare',
        heading: 'Technical Manpower or a Maintenance Contract?',
        intro: 'Both put technicians on your site. The difference is who owns the plan and the outcome.',
        left: {
          title: 'Technical manpower',
          items: [
            'You (or your engineering team) set the maintenance plan and priorities',
            'KARGAR supplies, employs and replaces the technicians',
            'Suits sites with an in-house engineer or an existing maintenance programme',
          ],
        },
        right: {
          title: 'Facility maintenance contract',
          items: [
            'KARGAR owns the scope: preventive maintenance as per OEM schedules and breakdown coordination',
            'Reporting on planned and breakdown work comes from KARGAR',
            'Suits sites that want one accountable maintenance partner',
          ],
        },
      },
      {
        kind: 'cards',
        heading: 'What KARGAR Handles for Every Technician',
        columns: 3,
        items: [
          { title: 'Verification before deployment', description: 'Police verification and background checks are completed before anyone is deployed to your site.' },
          { title: 'Employment and compliance', description: 'Technicians are KARGAR employees. Wages, PF, ESIC and attendance are handled by KARGAR, and you can ask what they are paid under our 100% financial transparency commitment.' },
          { title: 'Training and replacement', description: 'Skill, safety and behavioural training runs year-round, delivered by Field Trainers and Quality Managers, and leave or exits are covered so the role is not left empty.' },
        ],
      },
      {
        kind: 'checklist',
        heading: 'What to Include in a Technical Manpower Requirement',
        intro: 'A clear requirement gets you the right people faster and makes proposals comparable.',
        groups: [
          { title: 'Roles and shifts', items: ['Each role and how many people per shift', 'Shift timings and whether night or seven-day cover is needed', 'Who the technicians will report to on your side'] },
          { title: 'Equipment', items: ['Main equipment they will work on, such as panels, pumps, STP capacity in KLD, lifts or fire panels', 'Which equipment has an AMC with an OEM or specialist vendor'] },
          { title: 'Site requirements', items: ['Any licence or certificate your site requires for a role, so it can be confirmed before deployment', 'Safety induction, PPE and permit-to-work rules that apply'] },
        ],
      },
    ],
    faqs: [
      { question: 'What is technical manpower supply?', answer: 'It is the supply of technicians and operators, such as electricians, plumbers and STP operators, who work at your site under your direction while the provider employs, verifies, pays and replaces them.' },
      { question: 'What is a multi-skilled technician?', answer: 'A multi-skilled technician (MST) handles a mix of light electrical, plumbing and general repair work. It is a common choice for societies and offices that do not need a full-time specialist for each trade.' },
      { question: 'Can I get technicians for night shifts?', answer: 'Yes. Roles are planned per shift, including night and seven-day cover with relief for weekly offs, based on your requirement.' },
      { question: 'Do your technicians replace our AMC vendors?', answer: 'Not usually. Resident technicians handle day-to-day upkeep and first response; specialist servicing under an OEM or vendor AMC normally continues, and our technicians coordinate with those vendors.' },
      { question: 'Can technical staff be combined with housekeeping and security staff?', answer: 'Yes. Technical, housekeeping, security and front-office roles can be part of one [facility staffing](/facility-staffing-services-pune) agreement.' },
    ],
    relatedLinks: [
      { label: 'Facility Staffing & Manpower', href: '/facility-staffing-services-pune' },
      { label: 'Facility Maintenance Services', href: '/facility-maintenance-services-pune' },
      { label: 'Electrical Maintenance in Pune', href: '/electrical-maintenance-services-pune' },
      { label: 'STP Operation and Maintenance', href: '/stp-operation-maintenance-pune' },
      { label: 'Industrial Facility Management', href: '/industrial-facility-management-pune' },
    ],
    ctaHeading: 'Request Technical Manpower',
    ctaText: 'Share the roles, the number per shift and the main equipment on site. We will send a technical manpower proposal.',
    ctaLabel: 'Request Technicians',
    serviceType: 'Technical Manpower Supply',
    enquiryService: 'building-technicians',
    review: {
      ...REVIEW,
      pendingFacts: [
        'Confirm: licences or certificates held by deployed electricians and fire technicians (not claimed on the page)',
        'Confirm: whether DG operators and HVAC technicians are supplied as resident roles (page routes these to the maintenance contract)',
      ],
    },
  },
];
