import {
  Course,
  TrainingEvent,
  Instructor,
  BadgeAchievement,
  UserProfile,
  AppNotification,
  UserCourseProgress,
  UserTicket
} from '../types';
import {
  ZWL_INDIVIDUAL_MODULES,
  ZWL_MUNICIPAL_MODULES,
  ZWL_PRIVATE_SECTOR_MODULES
} from './zwlCurriculumData';

export function getTodayLocalIso(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function isCohortUpcoming(endIsoDate?: string, isoDate?: string): boolean {
  const cutoff = endIsoDate || isoDate;
  if (!cutoff) return true;
  return cutoff >= getTodayLocalIso();
}

export const INSTRUCTORS: Instructor[] = [
  {
    id: 'inst-duduzile',
    name: 'Duduzile Ntuli',
    role: 'Founder & Circular Economy Lead',
    company: 'Binpack',
    avatar: '/assets/aistudio/Screenshot_2026-09-10_at_20.07.06_8fb49a7c.png',
    bio: "Developer of the ZWL Equation — Africa's first structured practitioner framework for human change management in the waste and circular economy sector. Co-designing sustainable interventions across Southern African municipalities, enterprise supply chains, and green micro-enterprises.",
    coursesCount: 3,
    socials: {
      linkedin: 'https://linkedin.com',
      website: 'https://www.binpack.co.za'
    }
  }
];

const COHORT_VENUE = 'Johannesburg (venue to be confirmed)';
const COHORT_TIME = 'Mon–Fri, 09:00 – 13:00 SAST, lunch included';

const MON_FRI_DAILY_SCHEDULE = [
  {
    time: '08:30 – 09:00',
    title: 'Registration & Morning Welcome (Daily Mon–Fri)',
    description: 'Check-in with digital QR pass, tea/coffee, printed learning materials, and printed ZWL Toolkit handover on Day 1.'
  },
  {
    time: '09:00 – 13:00',
    title: 'Half-Day Facilitator-Led Module (1 Module per Day, Mon–Fri)',
    speakerName: 'Duduzile Ntuli',
    description:
      'Mon: Module 1 (Diagnosing Risk) • Tue: Module 2 (Stakeholder & Empathy Mapping) • Wed: Module 3 (Policy & SOP Design) • Thu: Module 4 (Resourcing & Buy-In) • Fri: Module 5 (Sequencing & Capstone Plan).'
  },
  {
    time: '13:00 – 14:00',
    title: 'Lunch & Practitioner Peer Exchange (Included Daily)',
    description: 'Daily seated lunch included for all 25 cohort participants, with informal peer networking and facilitator Q&A.'
  }
];

export const COURSES: Course[] = [
  {
    id: 'course-zwl-individuals',
    title: 'ZWL FOR INDIVIDUALS',
    subtitle: 'People-Centred Design for Waste & Circular Economy Practitioners',
    programmeHeader: 'BINPACK Zero Waste To Landfill (ZWL) Practitioner Programme',
    slug: 'zwl-for-individuals-people-centred-design',
    category: 'Circular Economy & Zero Waste',
    format: 'reading',
    level: 'Intermediate',
    durationHours: 17.5,
    shortDescription:
      'A change-management and transformation design course grounded in the ZWL Equation: People + Process + Technology = Zero Waste To Landfill. Five half-day modules aligned to the Associate tier.',
    description:
      'This course equips individual waste management professionals, sustainability consultants, students, and entrepreneurs with a structured, practitioner-tested framework for designing and delivering waste and circular economy work that succeeds on the first attempt.\n\nGrounded in the ZWL Equation — People + Process + Technology = Zero Waste To Landfill — the course addresses a pattern seen repeatedly across the waste sector: technically sound projects, proposals, and pitches stalling or failing because the human and procedural groundwork was never laid before implementation.\n\nUsing a design thinking approach, participants learn to rethink and redesign their own projects and client engagements with people at the centre of the value chain. This is not a waste engineering or technical operations course. It is a change-management and transformation design course, purpose-built for anyone applying the ZWL Equation in their own capacity — whether consulting, freelancing, studying, or building a venture.',
    statHighlights: [
      {
        value: '90%',
        label: "of South Africa's waste still goes to landfill",
        source: 'DSI/CSIR'
      },
      {
        value: '97%',
        label: 'of inspected landfill sites non-compliant',
        source: 'AGSA 2024-25'
      }
    ],
    whoItsFor:
      'Individual waste management professionals, sustainability consultants, students and early-career practitioners, and entrepreneurs building a circular economy venture, who want to build applied, credentialed skill in people-centred transformation design.',
    formatPoints: [
      'Five half-day modules, Monday to Friday (09:00–13:00), in person in Johannesburg',
      'Practical, applied methodology — design thinking exercises, not lecture-only delivery',
      'Aligned to the Associate tier of the ZWL Certification pathway',
      'Lunch each day, printed learning materials, printed toolkit, Binpack Certificate of Completion',
      '25 seats per cohort, facilitator-led with templates applied directly to your own projects'
    ],
    learningOutcomes: [
      'Diagnose where a waste or circular economy project is at risk of failure by identifying gaps between the People, Process, and Technology dimensions of the ZWL Equation, before committing time or resources.',
      'Apply design thinking to project and client work — using structured methods to understand the lived realities of the people affected by a project before designing systems or solutions.',
      'Translate people-centred insight into policy and SOPs — draft policy and standard operating procedure recommendations that define how new systems interact with the judgement and accountability of the people using them.',
      'Build a case for buy-in — develop a motivation and evidence summary that secures support, resourcing, or client sign-off for a transformation project or proposal.',
      'Sequence and sustain implementation — design a phased pilot with monitoring and feedback loops that catches mismatches between plan and reality early, and present a complete transformation plan integrating every stage of the course.'
    ],
    programmeStructure: [
      {
        moduleNumber: 1,
        title: 'Diagnosing Transformation Risk',
        focus: 'Identify where a project or intervention is at risk across People, Process and Technology before you commit time or resources',
        duration: 'Half-day'
      },
      {
        moduleNumber: 2,
        title: 'People — Stakeholder & Empathy Mapping',
        focus: 'Understand the lived realities of the people affected by a waste or circular economy project — clients, communities, teams — before designing solutions',
        duration: 'Half-day'
      },
      {
        moduleNumber: 3,
        title: 'Process — Policy & SOP Design',
        focus: 'Translate people-centred insight into policy and SOPs that define how new systems interact with the judgement and accountability of the people using them',
        duration: 'Half-day'
      },
      {
        moduleNumber: 4,
        title: 'Resourcing the Transformation',
        focus: 'Build the motivation and evidence base that secures buy-in and resourcing for a project, proposal, or client pitch',
        duration: 'Half-day'
      },
      {
        moduleNumber: 5,
        title: 'Sequencing Implementation & Sustaining Change',
        focus: 'Sequence a phased pilot with monitoring and feedback loops, capstone transformation plan',
        duration: 'Half-day'
      }
    ],
    whyBinpack: [
      "Binpack is the developer of the ZWL Equation — Africa's first structured practitioner framework for human change management in the waste and circular economy sector. The framework is positioned as complementary to, not competing with, technical and engineering training: it addresses the human and procedural layer that determines whether a technically sound project actually succeeds.",
      'As demand grows for practitioners who can work across the human, policy, and technical dimensions of circular economy work, individuals who build this foundation early are better positioned for consulting, employment, and entrepreneurial opportunities in the sector. This course is aligned to the Associate tier of the ZWL Certification pathway.'
    ],
    upcomingCohorts: [
      {
        cohortNumber: 1,
        dates: 'Mon 15 – Fri 19 February 2027',
        isoDate: '2027-02-15',
        endIsoDate: '2027-02-19',
        eventId: 'cohort-01-zwl-individuals-feb-2027'
      },
      {
        cohortNumber: 4,
        dates: 'Mon 19 – Fri 23 April 2027',
        isoDate: '2027-04-19',
        endIsoDate: '2027-04-23',
        eventId: 'cohort-04-zwl-individuals-apr-2027'
      },
      {
        cohortNumber: 6,
        dates: 'Mon 7 – Fri 11 June 2027',
        isoDate: '2027-06-07',
        endIsoDate: '2027-06-11',
        eventId: 'cohort-06-zwl-individuals-jun-2027'
      },
      {
        cohortNumber: 9,
        dates: 'Mon 16 – Fri 20 August 2027',
        isoDate: '2027-08-16',
        endIsoDate: '2027-08-20',
        eventId: 'cohort-09-zwl-individuals-aug-2027'
      },
      {
        cohortNumber: 12,
        dates: 'Mon 11 – Fri 15 October 2027',
        isoDate: '2027-10-11',
        endIsoDate: '2027-10-15',
        eventId: 'cohort-12-zwl-individuals-oct-2027'
      }
    ],
    price: 1850,
    coverImage: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=1200&q=80',
    badge: 'ASSOCIATE TIER',
    venue: COHORT_VENUE,
    address: COHORT_VENUE,
    locationCity: 'Johannesburg',
    date: '15 February 2027',
    isoDate: '2027-02-15',
    endIsoDate: '2027-02-19',
    time: COHORT_TIME,
    onlineAccessIncluded: false,
    supportedFormats: ['reading'],
    ticketTypes: [
      {
        id: 'tkt-zwl-toolkit',
        name: 'DIGITAL TOOLKIT & INDIVIDUAL ACCESS',
        price: 1250,
        description:
          'Standalone digital framework and template set in Word/Excel/PDF format, self-paced digital LMS vault, and credited toward Associate certification.',
        availableTickets: 25,
        perks: [
          'All 5 Fillable Toolkits (Diagnostic, Mapping, Guide, Roadmap, Checklist)',
          'Self-Paced Digital LMS Vault Access',
          'Purchase price credited toward Associate Tier enrolment',
          'Binpack Certificate of Completion'
        ]
      },
      {
        id: 'tkt-zwl-associate',
        name: 'ASSOCIATE TIER PACKAGE PASS',
        price: 1850,
        description:
          'Full 5 half-day in-person cohort (Mon–Fri, 09:00–13:00), lunch each day, printed learning materials, printed toolkit, and Associate Tier Certificate of Completion.',
        availableTickets: 25,
        perks: [
          'In-person seat',
          'Lunch each day, printed learning materials, printed toolkit, Binpack Certificate of Completion',
          'Full 5 Half-Day Programme Package (Mon–Fri, 09:00–13:00)',
          'Facilitated Design Thinking Breakouts & Assessment of 5 Submissions'
        ]
      },
      {
        id: 'tkt-zwl-vip',
        name: 'PRACTITIONER UPGRADE & ADVISORY PASS',
        price: 3200,
        description:
          'Includes the full Mon–Fri Associate Tier in-person cohort plus a dedicated 1-on-1 Transformation Plan Audit with Duduzile Ntuli for your project.',
        availableTickets: 25,
        perks: [
          'In-person seat',
          'Lunch each day, printed learning materials, printed toolkit, Binpack Certificate of Completion',
          '1-on-1 Project Diagnostic & Strategy Review with Duduzile Ntuli',
          'Fast-Track Evaluation for Tier 2 Practitioner Pathway'
        ]
      }
    ],
    agenda: MON_FRI_DAILY_SCHEDULE,
    instructor: INSTRUCTORS[0],
    outcomes: [
      'Diagnose where a waste or circular economy project is at risk of failure by identifying gaps between People, Process, and Technology before committing time or resources.',
      'Apply design thinking to project and client work — using structured methods to understand the lived realities of people affected by a project before designing systems.',
      'Translate people-centred insight into policy and SOPs that define how new systems interact with human judgement and explicit accountability.',
      'Build a case for buy-in — develop a motivation and evidence summary (AGSA MFMA & DSI/CSIR) that secures support, resourcing, or client sign-off.',
      'Sequence and sustain implementation — design a phased pilot with monitoring and feedback loops, and present a complete 4-phase transformation plan.'
    ],
    prerequisites: [
      'Working on, advising, or proposing a waste management, recycling, municipal, or circular economy initiative.',
      'No engineering degree required — focus is on change management, stakeholder design, and operational governance.'
    ],
    modules: ZWL_INDIVIDUAL_MODULES,
    reviews: []
  },
  {
    id: 'course-zwl-municipalities',
    title: 'ZWL FOR MUNICIPALITIES',
    subtitle: 'People-Centred Design for Waste Transformation',
    programmeHeader: 'BINPACK Zero Waste To Landfill (ZWL) Practitioner Programme',
    slug: 'zwl-for-municipalities-people-centred-design',
    category: 'Municipal Waste Transformation',
    format: 'reading',
    level: 'Advanced',
    durationHours: 17.5,
    shortDescription:
      'A change-management and transformation design course purpose-built for the realities of municipal governance, budget cycles, and workforce dynamics. Practitioner tier certification.',
    description:
      "This course equips municipal officials, waste management practitioners, and departmental leadership with a structured, practitioner-tested framework for designing and implementing waste management transformation that succeeds on the first attempt.\n\nGrounded in the ZWL Equation — People + Process + Technology = Zero Waste To Landfill — the course addresses a pattern seen repeatedly across the South African waste sector: technically sound interventions (new systems, routes, technologies, or infrastructure) stalling or failing because the human and procedural groundwork was never laid before implementation.\n\nUsing a design thinking approach, participants learn to rethink and redesign municipal waste management plans with people at the centre of the value chain — directly responding to the National Waste Management Strategy's call for structural transformation, not incremental fixes. This is not a waste engineering or technical operations course. It is a change-management and transformation design course, purpose-built for the realities of municipal governance, budget cycles, and workforce dynamics.",
    statHighlights: [
      {
        value: '90%',
        label: "of South Africa's waste still goes to landfill",
        source: 'DSI/CSIR'
      },
      {
        value: '97%',
        label: 'of inspected landfill sites non-compliant',
        source: 'AGSA 2024-25'
      }
    ],
    whoItsFor:
      'Municipal waste management officials, department heads, IDP and transformation area leads, technical services managers, and supervisors responsible for implementing new systems, technologies, or service delivery models.',
    formatPoints: [
      'Five half-day modules, Monday to Friday (09:00–13:00), in person in Johannesburg',
      'Practical, applied methodology — design thinking exercises, not lecture-only delivery',
      'Aligned to the Practitioner tier of the ZWL Certification pathway',
      'Lunch each day, printed learning materials, printed toolkit, Binpack Certificate of Completion',
      '25 seats per cohort, facilitator-led with templates applied directly to municipal operations'
    ],
    learningOutcomes: [
      'Diagnose where a municipal waste plan or intervention is at risk of failure by identifying gaps between the People, Process, and Technology dimensions of the ZWL Equation, before resources are committed.',
      'Apply design thinking to waste management planning — using structured methods to understand the lived realities of operational staff, supervisors, and residents before designing systems, routes, or technology solutions.',
      'Translate people-centred insight into policy and SOPs — draft or revise policy and standard operating procedures that explicitly define how new systems interact with staff judgement, exception-handling, and accountability.',
      'Build a resourcing case — develop a budget motivation and evidence summary that secures the resourcing needed to implement a transformation plan within municipal IDP and MTREF cycles.',
      'Sequence and sustain implementation — design a phased pilot with monitoring and feedback loops that catches mismatches between plan and reality early, and present a complete transformation plan integrating every stage of the course.'
    ],
    programmeStructure: [
      {
        moduleNumber: 1,
        title: 'Diagnosing Transformation Risk',
        focus: 'Identify where a plan is at risk across People, Process and Technology before resources are committed',
        duration: 'Half-day'
      },
      {
        moduleNumber: 2,
        title: 'People — Stakeholder & Empathy Mapping',
        focus: 'Understand the lived realities of staff, supervisors and residents before designing systems or routes',
        duration: 'Half-day'
      },
      {
        moduleNumber: 3,
        title: 'Process — Policy & SOP Design',
        focus: 'Translate people-centred insight into policy and SOPs that define how new systems interact with staff judgement and accountability',
        duration: 'Half-day'
      },
      {
        moduleNumber: 4,
        title: 'Resourcing the Transformation',
        focus: 'Build the budget motivation and evidence base that secures resourcing within IDP/MTREF cycles',
        duration: 'Half-day'
      },
      {
        moduleNumber: 5,
        title: 'Sequencing Implementation & Sustaining Change',
        focus: 'Sequence a phased pilot with monitoring and feedback loops, capstone transformation plan',
        duration: 'Half-day'
      }
    ],
    whyBinpack: [
      "Binpack is the developer of the ZWL Equation — Africa's first structured practitioner framework for human change management in the waste and circular economy sector. The framework is positioned as complementary to, not competing with, technical and engineering partners: it addresses the human and procedural layer that determines whether technically sound interventions — new systems, routes, or infrastructure — actually succeed.",
      'Course content and evidence are anchored in independently verifiable sources, including the AGSA MFMA 2024-25 municipal audit outcomes and the DSI/CSIR Waste RDI Roadmap Annual Progress Report.'
    ],
    upcomingCohorts: [
      {
        cohortNumber: 2,
        dates: 'Mon 15 – Fri 19 March 2027',
        isoDate: '2027-03-15',
        endIsoDate: '2027-03-19',
        eventId: 'cohort-02-zwl-municipalities-mar-2027'
      },
      {
        cohortNumber: 5,
        dates: 'Mon 10 – Fri 14 May 2027',
        isoDate: '2027-05-10',
        endIsoDate: '2027-05-14',
        eventId: 'cohort-05-zwl-municipalities-may-2027'
      },
      {
        cohortNumber: 8,
        dates: 'Mon 19 – Fri 23 July 2027',
        isoDate: '2027-07-19',
        endIsoDate: '2027-07-23',
        eventId: 'cohort-08-zwl-municipalities-jul-2027'
      },
      {
        cohortNumber: 11,
        dates: 'Mon 13 – Fri 17 September 2027',
        isoDate: '2027-09-13',
        endIsoDate: '2027-09-17',
        eventId: 'cohort-11-zwl-municipalities-sep-2027'
      },
      {
        cohortNumber: 14,
        dates: 'Mon 8 – Fri 12 November 2027',
        isoDate: '2027-11-08',
        endIsoDate: '2027-11-12',
        eventId: 'cohort-14-zwl-municipalities-nov-2027'
      }
    ],
    price: 3450,
    coverImage: '/assets/binpackm/sa_muni_audit_1790415602907.jpg',
    badge: 'PRACTITIONER TIER',
    venue: COHORT_VENUE,
    address: COHORT_VENUE,
    locationCity: 'Johannesburg',
    date: '15 March 2027',
    isoDate: '2027-03-15',
    endIsoDate: '2027-03-19',
    time: COHORT_TIME,
    onlineAccessIncluded: false,
    supportedFormats: ['reading'],
    ticketTypes: [
      {
        id: 'tkt-zwl-muni-toolkit',
        name: 'MUNICIPAL TOOLKIT & SINGLE ACCESS',
        price: 2450,
        description:
          'Standalone digital framework and template set in Word/Excel/PDF format, self-paced digital LMS vault, and credited toward Practitioner certification.',
        availableTickets: 25,
        perks: [
          'All 5 Municipal Framework Templates (Policy, SOPs, Roadmap, Risk Diagnostic)',
          'Full Digital LMS Vault with Municipal Guides & Case Studies',
          'Purchase price credited toward Practitioner Tier enrolment',
          'Binpack Certificate of Completion (Practitioner Tier)'
        ]
      },
      {
        id: 'tkt-zwl-muni-practitioner',
        name: 'PRACTITIONER TIER COHORT PASS',
        price: 3450,
        description:
          'Full 5 half-day in-person municipal cohort (Mon–Fri, 09:00–13:00), lunch each day, printed materials, printed toolkit, and Practitioner Tier Certificate.',
        availableTickets: 25,
        perks: [
          'In-person seat',
          'Lunch each day, printed learning materials, printed toolkit, Binpack Certificate of Completion',
          'Facilitated IDP/MTREF Municipal Budget & SOP Review Labs',
          'Assessment on all 5 module submissions + Capstone Transformation Plan'
        ]
      },
      {
        id: 'tkt-zwl-muni-delegation',
        name: 'MUNICIPAL DELEGATION & COUNCIL PASS (3-PACK)',
        price: 8500,
        description:
          'Group registration for 3 municipal delegates in Johannesburg with dedicated IDP/MTREF alignment advisory and printed materials.',
        availableTickets: 25,
        perks: [
          'In-person seat (3 Municipal Delegates)',
          'Lunch each day, printed learning materials, printed toolkit, Binpack Certificate of Completion',
          'Dedicated Implementation Clinic with Duduzile Ntuli',
          'Customized Ward-Level Reclaimer Integration Review'
        ]
      }
    ],
    agenda: MON_FRI_DAILY_SCHEDULE,
    instructor: INSTRUCTORS[0],
    faqs: [
      {
        question: 'Who should attend the ZWL for Municipalities course?',
        answer:
          'Waste management officials, department heads, IDP and transformation area leads, technical services managers, and supervisors responsible for implementing new systems, technologies, or service delivery models in South African local government.'
      },
      {
        question: 'Is this programme accredited?',
        answer:
          'Not yet. Participants receive a Binpack ZWL Certificate of Completion. We are working towards formal accreditation and will update this page once it is confirmed.'
      },
      {
        question: 'If we buy the standalone Municipal Toolkit first, can we upgrade later?',
        answer:
          'Yes. The purchase price of the ZWL Toolkit for Municipalities can be 100% credited toward your subsequent enrolment in the full Practitioner Tier course.'
      },
      {
        question: 'How does this course handle informal waste reclaimers?',
        answer:
          'Module 2 and Module 3 provide complete, practitioner-tested frameworks and ready-made SOP templates for integrating informal reclaimers into municipal collection streams without displacing their livelihoods or creating labour unrest.'
      }
    ],
    outcomes: [
      'Diagnose where a municipal waste plan is at risk across People, Process, and Technology dimensions before committing budget.',
      'Apply design thinking to understand the lived realities of operational staff, supervisors, informal pickers, and residents before designing routes.',
      'Translate people-centred insight into policy and SOPs that define how new systems interact with staff judgement and accountability.',
      'Build a budget motivation and evidence summary that secures resourcing within municipal IDP and MTREF cycles.',
      'Sequence a phased pilot with monitoring and feedback loops, and present a complete 4-phase transformation plan.'
    ],
    learningObjectives: [
      'Diagnose where a municipal waste plan is at risk across People, Process, and Technology dimensions before committing budget.',
      'Apply design thinking to understand the lived realities of operational staff, supervisors, informal pickers, and residents before designing routes.',
      'Translate people-centred insight into policy and SOPs that define how new systems interact with staff judgement and accountability.',
      'Build a budget motivation and evidence summary that secures resourcing within municipal IDP and MTREF cycles.',
      'Sequence a phased pilot with monitoring and feedback loops, and present a complete 4-phase transformation plan.'
    ],
    prerequisites: [
      'Serving as an official, manager, supervisor, or consultant in municipal waste management, environmental health, or circular economy.',
      'No engineering degree required — focus is on municipal change management, stakeholder design, and operational governance.'
    ],
    modules: ZWL_MUNICIPAL_MODULES,
    reviews: []
  },
  {
    id: 'course-zwl-private-sector',
    title: 'ZWL FOR PRIVATE SECTOR',
    subtitle: 'People-Centred Design for Corporate Waste & Circular Economy Transformation',
    programmeHeader: 'BINPACK Zero Waste To Landfill (ZWL) Practitioner Programme',
    slug: 'zwl-for-private-sector-people-centred-design',
    category: 'Enterprise & Corporate ESG',
    format: 'reading',
    level: 'Intermediate',
    durationHours: 17.5,
    shortDescription:
      'Built for businesses turning waste, recycling and EPR obligations into real performance, not just reporting.',
    description:
      'This course equips sustainability and ESG managers, operations and facilities managers, and procurement and CSI teams with a structured, practitioner-tested framework for delivering waste and circular economy initiatives that succeed on the first attempt.\n\nGrounded in the ZWL Equation™ — People + Process + Technology = Zero Waste To Landfill — the course addresses a pattern seen again and again in business: recycling systems, supplier programmes and new technology that stall because the people and processes around them were never prepared.\n\nUsing a design thinking approach, participants learn to redesign their organisation’s waste and circular economy initiatives with people at the centre: employees, contractors, suppliers, recyclers and the communities around their operations. This is not a waste engineering course. It is a change management and transformation design course that works alongside your technical partners.',
    statHighlights: [
      {
        value: '90%',
        label: "of South Africa's waste still goes to landfill",
        source: 'DSI/CSIR'
      }
    ],
    whoItsFor:
      'Sustainability and ESG managers, operations and facilities managers, supply chain and procurement leads, and CSI teams who are responsible for a waste, recycling or Extended Producer Responsibility (EPR) initiative and need it to work in practice.',
    formatPoints: [
      'Five half-day modules, Monday to Friday, in person in Johannesburg',
      'Practical, applied methods: design thinking exercises, not lecture-only delivery',
      'Aligned to the Practitioner tier of the ZWL Certification pathway',
      'Lunch, printed learning materials and the printed ZWL Private Sector Toolkit included',
      'Facilitator-led, with templates you apply to your own organisation’s initiative'
    ],
    learningOutcomes: [
      'Diagnose risk early: identify where a waste or circular economy initiative is at risk of failure across People, Process and Technology, before committing budget.',
      'Put people at the centre: map employees, contractors, suppliers, recyclers and community partners, and understand how the initiative will affect their daily work.',
      'Turn insight into policy and SOPs: draft policies and standard operating procedures with clear accountability for each role, including for onboarding new recyclers and service providers.',
      'Build the business case: develop an evidence-based case that secures executive buy-in and resourcing, linked to ESG and compliance goals.',
      'Sequence and sustain change: design a phased pilot with monitoring and feedback loops, and present a complete transformation plan for your organisation.'
    ],
    programmeStructure: [
      {
        moduleNumber: 1,
        title: 'Diagnosing Transformation Risk',
        focus: 'Identify where an initiative is at risk across People, Process and Technology before you commit budget',
        duration: 'Half-day'
      },
      {
        moduleNumber: 2,
        title: 'People — Stakeholder & Empathy Mapping',
        focus: 'Understand the people affected across your operations and value chain before designing solutions',
        duration: 'Half-day'
      },
      {
        moduleNumber: 3,
        title: 'Process — Policy & SOP Design',
        focus: 'Translate insight into policies and SOPs with clear accountability for staff, contractors and suppliers',
        duration: 'Half-day'
      },
      {
        moduleNumber: 4,
        title: 'Resourcing the Transformation',
        focus: 'Build the business case that secures buy-in and resourcing, aligned to ESG and compliance goals',
        duration: 'Half-day'
      },
      {
        moduleNumber: 5,
        title: 'Sequencing Implementation & Sustaining Change',
        focus: 'Sequence a phased pilot with monitoring and feedback loops; capstone transformation plan',
        duration: 'Half-day'
      }
    ],
    whyBinpack: [
      'Binpack is the developer of the ZWL Equation™, a structured practitioner framework for human change management in the waste and circular economy sector. It works alongside technical and engineering partners, not in competition with them: it addresses the human and process layer that decides whether a technically sound initiative actually succeeds.',
      'As Extended Producer Responsibility requirements and stakeholder expectations grow, businesses that build the people and process foundation early are better placed to meet their obligations and turn them into real ESG performance.'
    ],
    upcomingCohorts: [
      {
        cohortNumber: 3,
        dates: 'Mon 12 – Fri 16 April 2027',
        isoDate: '2027-04-12',
        endIsoDate: '2027-04-16',
        eventId: 'cohort-03-zwl-private-sector-apr-2027'
      },
      {
        cohortNumber: 7,
        dates: 'Mon 21 – Fri 25 June 2027',
        isoDate: '2027-06-21',
        endIsoDate: '2027-06-25',
        eventId: 'cohort-07-zwl-private-sector-jun-2027'
      },
      {
        cohortNumber: 10,
        dates: 'Mon 23 – Fri 27 August 2027',
        isoDate: '2027-08-23',
        endIsoDate: '2027-08-27',
        eventId: 'cohort-10-zwl-private-sector-aug-2027'
      },
      {
        cohortNumber: 13,
        dates: 'Mon 18 – Fri 22 October 2027',
        isoDate: '2027-10-18',
        endIsoDate: '2027-10-22',
        eventId: 'cohort-13-zwl-private-sector-oct-2027'
      }
    ],
    price: 3450,
    coverImage: '/assets/about/sa_transparency_metrics_1790413947015.jpg',
    badge: 'PRACTITIONER TIER',
    venue: COHORT_VENUE,
    address: COHORT_VENUE,
    locationCity: 'Johannesburg',
    date: '12 April 2027',
    isoDate: '2027-04-12',
    endIsoDate: '2027-04-16',
    time: COHORT_TIME,
    onlineAccessIncluded: false,
    supportedFormats: ['reading'],
    ticketTypes: [
      {
        id: 'tkt-zwl-corp-toolkit',
        name: 'PRIVATE SECTOR TOOLKIT & ACCESS',
        price: 2450,
        description:
          'Digital ZWL Private Sector Toolkit templates for diagnosing corporate waste & EPR risk, mapping value chains, and onboarding recyclers.',
        availableTickets: 25,
        perks: [
          'Corporate Risk Diagnostic, Value-Chain Empathy Map & Recycler SOP Templates',
          'Full Digital LMS Vault Access',
          'Purchase price credited toward Practitioner Tier cohort enrolment',
          'Binpack Certificate of Completion'
        ]
      },
      {
        id: 'tkt-zwl-corp-practitioner',
        name: 'PRACTITIONER TIER COHORT PASS',
        price: 3450,
        description:
          'Full 5 half-day in-person corporate cohort in Johannesburg (Mon–Fri, 09:00–13:00), lunch each day, printed learning materials, printed ZWL Private Sector Toolkit, and Practitioner Tier Certificate.',
        availableTickets: 25,
        perks: [
          'In-person seat',
          'Lunch each day, printed learning materials, printed ZWL Private Sector Toolkit, Binpack Certificate of Completion',
          'Applied design thinking templates tailored to your own organisation’s initiative',
          'Facilitated assessment of all 5 module submissions + Capstone Transformation Plan'
        ]
      },
      {
        id: 'tkt-zwl-corp-team',
        name: 'CORPORATE TEAM DELEGATION PASS (3-PACK)',
        price: 8500,
        description:
          'Group registration for 3 corporate delegates across ESG, Operations, and Procurement with joint organisation capstone feedback.',
        availableTickets: 25,
        perks: [
          'In-person seat (3 Organisational Delegates)',
          'Lunch each day, printed learning materials, printed ZWL Private Sector Toolkit, Binpack Certificate of Completion',
          'Joint ESG, Operations & Procurement Implementation Clinic',
          'Dedicated Capstone Plan Review with Duduzile Ntuli'
        ]
      }
    ],
    agenda: MON_FRI_DAILY_SCHEDULE,
    instructor: INSTRUCTORS[0],
    faqs: [
      {
        question: 'Who should attend the ZWL for Private Sector course?',
        answer:
          'Sustainability and ESG managers, operations and facilities managers, supply chain and procurement leads, and CSI teams who are responsible for a waste, recycling or Extended Producer Responsibility (EPR) initiative and need it to work in practice.'
      },
      {
        question: 'Is this a waste engineering course?',
        answer:
          'No. This is not a waste engineering course. It is a change management and transformation design course that works alongside your technical and engineering partners to ensure the human and process layer succeeds.'
      },
      {
        question: 'What is included with an in-person cohort seat?',
        answer:
          'Every cohort includes 5 half-day modules (Monday to Friday, 09:00–13:00 SAST), lunch each day (13:00–14:00), printed learning materials, the printed ZWL Private Sector Toolkit, and a Binpack Certificate of Completion.'
      },
      {
        question: 'When are the 2027 Private Sector cohorts?',
        answer:
          'Upcoming 2027 cohorts run Mon 12–Fri 16 April, Mon 21–Fri 25 June, Mon 23–Fri 27 August, and Mon 18–Fri 22 October 2027 in Johannesburg.'
      }
    ],
    outcomes: [
      'Diagnose risk early: identify where a waste or circular economy initiative is at risk of failure across People, Process and Technology, before committing budget.',
      'Put people at the centre: map employees, contractors, suppliers, recyclers and community partners, and understand how the initiative will affect their daily work.',
      'Turn insight into policy and SOPs: draft policies and standard operating procedures with clear accountability for each role, including for onboarding new recyclers and service providers.',
      'Build the business case: develop an evidence-based case that secures executive buy-in and resourcing, linked to ESG and compliance goals.',
      'Sequence and sustain change: design a phased pilot with monitoring and feedback loops, and present a complete transformation plan for your organisation.'
    ],
    learningObjectives: [
      'Diagnose risk early: identify where a waste or circular economy initiative is at risk of failure across People, Process and Technology, before committing budget.',
      'Put people at the centre: map employees, contractors, suppliers, recyclers and community partners, and understand how the initiative will affect their daily work.',
      'Turn insight into policy and SOPs: draft policies and standard operating procedures with clear accountability for each role, including for onboarding new recyclers and service providers.',
      'Build the business case: develop an evidence-based case that secures executive buy-in and resourcing, linked to ESG and compliance goals.',
      'Sequence and sustain change: design a phased pilot with monitoring and feedback loops, and present a complete transformation plan for your organisation.'
    ],
    prerequisites: [
      'Responsible for or supporting a corporate waste, recycling, supply chain, or EPR initiative.',
      'No engineering background required — designed for ESG, operations, facilities, procurement, and CSI teams.'
    ],
    modules: ZWL_PRIVATE_SECTOR_MODULES,
    reviews: []
  }
];

interface CohortDefinition {
  cohortNumber: number;
  id: string;
  slug: string;
  courseId: 'course-zwl-individuals' | 'course-zwl-municipalities' | 'course-zwl-private-sector';
  courseName: string;
  tier: 'Associate' | 'Practitioner';
  date: string;
  isoDate: string;
  endIsoDate: string;
  coverImage: string;
  basePrice: number;
  upgradePrice: number;
  upgradeLabel: string;
  upgradeDesc: string;
  toolkitName: string;
}

const COHORT_CALENDAR_2027: CohortDefinition[] = [
  {
    cohortNumber: 1,
    id: 'cohort-01-zwl-individuals-feb-2027',
    slug: 'cohort-1-zwl-for-individuals-february-2027',
    courseId: 'course-zwl-individuals',
    courseName: 'ZWL for Individuals',
    tier: 'Associate',
    date: 'Mon 15 – Fri 19 February 2027',
    isoDate: '2027-02-15',
    endIsoDate: '2027-02-19',
    coverImage: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80',
    basePrice: 1850,
    upgradePrice: 3200,
    upgradeLabel: 'PRACTITIONER UPGRADE & ADVISORY PASS',
    upgradeDesc: 'Includes full 5-day cohort seat, lunch, printed materials & toolkit, plus a 1-on-1 Transformation Plan Audit with Duduzile Ntuli.',
    toolkitName: 'printed toolkit'
  },
  {
    cohortNumber: 2,
    id: 'cohort-02-zwl-municipalities-mar-2027',
    slug: 'cohort-2-zwl-for-municipalities-march-2027',
    courseId: 'course-zwl-municipalities',
    courseName: 'ZWL for Municipalities',
    tier: 'Practitioner',
    date: 'Mon 15 – Fri 19 March 2027',
    isoDate: '2027-03-15',
    endIsoDate: '2027-03-19',
    coverImage: '/assets/binpackm/sa_muni_audit_1790415602907.jpg',
    basePrice: 3450,
    upgradePrice: 8500,
    upgradeLabel: 'MUNICIPAL DELEGATION & COUNCIL PASS (3-PACK)',
    upgradeDesc: 'Group pass for 3 municipal officials with printed materials, printed toolkit, daily lunch, and IDP/MTREF advisory clinic.',
    toolkitName: 'printed toolkit'
  },
  {
    cohortNumber: 3,
    id: 'cohort-03-zwl-private-sector-apr-2027',
    slug: 'cohort-3-zwl-for-private-sector-april-2027',
    courseId: 'course-zwl-private-sector',
    courseName: 'ZWL for Private Sector',
    tier: 'Practitioner',
    date: 'Mon 12 – Fri 16 April 2027',
    isoDate: '2027-04-12',
    endIsoDate: '2027-04-16',
    coverImage: '/assets/about/sa_transparency_metrics_1790413947015.jpg',
    basePrice: 3450,
    upgradePrice: 8500,
    upgradeLabel: 'CORPORATE TEAM DELEGATION PASS (3-PACK)',
    upgradeDesc: 'Group pass for 3 corporate delegates across ESG, Operations & Procurement with printed ZWL Private Sector Toolkit and daily lunch.',
    toolkitName: 'printed ZWL Private Sector Toolkit'
  },
  {
    cohortNumber: 4,
    id: 'cohort-04-zwl-individuals-apr-2027',
    slug: 'cohort-4-zwl-for-individuals-april-2027',
    courseId: 'course-zwl-individuals',
    courseName: 'ZWL for Individuals',
    tier: 'Associate',
    date: 'Mon 19 – Fri 23 April 2027',
    isoDate: '2027-04-19',
    endIsoDate: '2027-04-23',
    coverImage: '/assets/about/sa_community_education_1790413911129.jpg',
    basePrice: 1850,
    upgradePrice: 3200,
    upgradeLabel: 'PRACTITIONER UPGRADE & ADVISORY PASS',
    upgradeDesc: 'Includes full 5-day cohort seat, lunch, printed materials & toolkit, plus a 1-on-1 Transformation Plan Audit with Duduzile Ntuli.',
    toolkitName: 'printed toolkit'
  },
  {
    cohortNumber: 5,
    id: 'cohort-05-zwl-municipalities-may-2027',
    slug: 'cohort-5-zwl-for-municipalities-may-2027',
    courseId: 'course-zwl-municipalities',
    courseName: 'ZWL for Municipalities',
    tier: 'Practitioner',
    date: 'Mon 10 – Fri 14 May 2027',
    isoDate: '2027-05-10',
    endIsoDate: '2027-05-14',
    coverImage: '/assets/binpackm/sa_muni_truck_1790415581891.jpg',
    basePrice: 3450,
    upgradePrice: 8500,
    upgradeLabel: 'MUNICIPAL DELEGATION & COUNCIL PASS (3-PACK)',
    upgradeDesc: 'Group pass for 3 municipal officials with printed materials, printed toolkit, daily lunch, and IDP/MTREF advisory clinic.',
    toolkitName: 'printed toolkit'
  },
  {
    cohortNumber: 6,
    id: 'cohort-06-zwl-individuals-jun-2027',
    slug: 'cohort-6-zwl-for-individuals-june-2027',
    courseId: 'course-zwl-individuals',
    courseName: 'ZWL for Individuals',
    tier: 'Associate',
    date: 'Mon 7 – Fri 11 June 2027',
    isoDate: '2027-06-07',
    endIsoDate: '2027-06-11',
    coverImage: '/assets/about/sa_resource_recovery_1790413892323.jpg',
    basePrice: 1850,
    upgradePrice: 3200,
    upgradeLabel: 'PRACTITIONER UPGRADE & ADVISORY PASS',
    upgradeDesc: 'Includes full 5-day cohort seat, lunch, printed materials & toolkit, plus a 1-on-1 Transformation Plan Audit with Duduzile Ntuli.',
    toolkitName: 'printed toolkit'
  },
  {
    cohortNumber: 7,
    id: 'cohort-07-zwl-private-sector-jun-2027',
    slug: 'cohort-7-zwl-for-private-sector-june-2027',
    courseId: 'course-zwl-private-sector',
    courseName: 'ZWL for Private Sector',
    tier: 'Practitioner',
    date: 'Mon 21 – Fri 25 June 2027',
    isoDate: '2027-06-21',
    endIsoDate: '2027-06-25',
    coverImage: '/assets/about/sa_partnerships_1790413921966.jpg',
    basePrice: 3450,
    upgradePrice: 8500,
    upgradeLabel: 'CORPORATE TEAM DELEGATION PASS (3-PACK)',
    upgradeDesc: 'Group pass for 3 corporate delegates across ESG, Operations & Procurement with printed ZWL Private Sector Toolkit and daily lunch.',
    toolkitName: 'printed ZWL Private Sector Toolkit'
  },
  {
    cohortNumber: 8,
    id: 'cohort-08-zwl-municipalities-jul-2027',
    slug: 'cohort-8-zwl-for-municipalities-july-2027',
    courseId: 'course-zwl-municipalities',
    courseName: 'ZWL for Municipalities',
    tier: 'Practitioner',
    date: 'Mon 19 – Fri 23 July 2027',
    isoDate: '2027-07-19',
    endIsoDate: '2027-07-23',
    coverImage: '/assets/binpackm/sa_muni_sensors_1790415562107.jpg',
    basePrice: 3450,
    upgradePrice: 8500,
    upgradeLabel: 'MUNICIPAL DELEGATION & COUNCIL PASS (3-PACK)',
    upgradeDesc: 'Group pass for 3 municipal officials with printed materials, printed toolkit, daily lunch, and IDP/MTREF advisory clinic.',
    toolkitName: 'printed toolkit'
  },
  {
    cohortNumber: 9,
    id: 'cohort-09-zwl-individuals-aug-2027',
    slug: 'cohort-9-zwl-for-individuals-august-2027',
    courseId: 'course-zwl-individuals',
    courseName: 'ZWL for Individuals',
    tier: 'Associate',
    date: 'Mon 16 – Fri 20 August 2027',
    isoDate: '2027-08-16',
    endIsoDate: '2027-08-20',
    coverImage: '/assets/about/sa_waste_tech_1790413881152.jpg',
    basePrice: 1850,
    upgradePrice: 3200,
    upgradeLabel: 'PRACTITIONER UPGRADE & ADVISORY PASS',
    upgradeDesc: 'Includes full 5-day cohort seat, lunch, printed materials & toolkit, plus a 1-on-1 Transformation Plan Audit with Duduzile Ntuli.',
    toolkitName: 'printed toolkit'
  },
  {
    cohortNumber: 10,
    id: 'cohort-10-zwl-private-sector-aug-2027',
    slug: 'cohort-10-zwl-for-private-sector-august-2027',
    courseId: 'course-zwl-private-sector',
    courseName: 'ZWL for Private Sector',
    tier: 'Practitioner',
    date: 'Mon 23 – Fri 27 August 2027',
    isoDate: '2027-08-23',
    endIsoDate: '2027-08-27',
    coverImage: '/assets/about/sa_policy_advocacy_1790413934443.jpg',
    basePrice: 3450,
    upgradePrice: 8500,
    upgradeLabel: 'CORPORATE TEAM DELEGATION PASS (3-PACK)',
    upgradeDesc: 'Group pass for 3 corporate delegates across ESG, Operations & Procurement with printed ZWL Private Sector Toolkit and daily lunch.',
    toolkitName: 'printed ZWL Private Sector Toolkit'
  },
  {
    cohortNumber: 11,
    id: 'cohort-11-zwl-municipalities-sep-2027',
    slug: 'cohort-11-zwl-for-municipalities-september-2027',
    courseId: 'course-zwl-municipalities',
    courseName: 'ZWL for Municipalities',
    tier: 'Practitioner',
    date: 'Mon 13 – Fri 17 September 2027',
    isoDate: '2027-09-13',
    endIsoDate: '2027-09-17',
    coverImage: '/assets/binpackm/sa_muni_audit_1790415602907.jpg',
    basePrice: 3450,
    upgradePrice: 8500,
    upgradeLabel: 'MUNICIPAL DELEGATION & COUNCIL PASS (3-PACK)',
    upgradeDesc: 'Group pass for 3 municipal officials with printed materials, printed toolkit, daily lunch, and IDP/MTREF advisory clinic.',
    toolkitName: 'printed toolkit'
  },
  {
    cohortNumber: 12,
    id: 'cohort-12-zwl-individuals-oct-2027',
    slug: 'cohort-12-zwl-for-individuals-october-2027',
    courseId: 'course-zwl-individuals',
    courseName: 'ZWL for Individuals',
    tier: 'Associate',
    date: 'Mon 11 – Fri 15 October 2027',
    isoDate: '2027-10-11',
    endIsoDate: '2027-10-15',
    coverImage: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=1200&q=80',
    basePrice: 1850,
    upgradePrice: 3200,
    upgradeLabel: 'PRACTITIONER UPGRADE & ADVISORY PASS',
    upgradeDesc: 'Includes full 5-day cohort seat, lunch, printed materials & toolkit, plus a 1-on-1 Transformation Plan Audit with Duduzile Ntuli.',
    toolkitName: 'printed toolkit'
  },
  {
    cohortNumber: 13,
    id: 'cohort-13-zwl-private-sector-oct-2027',
    slug: 'cohort-13-zwl-for-private-sector-october-2027',
    courseId: 'course-zwl-private-sector',
    courseName: 'ZWL for Private Sector',
    tier: 'Practitioner',
    date: 'Mon 18 – Fri 22 October 2027',
    isoDate: '2027-10-18',
    endIsoDate: '2027-10-22',
    coverImage: '/assets/about/sa_transparency_metrics_1790413947015.jpg',
    basePrice: 3450,
    upgradePrice: 8500,
    upgradeLabel: 'CORPORATE TEAM DELEGATION PASS (3-PACK)',
    upgradeDesc: 'Group pass for 3 corporate delegates across ESG, Operations & Procurement with printed ZWL Private Sector Toolkit and daily lunch.',
    toolkitName: 'printed ZWL Private Sector Toolkit'
  },
  {
    cohortNumber: 14,
    id: 'cohort-14-zwl-municipalities-nov-2027',
    slug: 'cohort-14-zwl-for-municipalities-november-2027',
    courseId: 'course-zwl-municipalities',
    courseName: 'ZWL for Municipalities',
    tier: 'Practitioner',
    date: 'Mon 8 – Fri 12 November 2027',
    isoDate: '2027-11-08',
    endIsoDate: '2027-11-12',
    coverImage: '/assets/binpackm/sa_muni_truck_1790415581891.jpg',
    basePrice: 3450,
    upgradePrice: 8500,
    upgradeLabel: 'MUNICIPAL DELEGATION & COUNCIL PASS (3-PACK)',
    upgradeDesc: 'Group pass for 3 municipal officials with printed materials, printed toolkit, daily lunch, and IDP/MTREF advisory clinic.',
    toolkitName: 'printed toolkit'
  }
];

function createCohortEvent(def: CohortDefinition): TrainingEvent {
  return {
    id: def.id,
    title: `Cohort ${def.cohortNumber}: ${def.courseName} (${def.tier} Tier)`,
    slug: def.slug,
    format: 'in-person',
    cohortNumber: def.cohortNumber,
    courseId: def.courseId,
    capacity: 25,
    date: def.date,
    isoDate: def.isoDate,
    endIsoDate: def.endIsoDate,
    time: COHORT_TIME,
    locationCity: 'Johannesburg',
    venue: COHORT_VENUE,
    address: COHORT_VENUE,
    coverImage: def.coverImage,
    shortDescription: `5 half-day modules in person in Johannesburg (${def.date}). Registration 08:30, training 09:00–13:00, lunch 13:00–14:00 included daily. Limited to 25 seats.`,
    description: `In-person weekly cohort for ${def.courseName} (${def.tier} Tier) in Johannesburg. Runs Monday to Friday across five half-day modules grounded in the ZWL Equation™: People + Process + Technology = Zero Waste To Landfill.\n\nDaily Schedule: Registration 08:30 · Training 09:00–13:00 · Lunch 13:00–14:00. Includes lunch each day, printed learning materials, the ${def.toolkitName}, and a Binpack Certificate of Completion upon finishing the course assessments. Capped at 25 seats per cohort.`,
    instructor: INSTRUCTORS[0],
    onlineAccessIncluded: false,
    outcomes: [
      `Complete all 5 half-day modules of ${def.courseName} in person in Johannesburg`,
      'Apply the ZWL Equation toolkit exercises directly to your own project or workplace initiative',
      'Receive printed learning materials, printed toolkit, and daily lunch (13:00–14:00)',
      `Complete your capstone transformation plan for the ${def.tier} tier Binpack Certificate of Completion`
    ],
    agenda: MON_FRI_DAILY_SCHEDULE,
    ticketTypes: [
      {
        id: `${def.id}-std`,
        name: `STANDARD IN-PERSON COHORT PASS (${def.tier.toUpperCase()})`,
        price: def.basePrice,
        description: `Full Mon–Fri in-person cohort seat (${def.date}) in Johannesburg with lunch each day, printed learning materials, and ${def.toolkitName}.`,
        availableTickets: 25,
        perks: [
          'In-person seat',
          `Lunch each day, printed learning materials, ${def.toolkitName}, Binpack Certificate of Completion`,
          '5 Half-Day Modules (Mon–Fri, 09:00–13:00 SAST)'
        ]
      },
      {
        id: `${def.id}-vip`,
        name: def.upgradeLabel,
        price: def.upgradePrice,
        description: def.upgradeDesc,
        availableTickets: 25,
        perks: [
          'In-person seat',
          `Lunch each day, printed learning materials, ${def.toolkitName}, Binpack Certificate of Completion`,
          def.upgradeDesc
        ]
      }
    ],
    faq: [
      {
        question: 'What is the daily schedule for this cohort?',
        answer:
          'Every cohort runs Monday to Friday: Registration opens at 08:30, facilitator-led training runs 09:00–13:00, and lunch is included daily from 13:00–14:00.'
      },
      {
        question: 'How many seats are available per cohort?',
        answer: 'Each cohort is capped at 25 in-person seats to keep the design thinking breakouts interactive and practical.'
      },
      {
        question: 'What is included in the cohort pass?',
        answer: `Every seat includes an in-person seat in Johannesburg, lunch each day, printed learning materials, the ${def.toolkitName}, and a Binpack Certificate of Completion.`
      }
    ]
  };
}

export const EVENTS: TrainingEvent[] = COHORT_CALENDAR_2027.map(createCohortEvent);

export const GUEST_USER: UserProfile = {
  id: 'guest',
  uid: '',
  name: 'Guest Learner',
  email: '',
  role: 'Guest Visitor',
  avatar: '/profile_pic.jpg',
  company: '',
  phone: '',
  xp: 0,
  level: 1,
  streakDays: 0,
  lastActiveDate: new Date().toISOString().split('T')[0],
  enrolledCourseIds: []
};

export const INITIAL_USER: UserProfile = {
  id: 'user-practitioner',
  name: 'Circular Practitioner',
  email: 'practitioner@binpack.co.za',
  role: 'Sustainability & Waste Transformation Practitioner',
  avatar: '/profile_pic.jpg',
  company: 'Binpack Academy',
  xp: 0,
  level: 1,
  streakDays: 0,
  lastActiveDate: new Date().toISOString().split('T')[0],
  enrolledCourseIds: []
};

export const INITIAL_USER_PROGRESS: Record<string, UserCourseProgress> = {};

export const INITIAL_TICKETS: UserTicket[] = [];

export const BADGES: BadgeAchievement[] = [
  {
    id: 'badge-first-step',
    title: 'FIRST STEP',
    description: 'Complete your first interactive lesson on Binpack Academy.',
    icon: 'Footprints',
    isUnlocked: false,
    category: 'learning'
  },
  {
    id: 'badge-on-fire',
    title: 'ON FIRE',
    description: 'Maintain an unbroken 7-day learning streak.',
    icon: 'Flame',
    isUnlocked: false,
    category: 'streak'
  },
  {
    id: 'badge-quiz-master',
    title: 'QUIZ MASTER',
    description: 'Score 90%+ on three consecutive interactive quizzes.',
    icon: 'Trophy',
    isUnlocked: false,
    category: 'quiz'
  },
  {
    id: 'badge-knowledge-builder',
    title: 'ZWL EQUATION PRACTITIONER',
    description: 'Complete all 5 modules of the ZWL curriculum.',
    icon: 'Layers',
    isUnlocked: false,
    category: 'learning'
  },
  {
    id: 'badge-expert',
    title: 'ASSOCIATE TIER COMPLETE',
    description: 'Submit your Capstone Transformation Plan to earn your Binpack Certificate of Completion.',
    icon: 'Award',
    isUnlocked: false,
    category: 'completion'
  },
  {
    id: 'badge-event-goer',
    title: 'WORKSHOP DELEGATE',
    description: 'Attend a live Binpack ZWL Workshop or cohort training session.',
    icon: 'Ticket',
    isUnlocked: false,
    category: 'learning'
  }
];

export const INITIAL_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'notif-welcome',
    title: '🌱 Welcome to Binpack Academy!',
    message: 'Welcome to Binpack Academy. Ground your circular projects in People + Process + Technology = Zero Waste To Landfill.',
    type: 'course',
    date: 'Just now',
    isRead: false
  }
];

export interface PathwayStageItem {
  stepNumber: string;
  title: string;
  status: 'Complete' | 'In Progress' | 'Up Next' | 'Locked';
  courseId: string;
  isUnlocked: boolean;
}

export const LEARNING_PATHWAY: {
  title: string;
  description: string;
  stages: PathwayStageItem[];
} = {
  title: 'ZERO WASTE TO LANDFILL (ZWL) CERTIFICATION PATHWAY',
  description: 'Three Tiers: Associate (This Course) → Practitioner (Lead Programmes) → Master Facilitator (Train & License).',
  stages: [
    {
      stepNumber: 'M1',
      title: 'Diagnosing Transformation Risk',
      status: 'Complete',
      courseId: 'course-zwl-individuals',
      isUnlocked: true
    },
    {
      stepNumber: 'M2',
      title: 'People — Stakeholder & Empathy Mapping',
      status: 'In Progress',
      courseId: 'course-zwl-individuals',
      isUnlocked: true
    },
    {
      stepNumber: 'M3',
      title: 'Process — Policy & SOP Design',
      status: 'Up Next',
      courseId: 'course-zwl-individuals',
      isUnlocked: false
    },
    {
      stepNumber: 'M4',
      title: 'Resourcing the Transformation',
      status: 'Locked',
      courseId: 'course-zwl-individuals',
      isUnlocked: false
    },
    {
      stepNumber: 'M5',
      title: 'Sequencing & Capstone Transformation Plan',
      status: 'Locked',
      courseId: 'course-zwl-individuals',
      isUnlocked: false
    }
  ]
};
