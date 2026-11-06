export interface ProgrammeStructureItem {
  moduleNumber: number;
  module: string;
  focus: string;
  duration: string;
}

export interface WhatsIncludedItem {
  itemNumber: number;
  item: string;
  whatItIs: string;
}

export interface StatHighlight {
  value: string;
  label: string;
  source: string;
}

export interface ContactInfo {
  brand: string;
  website: string;
  email: string;
  phone: string;
}

export interface ZwlCourseProgramme {
  organisation: string;
  programmeHeader: string;
  title: string;
  subtitle: string;
  courseOverviewParagraphs: string[];
  nationalStats: StatHighlight[];
  whoItsFor: string;
  format: string[];
  learningOutcomes: string[];
  programmeStructure: ProgrammeStructureItem[];
  whyBinpack: string[];
  contactInfo: ContactInfo;
}

export interface ZwlToolkitOverview {
  organisation: string;
  productSuite: string;
  title: string;
  subtitle: string;
  whatThisToolkitIsParagraphs: string[];
  nationalStats: StatHighlight[];
  whoItsFor: string;
  format: string[];
  whatYoullWalkAwayWith: string[];
  whatsIncluded: WhatsIncludedItem[];
  whyBinpack: string[];
  contactInfo: ContactInfo;
}

export const zwlCourseProgrammeData: ZwlCourseProgramme = {
  organisation: 'BINPACK',
  programmeHeader: 'Zero Waste To Landfill (ZWL) Practitioner Programme',
  title: 'ZWL FOR INDIVIDUALS',
  subtitle: 'People-Centred Design for Waste & Circular Economy Practitioners',
  courseOverviewParagraphs: [
    'This course equips individual waste management professionals, sustainability consultants, students, and entrepreneurs with a structured, practitioner-tested framework for designing and delivering waste and circular economy work that succeeds on the first attempt.',
    'Grounded in the ZWL Equation — People + Process + Technology = Zero Waste To Landfill — the course addresses a pattern seen repeatedly across the waste sector: technically sound projects, proposals, and pitches stalling or failing because the human and procedural groundwork was never laid before implementation.',
    'Using a design thinking approach, participants learn to rethink and redesign their own projects and client engagements with people at the centre of the value chain. This is not a waste engineering or technical operations course. It is a change-management and transformation design course, purpose-built for anyone applying the ZWL Equation in their own capacity — whether consulting, freelancing, studying, or building a venture.'
  ],
  nationalStats: [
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
  format: [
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
      module: '1. Diagnosing Transformation Risk',
      focus: 'Identify where a project or intervention is at risk across People, Process and Technology before you commit time or resources',
      duration: 'Half-day'
    },
    {
      moduleNumber: 2,
      module: '2. People — Stakeholder & Empathy Mapping',
      focus: 'Understand the lived realities of the people affected by a waste or circular economy project — clients, communities, teams — before designing solutions',
      duration: 'Half-day'
    },
    {
      moduleNumber: 3,
      module: '3. Process — Policy & SOP Design',
      focus: 'Translate people-centred insight into policy and SOPs that define how new systems interact with the judgement and accountability of the people using them',
      duration: 'Half-day'
    },
    {
      moduleNumber: 4,
      module: '4. Resourcing the Transformation',
      focus: 'Build the motivation and evidence base that secures buy-in and resourcing for a project, proposal, or client pitch',
      duration: 'Half-day'
    },
    {
      moduleNumber: 5,
      module: '5. Sequencing Implementation & Sustaining Change',
      focus: 'Sequence a phased pilot with monitoring and feedback loops, capstone transformation plan',
      duration: 'Half-day'
    }
  ],
  whyBinpack: [
    "Binpack is the developer of the ZWL Equation — Africa's first structured practitioner framework for human change management in the waste and circular economy sector. The framework is positioned as complementary to, not competing with, technical and engineering training: it addresses the human and procedural layer that determines whether a technically sound project actually succeeds.",
    'As demand grows for practitioners who can work across the human, policy, and technical dimensions of circular economy work, individuals who build this foundation early are better positioned for consulting, employment, and entrepreneurial opportunities in the sector. This course is aligned to the Associate tier of the ZWL Certification pathway.'
  ],
  contactInfo: {
    brand: 'Binpack',
    website: 'www.binpack.co.za',
    email: 'duduzile.ntuli@binpack.co.za',
    phone: '+27 71 865 7661'
  }
};

export const zwlToolkitOverviewData: ZwlToolkitOverview = {
  organisation: 'BINPACK',
  productSuite: 'ZWL Equation Product Suite',
  title: 'ZWL TOOLKIT FOR INDIVIDUALS',
  subtitle: 'A Personal Framework & Template Set for Waste and Circular Economy Practitioners',
  whatThisToolkitIsParagraphs: [
    'The ZWL Toolkit for Individuals is a standalone, self-contained framework and template set for people who want to apply people-centred design to waste and circular economy work in their own capacity — as a consultant, freelancer, student, or entrepreneur — without enrolling in the full ZWL Practitioner Programme.',
    'Grounded in the ZWL Equation — People + Process + Technology = Zero Waste To Landfill — it gives you the practical tools to diagnose risk in a project, map the people affected by it, and sequence implementation so that whatever you\'re designing lands on prepared ground rather than stalling on resistance or confusion.',
    'This is an accessible entry point, not a replacement for formal certification. It gives you the framework and templates to start applying the ZWL Equation immediately; the Associate tier of the ZWL Certification pathway builds the formally assessed, credentialed version of the same skill.'
  ],
  nationalStats: [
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
    'Individual waste management professionals, sustainability consultants, students and early-career practitioners, and entrepreneurs building a circular economy venture — anyone who wants the framework and tools for personal or freelance application, without an organisational purchase.',
  format: [
    'Digital download — editable templates in Word/Excel format, plus one PDF guide',
    'Self-paced — no facilitator required to use the toolkit',
    'Priced as an individual purchase, separate from organisational course enrolment',
    'Upgrade path — toolkit purchase price can be credited toward enrolment in the Associate tier of the ZWL Certification pathway'
  ],
  whatYoullWalkAwayWith: [
    'Diagnose where a waste or circular economy project you\'re working on is at risk of failure across the People, Process, and Technology dimensions, before committing time or resources.',
    'Map the people affected by a project — clients, communities, teams — using a structured stakeholder and empathy mapping template.',
    'Sequence a project roadmap that puts people and process alignment before technology or systems change.',
    'Assess your own readiness and skill gaps against the ZWL Equation before taking on a new project or client.',
    'Understand what\'s required for Associate tier certification, so you can decide whether and when to pursue it.'
  ],
  whatsIncluded: [
    {
      itemNumber: 1,
      item: 'Guide — Why Waste Transformation Efforts Fail Without People-Centred Design',
      whatItIs: 'The core ZWL Equation narrative, written for the individual practitioner, consultant, or entrepreneur applying it to their own projects or clients'
    },
    {
      itemNumber: 2,
      item: 'Personal Readiness Diagnostic',
      whatItIs: "A self-assessment (in the style of the course's risk scorecard) for identifying your own gaps across the People, Process, and Technology dimensions before starting a project"
    },
    {
      itemNumber: 3,
      item: 'Stakeholder & Empathy Mapping Template',
      whatItIs: "Editable template for mapping the people affected by a waste or circular economy initiative you're designing, consulting on, or pitching"
    },
    {
      itemNumber: 4,
      item: '4-Phase Project Roadmap Template',
      whatItIs: 'Sequencing template for structuring your own project or client engagement — stakeholder/policy alignment, training, pilot, and scale'
    },
    {
      itemNumber: 5,
      item: 'Associate Tier Certification Prep Checklist',
      whatItIs: "A guide to what's assessed at Associate level, so you know what to focus on before enrolling in the ZWL Certification pathway"
    }
  ],
  whyBinpack: [
    "Binpack is the developer of the ZWL Equation — Africa's first structured practitioner framework for human change management in the waste and circular economy sector. The framework is positioned as complementary to, not competing with, technical and engineering training: it addresses the human and procedural layer that determines whether a technically sound project actually succeeds.",
    'As demand grows for practitioners who can work across the human, policy, and technical dimensions of circular economy work, individuals who build this foundation early are better positioned for consulting, employment, and entrepreneurial opportunities in the sector.'
  ],
  contactInfo: {
    brand: 'Binpack',
    website: 'www.binpack.co.za',
    email: 'duduzile.ntuli@binpack.co.za',
    phone: '+27 71 865 7661'
  }
};

export const zwlMunicipalCourseProgrammeData: ZwlCourseProgramme = {
  organisation: 'BINPACK',
  programmeHeader: 'Zero Waste To Landfill (ZWL) Practitioner Programme',
  title: 'ZWL FOR MUNICIPALITIES',
  subtitle: 'People-Centred Design for Waste Transformation',
  courseOverviewParagraphs: [
    'This course equips municipal officials, waste management practitioners, and departmental leadership with a structured, practitioner-tested framework for designing and implementing waste management transformation that succeeds on the first attempt.',
    'Grounded in the ZWL Equation — People + Process + Technology = Zero Waste To Landfill — the course addresses a pattern seen repeatedly across the South African waste sector: technically sound interventions (new systems, routes, technologies, or infrastructure) stalling or failing because the human and procedural groundwork was never laid before implementation.',
    "Using a design thinking approach, participants learn to rethink and redesign municipal waste management plans with people at the centre of the value chain — directly responding to the National Waste Management Strategy's call for structural transformation, not incremental fixes. This is not a waste engineering or technical operations course. It is a change-management and transformation design course, purpose-built for the realities of municipal governance, budget cycles, and workforce dynamics."
  ],
  nationalStats: [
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
  format: [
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
      module: '1. Diagnosing Transformation Risk',
      focus: 'Identify where a plan is at risk across People, Process and Technology before resources are committed',
      duration: 'Half-day'
    },
    {
      moduleNumber: 2,
      module: '2. People — Stakeholder & Empathy Mapping',
      focus: 'Understand the lived realities of staff, supervisors and residents before designing systems or routes',
      duration: 'Half-day'
    },
    {
      moduleNumber: 3,
      module: '3. Process — Policy & SOP Design',
      focus: 'Translate people-centred insight into policy and SOPs that define how new systems interact with staff judgement and accountability',
      duration: 'Half-day'
    },
    {
      moduleNumber: 4,
      module: '4. Resourcing the Transformation',
      focus: 'Build the budget motivation and evidence base that secures resourcing within IDP/MTREF cycles',
      duration: 'Half-day'
    },
    {
      moduleNumber: 5,
      module: '5. Sequencing Implementation & Sustaining Change',
      focus: 'Sequence a phased pilot with monitoring and feedback loops, capstone transformation plan',
      duration: 'Half-day'
    }
  ],
  whyBinpack: [
    "Binpack is the developer of the ZWL Equation — Africa's first structured practitioner framework for human change management in the waste and circular economy sector. The framework is positioned as complementary to, not competing with, technical and engineering partners: it addresses the human and procedural layer that determines whether technically sound interventions — new systems, routes, or infrastructure — actually succeed.",
    'Course content and evidence are anchored in independently verifiable sources, including the AGSA MFMA 2024-25 municipal audit outcomes and the DSI/CSIR Waste RDI Roadmap Annual Progress Report.'
  ],
  contactInfo: {
    brand: 'Binpack',
    website: 'www.binpack.co.za',
    email: 'duduzile.ntuli@binpack.co.za',
    phone: '+27 71 865 7661'
  }
};

export const zwlMunicipalToolkitOverviewData: ZwlToolkitOverview = {
  organisation: 'BINPACK',
  productSuite: 'ZWL Equation Product Suite',
  title: 'ZWL TOOLKIT FOR MUNICIPALITIES',
  subtitle: 'A Standalone Framework & Template Set for Municipal Waste Transformation',
  whatThisToolkitIsParagraphs: [
    'The ZWL Toolkit for Municipalities is a standalone, self-contained framework and template set for municipalities that want to apply people-centred design to a waste or circular economy initiative without committing to the full ZWL Practitioner Programme.',
    'Grounded in the ZWL Equation — People + Process + Technology = Zero Waste To Landfill — it is built for departmental leadership and technical services teams who need practical tools now: to diagnose risk in a planned initiative, define stakeholder accountability across departments, private sector partners, and community structures, and sequence implementation so that new systems or technology land on prepared ground rather than stalling on resistance or confusion.',
    'This is an accessible entry point, not a replacement for the full course. It gives you the framework and templates; the course builds the applied skill to use them across a full transformation.'
  ],
  nationalStats: [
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
    'Municipal waste management officials, department heads, IDP and transformation area leads, and technical services managers who need a structured starting point for a waste or circular economy initiative — without a multi-day training commitment.',
  format: [
    'Digital download — editable templates in Word/Excel format, plus one PDF guide',
    'Self-paced — no facilitator required to use the toolkit',
    'Sold separately from the full ZWL Practitioner Programme, at a lower entry price point',
    'Upgrade path — toolkit purchase price can be credited toward enrolment in the full Practitioner course'
  ],
  whatYoullWalkAwayWith: [
    'Diagnose where a planned waste or circular economy initiative is at risk of failure across the People, Process, and Technology dimensions, before committing budget.',
    'Define stakeholder roles and accountability across departments, private sector partners, co-operatives, and community or ward structures using an editable policy template.',
    'Onboard new co-operative or community partners using a ready-made SOP template, without displacing existing livelihoods.',
    'Sequence an implementation roadmap that puts people and process alignment before technology or systems deployment.',
    'Assess your municipality\'s readiness before investing in new waste systems, routes, or incentive technology.'
  ],
  whatsIncluded: [
    {
      itemNumber: 1,
      item: 'Guide — Why Municipal Waste Programmes Stall Without People-Centred Design',
      whatItIs: 'The core ZWL Equation narrative, illustrated with public, well-documented municipal examples such as separation at source rollouts'
    },
    {
      itemNumber: 2,
      item: 'Stakeholder Management Policy Template',
      whatItIs: 'Editable framework defining roles and accountability across municipal departments, private sector partners, co-operatives, and ward/community structures'
    },
    {
      itemNumber: 3,
      item: 'SOP Template — Co-operative & Community Partner Onboarding',
      whatItIs: 'Standard operating procedure template for bringing new partners into a waste or circular economy programme without displacing existing co-operative livelihoods'
    },
    {
      itemNumber: 4,
      item: '4-Phase Implementation Roadmap Template',
      whatItIs: 'Sequencing template covering stakeholder/policy alignment, training, pilot, and scale — so new systems or technology are introduced onto prepared ground'
    },
    {
      itemNumber: 5,
      item: 'Readiness Checklist',
      whatItIs: 'A short diagnostic (in the style of the course\'s risk scorecard) for assessing whether a municipality is ready to introduce new waste systems, routes, or incentive technology'
    }
  ],
  whyBinpack: [
    "Binpack is the developer of the ZWL Equation — Africa's first structured practitioner framework for human change management in the waste and circular economy sector. The framework is positioned as complementary to, not competing with, technical and engineering partners: it addresses the human and procedural layer that determines whether technically sound interventions — new systems, routes, or infrastructure — actually succeed.",
    'Course content and evidence are anchored in independently verifiable sources, including the AGSA MFMA 2024-25 municipal audit outcomes and the DSI/CSIR Waste RDI Roadmap Annual Progress Report.'
  ],
  contactInfo: {
    brand: 'Binpack',
    website: 'www.binpack.co.za',
    email: 'duduzile.ntuli@binpack.co.za',
    phone: '+27 71 865 7661'
  }
};
