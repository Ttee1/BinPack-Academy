import { Course, TrainingEvent, Instructor, BadgeAchievement, UserProfile, AppNotification, UserCourseProgress, UserTicket } from '../types';
import { ZWL_INDIVIDUAL_MODULES, ZWL_MUNICIPAL_MODULES } from './zwlCurriculumData';

export const INSTRUCTORS: Instructor[] = [
  {
    id: 'inst-duduzile',
    name: 'Duduzile Ntuli',
    role: 'Founder & Circular Economy Lead',
    company: 'Binpack',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
    bio: "Developer of the ZWL Equation — Africa's first structured practitioner framework for human change management in the waste and circular economy sector. Co-designing sustainable interventions across Southern African municipalities, enterprise supply chains, and green micro-enterprises.",
    rating: 4.98,
    studentsCount: 3450,
    coursesCount: 1,
    socials: {
      linkedin: 'https://linkedin.com',
      website: 'https://www.binpack.co.za'
    }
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
    shortDescription: 'A change-management and transformation design course grounded in the ZWL Equation: People + Process + Technology = Zero Waste To Landfill. Five half-day modules aligned to the Associate tier.',
    description: 'This course equips individual waste management professionals, sustainability consultants, students, and entrepreneurs with a structured, practitioner-tested framework for designing and delivering waste and circular economy work that succeeds on the first attempt.\n\nGrounded in the ZWL Equation — People + Process + Technology = Zero Waste To Landfill — the course addresses a pattern seen repeatedly across the waste sector: technically sound projects, proposals, and pitches stalling or failing because the human and procedural groundwork was never laid before implementation.\n\nUsing a design thinking approach, participants learn to rethink and redesign their own projects and client engagements with people at the centre of the value chain. This is not a waste engineering or technical operations course. It is a change-management and transformation design course, purpose-built for anyone applying the ZWL Equation in their own capacity — whether consulting, freelancing, studying, or building a venture.',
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
    whoItsFor: 'Individual waste management professionals, sustainability consultants, students and early-career practitioners, and entrepreneurs building a circular economy venture, who want to build applied, credentialed skill in people-centred transformation design.',
    formatPoints: [
      'Five half-day modules, delivered as a cohort programme or condensed workshop format',
      'Practical, applied methodology — design thinking exercises, not lecture-only delivery',
      'Aligned to the Associate tier of the ZWL Certification pathway',
      'Facilitator-led, with templates and take-home tools for immediate application to your own projects'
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
    price: 1850,
    originalPrice: 2650,
    rating: 4.98,
    reviewCount: 242,
    learnersCount: 1480,
    coverImage: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=1200&q=80',
    badge: 'CORE ACCREDITATION',
    venue: 'Binpack Circular Innovation Hub, Sandton / Online Reading Portal',
    address: '160 Rivonia Road, Sandton, Johannesburg, 2196',
    locationCity: 'Johannesburg',
    date: '23 October 2026',
    isoDate: '2026-10-23',
    time: '09:00 – 16:30 SAST',
    onlineAccessIncluded: true,
    supportedFormats: ['reading'],
    ticketTypes: [
      {
        id: 'tkt-zwl-toolkit',
        name: 'DIGITAL TOOLKIT & INDIVIDUAL ACCESS',
        price: 1250,
        description: 'Standalone digital framework and template set in Word/Excel/PDF format, self-paced digital LMS vault, and credited toward Associate certification.',
        availableTickets: 50,
        perks: [
          'All 5 Fillable Toolkits (Diagnostic, Mapping, Guide, Roadmap, Checklist)',
          'Self-Paced Digital LMS Vault Access',
          'Purchase price credited toward Associate Tier enrolment',
          'Official Verifiable CPD Digital Certificate'
        ]
      },
      {
        id: 'tkt-zwl-associate',
        name: 'ASSOCIATE TIER PACKAGE PASS',
        price: 1850,
        description: 'Full 5 half-day programme package access (17.5 hours), live facilitator-led design thinking workshops, assessment of 5 submissions, and official Associate Tier Credential.',
        availableTickets: 25,
        perks: [
          'Full 5 Half-Day Programme Package (17.5 Total Hours)',
          'Facilitated Design Thinking Breakouts & Mentor Reviews',
          'Assessment on all 5 module submissions + Capstone plan',
          'Official Associate Tier Credential upon completion',
          'Physical Sandton Hub attendance OR 4K Live Interactive Stream'
        ]
      },
      {
        id: 'tkt-zwl-vip',
        name: 'PRACTITIONER UPGRADE & ADVISORY PASS',
        price: 3200,
        description: 'Includes Associate Package plus a dedicated 1-on-1 Transformation Plan Audit with Duduzile Ntuli for your actual client or municipal project.',
        availableTickets: 8,
        perks: [
          'Everything in Associate Tier Package Pass',
          '1-on-1 Project Diagnostic & Strategy Review with Duduzile Ntuli',
          'Dedicated Stakeholder Roadmap Review for your venture',
          'Fast-Track Evaluation for Tier 2 Practitioner Pathway',
          'VIP Networking Dinner with Municipal & ESG Directors'
        ]
      }
    ],
    agenda: [
      {
        time: '08:30 – 09:15',
        title: 'Registration, Coffee & Cohort Onboarding',
        description: 'Check-in with digital QR ticket, barista coffee, and distribution of the printed ZWL Equation Practitioner Handbook.'
      },
      {
        time: '09:15 – 10:45',
        title: 'Module 1: The ZWL Equation & SA Evidence Base',
        speakerName: 'Duduzile Ntuli',
        description: 'Why 90% of SA waste still goes to landfill (DSI/CSIR) and 97% of sites are non-compliant (AGSA). Personal Readiness Diagnostic lab.'
      },
      {
        time: '11:00 – 13:00',
        title: 'Module 2: People — Stakeholder & Empathy Mapping',
        speakerName: 'Duduzile Ntuli',
        description: 'Hands-on design thinking clinic mapping direct users, indirect stakeholders, decision-makers, and financiers.'
      },
      {
        time: '13:00 – 14:00',
        title: 'Networking Lunch & Practitioners Circle',
        description: 'Artisan lunch with sustainability consultants, municipal delegates, and circular entrepreneurs.'
      },
      {
        time: '14:00 – 15:30',
        title: 'Modules 3 & 4: Policy & SOP Design + Building the Case for Buy-In',
        speakerName: 'Duduzile Ntuli',
        description: 'Principle 1 (Naming accountability explicitly) and Principle 2 (Anchoring cases in verifiable evidence).'
      },
      {
        time: '15:45 – 17:00',
        title: 'Module 5: 4-Phase Roadmap Sequencing & Capstone Defense',
        speakerName: 'Duduzile Ntuli',
        description: 'Sequencing Stakeholder Alignment → Training → Pilot → Scale. Capstone integration and Associate certification guidelines.'
      }
    ],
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
    reviews: [
      {
        id: 'rev-zwl-1',
        authorName: 'Sipho Khumalo',
        authorRole: 'Senior Waste Management Officer, City of Ekurhuleni',
        authorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
        rating: 5,
        date: '12 August 2026',
        comment: 'The ZWL Equation completely reframed how we approach waste tenders. We previously spent millions on smart compactor bins that sat idle because informal reclaimers were excluded. Module 2 and 3 saved our new regional transfer station.',
        verifiedLearner: true
      },
      {
        id: 'rev-zwl-2',
        authorName: 'Anika Botha',
        authorRole: 'Circular Economy Consultant & ESG Auditor',
        authorAvatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80',
        rating: 5,
        date: '04 September 2026',
        comment: 'Citing the AGSA 97% non-compliance and CSIR 90% landfill rate in our corporate pitch (Module 4) unlocked immediate executive buy-in. Change management as risk mitigation is now our standard consulting framework.',
        verifiedLearner: true
      }
    ]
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
    shortDescription: 'A change-management and transformation design course purpose-built for the realities of municipal governance, budget cycles, and workforce dynamics. Practitioner tier certification.',
    description: 'This course equips municipal officials, waste management practitioners, and departmental leadership with a structured, practitioner-tested framework for designing and implementing waste management transformation that succeeds on the first attempt.\n\nGrounded in the ZWL Equation — People + Process + Technology = Zero Waste To Landfill — the course addresses a pattern seen repeatedly across the South African waste sector: technically sound interventions (new systems, routes, technologies, or infrastructure) stalling or failing because the human and procedural groundwork was never laid before implementation.\n\nUsing a design thinking approach, participants learn to rethink and redesign municipal waste management plans with people at the centre of the value chain — directly responding to the National Waste Management Strategy\'s call for structural transformation, not incremental fixes. This is not a waste engineering or technical operations course. It is a change-management and transformation design course, purpose-built for the realities of municipal governance, budget cycles, and workforce dynamics.',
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
    whoItsFor: 'Municipal waste management officials, department heads, IDP and transformation area leads, technical services managers, and supervisors responsible for implementing new systems, technologies, or service delivery models.',
    formatPoints: [
      'Five half-day modules, delivered as a cohort programme or condensed workshop format',
      'Practical, applied methodology — design thinking exercises, not lecture-only delivery',
      'Aligned to the Practitioner tier of the ZWL Certification pathway',
      'Facilitator-led, with templates and take-home tools for immediate on-the-job application'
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
    price: 3450,
    originalPrice: 4800,
    rating: 4.99,
    reviewCount: 184,
    learnersCount: 920,
    coverImage: '/assets/binpackm/sa_muni_audit_1790415602907.jpg',
    badge: 'PRACTITIONER TIER',
    venue: 'Johannesburg Civic Centre / Online Reading Portal & Interactive LMS',
    address: '158 Civic Boulevard, Braamfontein, Johannesburg, 2001',
    locationCity: 'Johannesburg',
    date: '14 November 2026',
    isoDate: '2026-11-14',
    time: '09:00 – 16:30 SAST',
    onlineAccessIncluded: true,
    supportedFormats: ['reading'],
    ticketTypes: [
      {
        id: 'tkt-zwl-muni-toolkit',
        name: 'MUNICIPAL TOOLKIT & SINGLE ACCESS',
        price: 2450,
        description: 'Standalone digital framework and template set in Word/Excel/PDF format, self-paced digital LMS vault, and credited toward Practitioner certification.',
        availableTickets: 40,
        perks: [
          'All 5 Municipal Framework Templates (Policy, SOPs, Roadmap, Risk Diagnostic)',
          'Full Digital LMS Vault with Municipal Guides & Case Studies',
          'Purchase price credited toward Practitioner Tier enrolment',
          'Official Verifiable CPD Municipal Transformation Certificate'
        ]
      },
      {
        id: 'tkt-zwl-muni-practitioner',
        name: 'PRACTITIONER TIER COHORT PASS',
        price: 3450,
        description: 'Full 5 half-day cohort programme (17.5 hours), live facilitated breakouts, municipal review of 5 deliverables, and official Practitioner Tier Credential.',
        availableTickets: 20,
        perks: [
          'Full 5 Half-Day Municipal Programme Package (17.5 Total Hours)',
          'Facilitated IDP/MTREF Municipal Budget & SOP Review Labs',
          'Assessment on all 5 module submissions + Capstone Transformation Plan',
          'Official Practitioner Tier Credential upon completion',
          'Physical Civic Centre Attendance OR 4K Live Interactive Stream'
        ]
      },
      {
        id: 'tkt-zwl-muni-delegation',
        name: 'MUNICIPAL DELEGATION & COUNCIL PASS (3-PACK)',
        price: 8500,
        description: 'Group registration for 3 municipal officials with dedicated on-site facilitation and customized IDP alignment advisory.',
        availableTickets: 6,
        perks: [
          'Everything in Practitioner Tier for 3 Delegates',
          'Dedicated On-Site Implementation Workshop with Duduzile Ntuli',
          'Customized Ward-Level Reclaimer Integration Review',
          'VIP Municipal Council Compliance Briefing',
          'Priority Accreditation in the ZWL National Municipal Directory'
        ]
      }
    ],
    agenda: [
      {
        time: '08:30 – 09:15',
        title: 'Municipal Registration & Mayoral Opening',
        description: 'Check-in with digital QR ticket, official ZWL municipal practitioner handbook handover, and breakfast briefing.'
      },
      {
        time: '09:15 – 10:45',
        title: 'Module 1: Diagnosing Transformation Risk & AGSA Audit Findings',
        speakerName: 'Duduzile Ntuli',
        description: 'Deep-dive into the 97% non-compliance findings, CSIR benchmarks, and municipal readiness scorecard calibration.'
      },
      {
        time: '11:00 – 13:00',
        title: 'Module 2: People — Municipal Stakeholder & Empathy Mapping',
        speakerName: 'Duduzile Ntuli',
        description: 'Hands-on design thinking clinic mapping depot crews, informal waste reclaimers, ward councilors, and rate-payers.'
      },
      {
        time: '13:00 – 14:00',
        title: 'Networking Lunch & Municipal Innovation Exchange',
        description: 'Buffet lunch and peer discussions on inter-departmental collaboration (Waste, Finance, Fleet, LED).'
      },
      {
        time: '14:00 – 15:15',
        title: 'Module 3: Process — Co-operative Onboarding SOPs',
        speakerName: 'Duduzile Ntuli',
        description: 'Drafting enforceable standard operating procedures for reclaimer integration and exception handling.'
      },
      {
        time: '15:30 – 16:30',
        title: 'Modules 4 & 5: IDP/MTREF Budget Justification & 4-Phase Roadmap',
        speakerName: 'Duduzile Ntuli',
        description: 'Securing council capital/opex buy-in, structuring phased pilot milestones, and Capstone Plan presentation.'
      }
    ],
    instructor: INSTRUCTORS[0],
    faqs: [
      {
        question: 'Who should attend the ZWL for Municipalities course?',
        answer: 'Waste management officials, department heads, IDP and transformation area leads, technical services managers, and supervisors responsible for implementing new systems, technologies, or service delivery models in South African local government.'
      },
      {
        question: 'Can our municipality claim CPD points or credit this toward council training?',
        answer: 'Yes. The ZWL Practitioner Programme is aligned with verifiable professional development standards in municipal governance and circular economy transition.'
      },
      {
        question: 'If we buy the standalone Municipal Toolkit first, can we upgrade later?',
        answer: 'Yes. The purchase price of the ZWL Toolkit for Municipalities can be 100% credited toward your subsequent enrolment in the full Practitioner Tier course.'
      },
      {
        question: 'How does this course handle informal waste reclaimers?',
        answer: 'Module 2 and Module 3 provide complete, practitioner-tested frameworks and ready-made SOP templates for integrating informal reclaimers into municipal collection streams without displacing their livelihoods or creating labour unrest.'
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
    reviews: [
      {
        id: 'rev-zwl-muni-1',
        authorName: 'Kgothatso Mokoena',
        authorRole: 'Director of Waste & Environmental Services, Gauteng Municipality',
        authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
        rating: 5,
        date: '18 August 2026',
        comment: 'The focus on IDP/MTREF alignment (Module 4) enabled us to secure R12.8M for our ward-level circular hub. For the first time, our CFO understood why people and SOPs had to come before buying new trucks.',
        verifiedLearner: true
      },
      {
        id: 'rev-zwl-muni-2',
        authorName: 'Naledi Dlamini',
        authorRole: 'Transformation Lead, Municipal Infrastructure Support',
        authorAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
        rating: 5,
        date: '02 September 2026',
        comment: 'The Co-operative Onboarding SOP (Module 3) resolved a two-year standoff with local reclaimers in Ward 14. We now have a formal partnership that diverted 180 tons in its first quarter.',
        verifiedLearner: true
      }
    ]
  }
];

export const EVENTS: TrainingEvent[] = [
  {
    id: 'event-zwl-associate-cohort-workshop',
    title: 'ZWL Associate Tier: Live Cohort Launch & Waste Transformation Workshop',
    slug: 'zwl-associate-cohort-launch-workshop',
    format: 'hybrid',
    date: '23 October 2026',
    isoDate: '2026-10-23',
    time: '09:00 – 16:30 SAST',
    locationCity: 'Johannesburg',
    venue: 'Binpack Circular Innovation Hub, Sandton / Hybrid 4K Live Portal',
    address: '160 Rivonia Road, Sandton, Johannesburg, 2196',
    coverImage: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80',
    shortDescription: 'Official live cohort launch for the ZWL for Individuals programme. Join circular economy practitioners, municipal consultants, and sustainability leaders in Sandton or via live hybrid portal.',
    description: 'The official live cohort launch and practical design workshop for the Zero Waste To Landfill (ZWL) Practitioner Programme (Associate Tier). Led by Duduzile Ntuli, this intensive workshop walks attendees through real-time application of the ZWL Equation: People + Process + Technology = Zero Waste To Landfill.\n\nParticipants will conduct live personal readiness diagnostics, build stakeholder empathy maps with peer groups, draft accountable SOP clauses, and structure their 4-phase project roadmap. Includes complete digital toolkit, bound handbook, artisan lunch, and official Associate credential evaluation.',
    instructor: INSTRUCTORS[0],
    onlineAccessIncluded: true,
    outcomes: [
      'Live facilitated execution of the 5 ZWL Equation toolkit items',
      'Direct feedback on your project risk list from Duduzile Ntuli',
      'Peer breakout sessions mapping reclaimer, municipal, and corporate stakeholders',
      'Accreditation prep review for the Associate Tier of the ZWL Certification Pathway'
    ],
    agenda: [
      {
        time: '08:30 - 09:15',
        title: 'Registration, Artisan Coffee & Delegate Check-In',
        description: 'Physical badge pickup at Sandton Hub with QR pass, barista coffee, and distribution of printed ZWL Handbook.'
      },
      {
        time: '09:15 - 10:45',
        title: 'Keynote: Why 90% of Waste Still Goes to Landfill',
        speakerName: 'Duduzile Ntuli',
        description: 'Analyzing the SA evidence base (NWMS 2026, AGSA MFMA audits, CSIR) and why technology stalls without groundwork.'
      },
      {
        time: '11:00 - 13:00',
        title: 'Design Thinking Breakout: People & Stakeholder Mapping',
        speakerName: 'Duduzile Ntuli',
        description: 'Interactive group mapping of direct users, indirect groups, and informal reclaimer integration.'
      },
      {
        time: '13:00 - 14:00',
        title: 'Networking Lunch & Circular Founders Roundtable',
        description: 'Catered gourmet lunch and networking between sustainability consultants and circular enterprise leaders.'
      },
      {
        time: '14:00 - 15:30',
        title: 'Policy & SOP Drafting Clinic: Naming Accountability Explicitly',
        speakerName: 'Duduzile Ntuli',
        description: 'Live redrafting of vague operational clauses into enforceable standard operating procedures.'
      },
      {
        time: '15:45 - 16:30',
        title: '4-Phase Roadmap Sequencing & Capstone Defense Briefing',
        speakerName: 'Duduzile Ntuli',
        description: 'Submission guidelines for Associate Tier accreditation and next steps for Tier 2 Practitioner pathway.'
      }
    ],
    ticketTypes: [
      {
        id: 'tkt-event-zwl-std',
        name: 'STANDARD HYBRID / PHYSICAL PASS',
        price: 1850,
        description: 'Full workshop day pass in Sandton or 4K live stream, artisan lunch, digital toolkit download, and Associate assessment submission.',
        availableTickets: 30,
        perks: [
          'In-Person Sandton Seat OR 4K Live Stream',
          'Complete 5-Item ZWL Toolkit & Templates',
          'Artisan Lunch & Networking Coffee Breaks',
          'Official Associate Tier Assessment Entry'
        ]
      },
      {
        id: 'tkt-event-zwl-vip',
        name: 'EXECUTIVE PRACTITIONER PASS',
        price: 3200,
        description: 'Includes front-row seating, private 1-on-1 Transformation Plan Audit with Duduzile Ntuli, and fast-track Tier 2 evaluation.',
        availableTickets: 8,
        perks: [
          'Front-Row Priority Seating',
          '1-on-1 Transformation Plan Advisory with Duduzile Ntuli',
          'Fast-Track Evaluation for Tier 2 Practitioner Pathway',
          'VIP Networking Reception with Municipal Leaders'
        ]
      }
    ],
    faq: [
      {
        question: 'What is the format of the workshop?',
        answer: 'It is a hybrid event. You can attend physically at the Binpack Circular Innovation Hub in Sandton, Johannesburg, or join via our interactive 4K online portal.'
      },
      {
        question: 'Does this workshop include the full Course 1 certification?',
        answer: 'Yes! Attending the workshop or buying the pass includes full access to the digital course, all 5 module assessments, and eligibility for Associate Tier certification.'
      },
      {
        question: 'What should I bring to the workshop?',
        answer: 'Bring a laptop or tablet, plus a real or hypothetical waste/circular project, proposal, or client brief that you are currently working on.'
      }
    ]
  }
];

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
    description: 'Complete all 5 modules of the ZWL for Individuals curriculum.',
    icon: 'Layers',
    isUnlocked: false,
    category: 'learning'
  },
  {
    id: 'badge-expert',
    title: 'ASSOCIATE TIER ACCREDITED',
    description: 'Submit your Capstone Transformation Plan and achieve verified Associate certification.',
    icon: 'Award',
    isUnlocked: false,
    category: 'completion'
  },
  {
    id: 'badge-event-goer',
    title: 'WORKSHOP DELEGATE',
    description: 'Attend a live Binpack ZWL Workshop or cohort masterclass session.',
    icon: 'Ticket',
    isUnlocked: false,
    category: 'learning'
  }
];

export const INITIAL_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'notif-welcome',
    title: '🌱 Welcome to Binpack Academy!',
    message: 'Welcome to ZWL for Individuals. Ground your circular projects in People + Process + Technology = Zero Waste To Landfill.',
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
