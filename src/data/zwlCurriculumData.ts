import { Module } from '../types';

export const ZWL_INDIVIDUAL_MODULES: Module[] = [
  {
    id: 'mod-zwl-1',
    title: 'Module 1: Diagnosing Transformation Risk',
    description: 'Identify where a project or intervention is at risk across People, Process and Technology before you commit time or resources.',
    durationHours: 3.5,
    durationLabel: 'Half-day',
    phase: 'UNDERSTAND',
    focus: 'Identify where a project or intervention is at risk across People, Process and Technology before you commit time or resources',
    interactiveActivity: {
      tool: 'Personal Readiness Diagnostic (Toolkit Item 2)',
      task: 'Evaluate your project across People, Process, and Technology (scores 1-5). Statements scoring 2 or below are your risk signs to carry into Module 2.',
      templateFileName: 'Toolkit_Item_2_Personal_Readiness_Diagnostic.xlsx',
      templateFileSize: '380 KB Excel'
    },
    moduleAssessment: {
      deliverable: 'Completed Diagnostic with Written Risk List',
      criteria: 'Assessed on: specificity of risks identified and use of the NWMS 2026 / AGSA / DSI-CSIR evidence base.'
    },
    lessons: [
      {
        id: 'les-zwl-1-guide',
        title: 'Module 1 Guide: Diagnosing Transformation Risk',
        durationMinutes: 45,
        type: 'reading',
        summaryText: 'People + Process + Technology = Zero Waste To Landfill. Why the equation gets skipped, South Africa\'s evidence base, and how to read the four failure signs before committing resources.',
        keyTakeaways: [
          'The Core Equation: People + Process + Technology = Zero Waste To Landfill.',
          'The Sequencing Rule: Interventions succeed only when people and process are addressed before technology is introduced.',
          'South Africa Evidence Base: 90% of waste goes to landfill (DSI/CSIR); 97% of municipal landfill sites are non-compliant (AGSA 2024-25).',
          'The 4 Recognisable Failure Signs: Unclear accountability, missing stakeholder buy-in, technology-led planning, and no monitoring plan.'
        ],
        readingContent: {
          overview: 'Facilitator walk-through by Duduzile Ntuli, Lead Developer of the ZWL Equation at Binpack. This guide covers why technology-led waste initiatives stall and how to use South Africa\'s official evidence base to diagnose risk early.',
          readTimeMinutes: 15,
          coreSections: [
            {
              heading: '1. The Core Equation',
              body: 'People + Process + Technology = Zero Waste To Landfill.\n\nThis is the core framework behind everything in this course. It states a simple but consistently ignored sequencing rule: a waste or circular economy intervention succeeds only when the people affected by it and the process that governs it are addressed before any technology or system is introduced. When technology is deployed first, it lands on unprepared ground — and stalls.'
            },
            {
              heading: '2. Why the Equation Gets Skipped',
              body: 'Technology is visible, fundable, and easy to point to as progress — a new bin, a new app, a new sorting line. People and process work is slower and less visible, so it gets compressed or skipped under time and budget pressure.\n\nThe result is a recognisable failure pattern across the sector: unclear accountability, missing stakeholder buy-in, technology-led planning, and no monitoring plan to catch problems early.'
            },
            {
              heading: "3. South Africa's Evidence Base",
              body: "Official national data demonstrates why buying equipment alone does not solve waste management challenges in South Africa:\n\n• 90% of South Africa's waste still goes directly to landfill (Source: Department of Science and Innovation / CSIR Waste RDI Roadmap Annual Progress Report).\n• 97% of inspected municipal landfill sites are non-compliant with waste management licences and environmental legislation (Source: Auditor-General South Africa 2024-25 MFMA Audit Outcomes).\n\nThree sources anchor every evidence-based claim in this course: the National Waste Management Strategy (NWMS) 2026, the AGSA MFMA audit outcomes, and the DSI/CSIR Waste RDI Roadmap. Anchoring your own project work in named, verifiable sources — rather than assertion alone — turns change management into indisputable risk mitigation."
            },
            {
              heading: '4. Reading the Risk Signs',
              body: 'Before purchasing bins, building apps, or signing leases, check your project against the 4 risk signs:\n1. Unclear accountability: When tasks are stated passively ("bins will be cleared"), nobody owns failures.\n2. Missing stakeholder buy-in: Frontline workers or informal reclaimers have not been consulted.\n3. Technology-led planning: Equipment specifications were drafted before user workflows were mapped.\n4. Absent monitoring plan: There is an official launch date, but no day-one feedback mechanism to catch friction.'
            }
          ]
        }
      },
      {
        id: 'les-zwl-1-tool',
        title: 'Interactive Activity: Personal Readiness Diagnostic (Toolkit Item 2)',
        durationMinutes: 30,
        type: 'exercise',
        summaryText: 'A self-assessment (in the style of the course risk scorecard) for identifying your own gaps across People, Process, and Technology before starting a project.',
        exerciseContent: {
          objective: 'Score each of the 9 statements 1 (not true yet) to 5 (fully in place). Be honest rather than optimistic. Statements scoring 2 or below are your risk signs to carry into Module 2.',
          instructions: 'Review each statement across People, Process, and Technology. Select your rating. The tool automatically compiles your flagged Risk List.',
          deliverablePrompt: 'Submit completed diagnostic with written risk list. Assessed on specificity of risks identified and use of the NWMS 2026 / AGSA / DSI-CSIR evidence base.',
          templateFileName: 'Toolkit_Item_2_Personal_Readiness_Diagnostic.xlsx',
          templateFileSize: '380 KB Excel',
          checklist: [
            { id: 'p1', task: 'PEOPLE: I know who the direct users, indirect stakeholders, decision-makers, and financiers are for this project.' },
            { id: 'p2', task: 'PEOPLE: I have spoken to at least one person who will be directly affected, not just the person commissioning the work.' },
            { id: 'p3', task: 'PEOPLE: I can name who loses out or is inconvenienced if this project goes ahead as currently planned.' },
            { id: 'pr1', task: 'PROCESS: There is a clear, named person accountable for each key decision in this project.' },
            { id: 'pr2', task: 'PROCESS: I have a policy, SOP, or process document I can point to — this isn\'t relying on informal understanding.' },
            { id: 'pr3', task: 'PROCESS: I know what happens, and who is informed, when something goes wrong during rollout.' },
            { id: 't1', task: 'TECHNOLOGY: Any system, app, or technology in this project is being introduced after people and process groundwork, not before.' },
            { id: 't2', task: 'TECHNOLOGY: I have a monitoring or feedback mechanism planned, not just a launch date.' },
            { id: 't3', task: 'TECHNOLOGY: I can point to a verifiable evidence source (not just assertion) that supports the need for this project.' }
          ]
        }
      },
      {
        id: 'les-zwl-1-quiz',
        title: 'Quiz 1: Module 1 Knowledge Check & Assessment Submission',
        durationMinutes: 15,
        type: 'quiz',
        summaryText: 'Four-question check on the ZWL Equation, sequencing rule, South Africa evidence base, and diagnostic thresholds.',
        quiz: {
          id: 'quiz-mod-1',
          title: 'Module 1 Knowledge Check: Diagnosing Transformation Risk',
          description: 'Evaluate your grasp of the ZWL Equation and South Africa national evidence anchors.',
          passingScore: 75,
          questions: [
            {
              id: 'q1-1',
              type: 'multiple-choice',
              prompt: 'What is the core sequencing rule of the ZWL Equation (People + Process + Technology = Zero Waste To Landfill)?',
              options: [
                'Technology must be procured first to show quick progress to funders.',
                'A waste or circular economy intervention succeeds only when the people affected by it and the process that governs it are addressed before technology is introduced.',
                'Process documents should be written only after trucks and apps are operational.',
                'Stakeholder consultation is only required if budget permits at the end.'
              ],
              correctAnswerIndex: 1,
              explanation: 'The ZWL Equation states that people and process groundwork must precede technology deployment. When technology is deployed first, it lands on unprepared ground and stalls.'
            },
            {
              id: 'q1-2',
              type: 'multiple-choice',
              prompt: 'Why does the ZWL Equation get skipped in waste and circular economy projects?',
              options: [
                'Technology is visible, fundable, and easy to point to as progress; people and process work is slower and less visible, so it gets compressed or skipped.',
                'Legislation in South Africa explicitly bans community engagement.',
                'Buying equipment is cheaper than talking to workers.',
                'Most projects already achieve zero waste without process planning.'
              ],
              correctAnswerIndex: 0,
              explanation: 'Technology (a new bin, app, or sorting line) is tangible and easy to point to. People and process work is slower and less visible, so it gets compressed under time pressure.'
            },
            {
              id: 'q1-3',
              type: 'multiple-choice',
              prompt: "What percentage of waste in South Africa still goes to landfill, and what percentage of inspected municipal landfill sites are non-compliant?",
              options: [
                '50% goes to landfill; 50% non-compliant.',
                '90% goes to landfill (DSI/CSIR); 97% of inspected sites are non-compliant (AGSA 2024-25).',
                '20% goes to landfill; 15% non-compliant.',
                '75% goes to landfill; 30% non-compliant.'
              ],
              correctAnswerIndex: 1,
              explanation: "Official figures: 90% of South Africa's waste still goes directly to landfill (DSI/CSIR Waste RDI Roadmap), and 97% of inspected municipal landfill sites are non-compliant (AGSA 2024-25 MFMA audit)."
            },
            {
              id: 'q1-4',
              type: 'multiple-choice',
              prompt: 'In the Personal Readiness Diagnostic (Toolkit Item 2), how are statements scored and which ones represent risk signs?',
              options: [
                'Scored from 1 to 10; only scores of 10 are risks.',
                'Scored 1 (not true yet) to 5 (fully in place); statements scoring 2 or below are your risk signs to carry into Module 2.',
                'Scored as pass/fail; only technology questions count.',
                'Scored randomly by an external auditor.'
              ],
              correctAnswerIndex: 1,
              explanation: 'Statements are scored 1 (not true yet) to 5 (fully in place). Statements scoring 2 or below are your risk signs to carry into Module 2.'
            }
          ]
        }
      }
    ]
  },
  {
    id: 'mod-zwl-2',
    title: 'Module 2: People — Stakeholder & Empathy Mapping',
    description: 'Understand the lived realities of the people affected by a waste or circular economy project — clients, communities, teams — before designing solutions.',
    durationHours: 3.5,
    durationLabel: 'Half-day',
    phase: 'EMPATHISE',
    focus: 'Understand the lived realities of the people affected by a waste or circular economy project — clients, communities, teams — before designing solutions',
    interactiveActivity: {
      tool: 'Stakeholder & Empathy Mapping Template (Toolkit Item 3)',
      task: 'List every stakeholder affected across direct users, indirect stakeholders, decision-makers, and financiers. Capture what they say, do, think, and feel. Extract the single key insight to carry into Module 3.',
      templateFileName: 'Toolkit_Item_3_Stakeholder_Empathy_Mapping_Template.xlsx',
      templateFileSize: '420 KB Excel'
    },
    moduleAssessment: {
      deliverable: 'Completed Stakeholder & Empathy Mapping Template',
      criteria: 'Assessed on: breadth of stakeholders mapped and depth of empathy insight (what they say, do, think, and feel for at least two groups).'
    },
    lessons: [
      {
        id: 'les-zwl-2-guide',
        title: 'Module 2 Guide: People — Stakeholder & Empathy Mapping',
        durationMinutes: 45,
        type: 'reading',
        summaryText: 'Why empathy precedes design. How to map the four stakeholder groups (direct users, indirect stakeholders, decision-makers, financiers) and use the four empathy quadrants to uncover what technical briefs miss.',
        keyTakeaways: [
          'Waste systems are human systems: Frontline workers, waste reclaimers, and communities determine whether materials get separated.',
          'The 4 Stakeholder Groups: Direct users, indirect stakeholders, decision-makers, and financiers.',
          'The 4 Empathy Quadrants: Says, Does, Thinks, Feels — capturing unwritten friction and incentives.',
          'Extracting the Core Insight: Every map must yield one actionable insight to carry into policy and SOP design in Module 3.'
        ],
        readingContent: {
          overview: 'Facilitator walk-through by Duduzile Ntuli on applying design thinking to waste transformation. Learn how to map lived realities before designing systems or drafting tenders.',
          readTimeMinutes: 15,
          coreSections: [
            {
              heading: '1. Why Empathy Precedes Design',
              body: 'Every waste flow depends on human choices made dozens of times a day. A collection worker deciding whether to hoist a heavy container, an informal reclaimer extracting cardboard from a kerbside bin, a store clerk sorting plastic film behind a loading dock, or a household resident separating organics.\n\nWhen projects ignore the human experience, people find workarounds. If a new sorting bin is awkward to empty, workers will bypass it. If an app adds 15 minutes of unpaid admin to an informal reclaimer\'s day, they will refuse to register. Empathy is not sentimentality; it is the operational investigation of human workflow.'
            },
            {
              heading: '2. The Four Stakeholder Groups',
              body: 'To prevent blindspots, map everyone affected across four categories:\n\n1. Direct Users: People who physically handle the waste, use the bins, operate the machinery, or log the data daily (e.g. informal waste reclaimers, depot sorters, municipal truck drivers).\n2. Indirect Stakeholders: People living or operating near the project whose daily lives or businesses are impacted (e.g. ward residents, adjacent shopkeepers, local scrap aggregators).\n3. Decision-Makers: Individuals with legal, operational, or political authority to approve, stall, or inspect the initiative (e.g. municipal waste managers, ward councillors, environmental health inspectors).\n4. Financiers: Organizations providing capital or subsidies (e.g. Producer Responsibility Organisations under EPR regulations, corporate ESG departments, municipal budget leads).'
            },
            {
              heading: '3. The Four Empathy Quadrants',
              body: 'For each key group, capture what a technical specification misses:\n\n• SAYS: What do they state publicly in meetings or surveys?\n• DOES: What observable actions and workarounds do they actually take on the ground?\n• THINKS: What unvoiced beliefs or assumptions are guiding their choices?\n• FEELS: What emotional states (fear of lost income, skepticism of municipal promises, pride in work) are driving resistance or cooperation?'
            },
            {
              heading: '4. Carrying the Insight into Module 3',
              body: 'Your empathy map is complete only when you extract one definitive operational insight. For example: "Reclaimers bypass the new intake scale because queue wait times exceed 45 minutes without shade or water." That insight becomes the exact operational problem solved in Module 3.'
            }
          ]
        }
      },
      {
        id: 'les-zwl-2-tool',
        title: 'Interactive Activity: Stakeholder & Empathy Mapping Template (Toolkit Item 3)',
        durationMinutes: 30,
        type: 'exercise',
        summaryText: 'Editable matrix for mapping direct users, indirect stakeholders, decision-makers, and financiers, capturing say/do/think/feel and extracting the key insight for Module 3.',
        exerciseContent: {
          objective: 'List every stakeholder affected by your project across all four groups. For at least two groups, detail say, do, think, and feel. Extract one primary operational insight to carry into policy design.',
          instructions: 'Complete the interactive 4-group matrix. Document the lived realities of each group and write your single synthesis insight.',
          deliverablePrompt: 'Submit completed Stakeholder & Empathy Mapping Template. Assessed on breadth of stakeholders mapped and depth of empathy insight for at least two groups.',
          templateFileName: 'Toolkit_Item_3_Stakeholder_Empathy_Mapping_Template.xlsx',
          templateFileSize: '420 KB Excel',
          checklist: [
            { id: 'stk-1', task: 'Direct Users mapped with Say, Do, Think, Feel observations.' },
            { id: 'stk-2', task: 'Indirect Stakeholders mapped with community and commercial context.' },
            { id: 'stk-3', task: 'Decision-Makers mapped with compliance and political pressures noted.' },
            { id: 'stk-4', task: 'Financiers mapped with return expectations and funding criteria noted.' },
            { id: 'stk-5', task: 'Single core operational insight extracted to carry into Module 3.' }
          ]
        }
      },
      {
        id: 'les-zwl-2-quiz',
        title: 'Quiz 2: Stakeholder & Empathy Mapping Knowledge Check',
        durationMinutes: 15,
        type: 'quiz',
        summaryText: 'Four-question check on the 4 stakeholder groups, empathy quadrants, and user-centred design in circular economy projects.',
        quiz: {
          id: 'quiz-mod-2',
          title: 'Module 2 Knowledge Check: People — Stakeholder & Empathy Mapping',
          description: 'Assess your ability to identify and map human dynamics in waste systems.',
          passingScore: 75,
          questions: [
            {
              id: 'q2-1',
              type: 'multiple-choice',
              prompt: 'What are the four stakeholder groups that must be mapped in Toolkit Item 3?',
              options: [
                'Engineers, accountants, salespeople, and lawyers.',
                'Direct users, indirect stakeholders, decision-makers, and financiers.',
                'National ministers, provincial premiers, mayors, and directors.',
                'Suppliers, competitors, customers, and distributors.'
              ],
              correctAnswerIndex: 1,
              explanation: 'Toolkit Item 3 defines the 4 stakeholder groups as: Direct users, Indirect stakeholders, Decision-makers, and Financiers.'
            },
            {
              id: 'q2-2',
              type: 'multiple-choice',
              prompt: 'What do the four empathy quadrants capture for each stakeholder group?',
              options: [
                'Budget, timeline, equipment brand, and software license.',
                'What they Say, Do, Think, and Feel.',
                'Salary, pension, union membership, and overtime hours.',
                'Distance to landfill, tonnage capacity, fuel consumption, and gate fees.'
              ],
              correctAnswerIndex: 1,
              explanation: 'Empathy mapping captures what the stakeholder says, does, thinks, and feels — uncovering human friction and incentives that technical briefs miss.'
            },
            {
              id: 'q2-3',
              type: 'multiple-choice',
              prompt: 'Why is empathy mapping considered an operational tool rather than a "soft" exercise in waste systems?',
              options: [
                'It is required by labor unions to increase holiday bonuses.',
                'Waste systems succeed or fail based on human choices and daily workflows; ignoring worker and citizen reality causes workarounds that defeat systems.',
                'It replaces the need to measure waste tonnages.',
                'It guarantees immediate financial grants from the European Union.'
              ],
              correctAnswerIndex: 1,
              explanation: 'Every waste flow depends on daily human choices. If new tools or bins impose friction or ignore user realities, people find workarounds that cause the project to fail.'
            },
            {
              id: 'q2-4',
              type: 'multiple-choice',
              prompt: 'What is the primary assessment criteria for the Module 2 deliverable in the Associate Tier certification?',
              options: [
                'Using the most complex graphic design template.',
                'Breadth of stakeholders mapped and depth of empathy insight for at least two groups.',
                'Having a university degree in sociology.',
                'Interviewing at least 1,000 people in a statistical survey.'
              ],
              correctAnswerIndex: 1,
              explanation: 'As stated in Toolkit Item 5: Module 2 is assessed on "breadth of stakeholders mapped and depth of empathy insight for at least two groups."'
            }
          ]
        }
      }
    ]
  },
  {
    id: 'mod-zwl-3',
    title: 'Module 3: Process — Policy & SOP Design',
    description: 'Translate people-centred insight into policy and SOPs that define how new systems interact with the judgement and accountability of the people using them.',
    durationHours: 3.5,
    durationLabel: 'Half-day',
    phase: 'DESIGN',
    focus: 'Translate people-centred insight into policy and SOPs that define how new systems interact with the judgement and accountability of the people using them',
    interactiveActivity: {
      tool: 'Policy or SOP Recommendation Drafter (Principle 1)',
      task: 'Draft one policy or standard operating procedure recommendation that addresses a Module 2 insight. Ensure accountability is explicitly named — implied accountability does not pass.',
      templateFileName: 'Module_3_Policy_SOP_Recommendation_Template.docx',
      templateFileSize: '210 KB Word'
    },
    moduleAssessment: {
      deliverable: 'One Drafted Recommendation Addressing a Module 2 Insight',
      criteria: 'Assessed on: whether accountability is explicitly named — implied accountability does not pass.'
    },
    lessons: [
      {
        id: 'les-zwl-3-guide',
        title: 'Module 3 Guide: Process — Policy & SOP Design',
        durationMinutes: 45,
        type: 'reading',
        summaryText: 'Principle 1: Name accountability explicitly. Why passive-voice policies collapse, writing in operational plain language for the frontline, and defining clear exception and failure protocols.',
        keyTakeaways: [
          'Principle 1: Name accountability explicitly — implied accountability does not pass.',
          'The Passive-Voice Trap: "Waste will be separated" vs "Depot Supervisor Thabo M. inspects intake bays at 08:30 daily".',
          'Operational Plain Language: Clear, numbered instructions usable on the sorting floor, not legalistic jargon.',
          'Failure Protocols: Every SOP must define what happens, and who is informed, when equipment breaks or contamination occurs.'
        ],
        readingContent: {
          overview: 'Facilitator walk-through by Duduzile Ntuli on translating empathy insights into practical, accountable governance. Learn how to draft procedures that frontline workers actually use.',
          readTimeMinutes: 15,
          coreSections: [
            {
              heading: '1. Principle 1: Name Accountability Explicitly',
              body: 'Implied accountability does not pass.\n\nThis is the first operational rule of the ZWL framework. When a policy or standard operating procedure uses passive phrasing — "materials must be separated", "bins will be emptied", "compliance should be monitored" — accountability belongs to everyone and therefore to no one.\n\nWhen a problem occurs, everyone assumes someone else was responsible. Principle 1 demands that every step in an SOP explicitly identifies the named job role or person responsible, their specific trigger action, and the consequence of non-performance.'
            },
            {
              heading: '2. The Failure of Implied Accountability',
              body: 'Diagnostic Statement 4: "There is a clear, named person accountable for each key decision in this project."\n\nIn municipal and corporate audits, projects repeatedly collapse because accountability was informal. When a key individual transfers or takes leave, unwritten processes evaporate. Explicit accountability ensures resilience: the role and procedure exist independently of who holds the title today.'
            },
            {
              heading: '3. Operational Plain Language',
              body: 'An SOP is an operational working tool, not a legal defense document. If a frontline sorter, driver, or depot clerk cannot understand the instructions within 60 seconds, the SOP has failed.\n\nWrite in direct, active voice:\n• Step 1: Reclaimer brings bags to Intake Scale A.\n• Step 2: Yard Clerk Sipho K. inspects contamination and logs gross weight.\n• Step 3: Yard Clerk prints dual receipt and hands pink copy to reclaimer.'
            },
            {
              heading: '4. What Happens When Something Goes Wrong',
              body: 'Diagnostic Statement 6: "I know what happens, and who is informed, when something goes wrong during rollout."\n\nMost SOPs only describe the happy path when everything works. A robust ZWL SOP explicitly defines the exception path:\n• If the digital scale loses power, who is called within 15 minutes?\n• What backup paper receipt book is authorized?\n• Who authorizes payouts when digital communication drops?'
            }
          ]
        }
      },
      {
        id: 'les-zwl-3-tool',
        title: 'Interactive Activity: Policy or SOP Recommendation Drafter (Principle 1)',
        durationMinutes: 30,
        type: 'exercise',
        summaryText: 'Draft an operational SOP addressing a Module 2 insight with named role accountability, step-by-step procedures, and exception escalation protocols.',
        exerciseContent: {
          objective: 'Draft one SOP or policy recommendation that translates a stakeholder insight from Module 2 into an accountable operational procedure. Apply Principle 1.',
          instructions: 'Fill in the title, Module 2 insight addressed, explicitly accountable role, numbered operational steps, and failure protocol.',
          deliverablePrompt: 'Submit one drafted recommendation addressing a Module 2 insight. Assessed on whether accountability is explicitly named — implied does not pass.',
          templateFileName: 'Module_3_Policy_SOP_Recommendation_Template.docx',
          templateFileSize: '210 KB Word',
          checklist: [
            { id: 'sop-1', task: 'Clear operational title and context.' },
            { id: 'sop-2', task: 'Directly addresses an insight mapped in Module 2.' },
            { id: 'sop-3', task: 'Named role explicitly accountable (Principle 1 applied).' },
            { id: 'sop-4', task: 'Written in operational plain language for the frontline.' },
            { id: 'sop-5', task: 'Clear exception protocol: who is informed when something breaks.' }
          ]
        }
      },
      {
        id: 'les-zwl-3-quiz',
        title: 'Quiz 3: Principle 1 & Operational Accountability',
        durationMinutes: 15,
        type: 'quiz',
        summaryText: 'Four-question check on Principle 1, active vs passive voice in SOP design, and failure escalation paths.',
        quiz: {
          id: 'quiz-mod-3',
          title: 'Module 3 Knowledge Check: Process — Policy & SOP Design',
          description: 'Assess your ability to establish clear operational accountability in circular economy processes.',
          passingScore: 75,
          questions: [
            {
              id: 'q3-1',
              type: 'multiple-choice',
              prompt: 'What is Principle 1 of the ZWL framework, and what is its non-negotiable rule?',
              options: [
                'Always buy the latest digital sensors; technology drives process.',
                'Name accountability explicitly — implied accountability does not pass.',
                'Keep all policies verbal so they can be changed easily.',
                'Only managers can be named in operational documents.'
              ],
              correctAnswerIndex: 1,
              explanation: 'Principle 1 is: "Name accountability explicitly — implied accountability does not pass." Unclear or shared accountability guarantees that nobody acts when friction occurs.'
            },
            {
              id: 'q3-2',
              type: 'multiple-choice',
              prompt: 'Which of the following phrases violates Principle 1 in an SOP?',
              options: [
                '"Yard Supervisor Thabo M. logs all incoming weight slips by 09:00 daily."',
                '"Recyclable waste will be monitored and sorted properly."',
                '"Intake Clerk Sipho K. inspects bags for contamination before stamping payment tickets."',
                '"Compliance Officer Lerato D. files the weekly hazardous waste report."'
              ],
              correctAnswerIndex: 1,
              explanation: '"Recyclable waste will be monitored and sorted properly" uses passive voice with implied accountability. No named role is accountable.'
            },
            {
              id: 'q3-3',
              type: 'multiple-choice',
              prompt: 'What must an SOP include according to Diagnostic Statement 6?',
              options: [
                'A full history of the local municipal council elections.',
                'A clear statement of what happens, and who is informed, when something goes wrong during rollout.',
                'A list of all equipment brands available in South Africa.',
                'An advertisement for external engineering consultants.'
              ],
              correctAnswerIndex: 1,
              explanation: 'Diagnostic Statement 6 requires: "I know what happens, and who is informed, when something goes wrong during rollout."'
            },
            {
              id: 'q3-4',
              type: 'multiple-choice',
              prompt: 'How is the Module 3 deliverable assessed in the Associate Tier certification pathway?',
              options: [
                'Assessed on whether accountability is explicitly named — implied accountability does not pass.',
                'Assessed on the length of the document (must be at least 50 pages).',
                'Assessed on whether an international law firm endorsed it.',
                'Assessed on how many color diagrams are included.'
              ],
              correctAnswerIndex: 0,
              explanation: 'As stated in Toolkit Item 5: Module 3 is "Assessed on: whether accountability is explicitly named — implied does not pass."'
            }
          ]
        }
      }
    ]
  },
  {
    id: 'mod-zwl-4',
    title: 'Module 4: Resourcing the Transformation',
    description: 'Build the motivation and evidence base that secures buy-in and resourcing for a project, proposal, or client pitch.',
    durationHours: 3.5,
    durationLabel: 'Half-day',
    phase: 'MOBILISE',
    focus: 'Build the motivation and evidence base that secures buy-in and resourcing for a project, proposal, or client pitch',
    interactiveActivity: {
      tool: 'One-Page Motivation Builder: Case for Buy-In (Principle 2)',
      task: 'Structure a one-page motivation across Problem, Evidence Base, Approach, and The Ask. Anchor the business case in verifiable evidence rather than assertion.',
      templateFileName: 'Module_4_One_Page_Motivation_Template.docx',
      templateFileSize: '240 KB Word'
    },
    moduleAssessment: {
      deliverable: 'One-Page Motivation: Problem, Evidence, Approach, Ask',
      criteria: 'Assessed on: use of independently verifiable evidence and clarity of the ask.'
    },
    lessons: [
      {
        id: 'les-zwl-4-guide',
        title: 'Module 4 Guide: Resourcing the Transformation',
        durationMinutes: 45,
        type: 'reading',
        summaryText: 'Principle 2: Anchor every case in verifiable evidence. Reframing change management as risk mitigation, and structuring the one-page motivation (Problem, Evidence, Approach, Ask) to secure sign-off.',
        keyTakeaways: [
          'Principle 2: Anchor every case in verifiable evidence — assertion alone does not secure buy-in.',
          'Risk Mitigation Reframing: People and process groundwork is insurance that prevents multi-million rand equipment investments from failing.',
          'The 4 Sections of a Winning Case: Problem, Evidence, Approach, and The Ask.',
          'Clarity of The Ask: Unambiguous requests for budget, authority, or timeline sign-off.'
        ],
        readingContent: {
          overview: 'Facilitator walk-through by Duduzile Ntuli on how to build an airtight business case for circular economy initiatives. Move from asking for "change management budget" to pitching critical project risk mitigation.',
          readTimeMinutes: 15,
          coreSections: [
            {
              heading: '1. Principle 2: Anchor Every Case in Verifiable Evidence',
              body: 'Assertion alone does not win budget.\n\nWhen pitching a project to a municipal CFO, a corporate ESG board, or a waste funding body, claims like "recycling is good for the environment" or "our staff need more training" carry little weight. Decision-makers see training as a soft cost to be cut when budgets tighten.\n\nPrinciple 2 demands that every case is anchored in checkable, external evidence: official audit outcomes, statutory national targets, or published industry benchmarks. When you point to the AGSA 2024-25 finding that 97% of municipal sites are non-compliant, you are not stating an opinion; you are identifying an imminent regulatory and financial penalty.'
            },
            {
              heading: '2. Reframing Change Management as Risk Mitigation',
              body: 'Do not ask for "human design" or "change management" budget in isolation. Position it as risk mitigation that protects capital expenditure.\n\nIf an organization is planning to spend R5 million on compactor trucks and digital scales, spending R400,000 on stakeholder alignment and frontline SOPs is not an extra expense — it is the 8% insurance policy that guarantees the R5 million investment actually operates.'
            },
            {
              heading: '3. The Architecture of the One-Page Motivation',
              body: 'Keep your motivation to a single, tightly argued page with 4 distinct sections:\n\n1. PROBLEM: A specific, bounded operational friction (e.g. "Contamination rates at the Northern Transfer Station stand at 42%, causing off-takers to reject 120 tons of recyclables monthly").\n2. EVIDENCE: A named, verifiable external source (e.g. NWMS 2026 statutory diversion requirements, AGSA audit warnings).\n3. APPROACH: How you sequence People + Process before technology (e.g. stakeholder alignment with informal reclaimers, drafting explicit SOPs, followed by a 90-day pilot).\n4. THE ASK: A precise, actionable request (e.g. "Approval of R350,000 operational budget and formal signing of the reclaimer SLA by 30 April 2027").'
            },
            {
              heading: '4. Clarity of The Ask',
              body: 'Many proposals stall because the decision-maker finishes reading and still does not know what action is required. Does this document require a signature? A budget transfer? A council resolution? State exactly what you need, who must provide it, and by what date.'
            }
          ]
        }
      },
      {
        id: 'les-zwl-4-tool',
        title: 'Interactive Activity: One-Page Motivation Builder (Principle 2)',
        durationMinutes: 30,
        type: 'exercise',
        summaryText: 'Interactive template for structuring your one-page motivation across Problem, Evidence Base, Approach, and The Ask.',
        exerciseContent: {
          objective: 'Build an airtight one-page motivation that secures buy-in and funding for your project by applying Principle 2 and structuring the four pillars.',
          instructions: 'Draft the Problem statement, cite your verifiable Evidence source, describe the People-first Approach, and write your specific Ask.',
          deliverablePrompt: 'Submit one-page motivation: Problem, Evidence, Approach, Ask. Assessed on use of independently verifiable evidence and clarity of the ask.',
          templateFileName: 'Module_4_One_Page_Motivation_Template.docx',
          templateFileSize: '240 KB Word',
          checklist: [
            { id: 'mot-1', task: 'Problem clearly defined with operational boundaries.' },
            { id: 'mot-2', task: 'Evidence base cited from verifiable source (NWMS, AGSA, DSI/CSIR).' },
            { id: 'mot-3', task: 'Approach sequences People and Process before equipment.' },
            { id: 'mot-4', task: 'The Ask is specific regarding budget, timeline, and authority.' },
            { id: 'mot-5', task: 'Document fits on a single, readable page.' }
          ]
        }
      },
      {
        id: 'les-zwl-4-quiz',
        title: 'Quiz 4: Principle 2 & The Case for Buy-In',
        durationMinutes: 15,
        type: 'quiz',
        summaryText: 'Four-question check on Principle 2, evidence anchoring, and the 4 sections of the one-page motivation.',
        quiz: {
          id: 'quiz-mod-4',
          title: 'Module 4 Knowledge Check: Resourcing the Transformation',
          description: 'Assess your ability to build an evidence-anchored business case.',
          passingScore: 75,
          questions: [
            {
              id: 'q4-1',
              type: 'multiple-choice',
              prompt: 'What is Principle 2 of the ZWL framework?',
              options: [
                'Buy equipment only on the last day of the fiscal year.',
                'Anchor every case in verifiable evidence — assertion alone does not secure buy-in.',
                'Always double your initial budget request.',
                'Never cite official government reports in business cases.'
              ],
              correctAnswerIndex: 1,
              explanation: 'Principle 2 is: "Anchor every case in verifiable evidence." Citing checkable sources (NWMS 2026, AGSA, DSI/CSIR) turns subjective claims into verified risk mitigation.'
            },
            {
              id: 'q4-2',
              type: 'multiple-choice',
              prompt: 'How should change management and stakeholder groundwork be positioned to financial decision-makers?',
              options: [
                'As an optional corporate social responsibility perk.',
                'As risk mitigation and insurance that protects capital expenditure from stalling or failing.',
                'As a legal loophole to bypass municipal tender rules.',
                'As a luxury to be funded only if there is leftover budget.'
              ],
              correctAnswerIndex: 1,
              explanation: 'People and process groundwork is risk mitigation. It prevents large capital investments in equipment from failing due to user resistance or absent procedures.'
            },
            {
              id: 'q4-3',
              type: 'multiple-choice',
              prompt: 'What are the four essential sections of the one-page motivation?',
              options: [
                'Introduction, Literature Review, Methodology, and Bibliography.',
                'Problem, Evidence, Approach, and The Ask.',
                'Executive Bio, Company History, Equipment Specs, and Price List.',
                'Summary, Strengths, Weaknesses, and Threats.'
              ],
              correctAnswerIndex: 1,
              explanation: 'The one-page motivation is structured across: (1) Problem, (2) Evidence, (3) Approach, and (4) The Ask.'
            },
            {
              id: 'q4-4',
              type: 'multiple-choice',
              prompt: 'What are the two primary evaluation criteria for the Module 4 deliverable in the Associate Tier?',
              options: [
                'Graphic design aesthetics and font selection.',
                'Use of independently verifiable evidence and clarity of the ask.',
                'Total number of pages and word count.',
                'Whether the project has already completed.'
              ],
              correctAnswerIndex: 1,
              explanation: 'As stated in Toolkit Item 5: Module 4 is "Assessed on: use of independently verifiable evidence and clarity of the ask."'
            }
          ]
        }
      }
    ]
  },
  {
    id: 'mod-zwl-5',
    title: 'Module 5: Sequencing Implementation & Sustaining Change',
    description: 'Sequence a phased pilot with monitoring and feedback loops, capstone transformation plan.',
    durationHours: 3.5,
    durationLabel: 'Half-day',
    phase: 'IMPLEMENT',
    focus: 'Sequence a phased pilot with monitoring and feedback loops, capstone transformation plan',
    interactiveActivity: {
      tool: '4-Phase Project Roadmap Template (Toolkit Item 4) & Prep Checklist (Toolkit Item 5)',
      task: 'Sequence your project across Phase 1 (Stakeholder & Policy Alignment), Phase 2 (Training), Phase 3 (Pilot), and Phase 4 (Scale). Review against Toolkit Item 5 Associate Tier Checklist.',
      templateFileName: 'Toolkit_Item_4_4_Phase_Project_Roadmap_Template.xlsx',
      templateFileSize: '480 KB Excel'
    },
    moduleAssessment: {
      deliverable: 'One-Page Capstone Transformation Plan Integrating Modules 1–4, Sequenced Across 4 Phases',
      criteria: 'Assessed on: coherent integration of all five modules — the primary Associate tier assessment.'
    },
    lessons: [
      {
        id: 'les-zwl-5-guide',
        title: 'Module 5 Guide: Sequencing Implementation & Sustaining Change',
        durationMinutes: 45,
        type: 'reading',
        summaryText: 'Landing on prepared ground. The 4 sequential phases (Alignment, Training, Pilot, Scale), designing day-one feedback loops, and preparing your capstone plan for Associate Tier certification.',
        keyTakeaways: [
          'Landing on Prepared Ground: Systems stall when deployed on unprepared ground; sequential staging ensures organizational readiness.',
          'The Strict Sequencing Rule: Each phase should only begin once the one before it is genuinely in place.',
          'The 4 Phases: Phase 1 (Alignment), Phase 2 (Training), Phase 3 (Pilot), Phase 4 (Scale).',
          'Day-One Feedback Loops: Rapid shift debriefs and visual trackers catch friction before it becomes systemic failure.'
        ],
        readingContent: {
          overview: 'Facilitator walk-through by Duduzile Ntuli on sequencing implementation and sustaining transformation. Learn how to stage rollouts so that technology lands on prepared ground.',
          readTimeMinutes: 15,
          coreSections: [
            {
              heading: '1. Landing on Prepared Ground',
              body: 'New systems and technology should land on prepared ground, not stall on resistance or confusion.\n\nThroughout this course, you have built the pieces of that preparation: diagnosing risk (Module 1), mapping stakeholder realities (Module 2), drafting accountable SOPs (Module 3), and securing verifiable buy-in (Module 4).\n\nModule 5 brings all four pieces together into a sequenced implementation roadmap. The non-negotiable rule: each phase should only begin once the one before it is genuinely in place. Never procure or deploy equipment while policy or training remains contested.'
            },
            {
              heading: '2. The Four Sequential Phases (Toolkit Item 4)',
              body: 'Structure your project across four distinct phases:\n\n• Phase 1: Stakeholder & Policy Alignment — Module 2 & 3 outputs go live first. Stakeholder consultations are finalized, memorandums of understanding are signed, and SOPs with named accountability are formally approved before any operational changes begin.\n• Phase 2: Training — Everyone involved is equipped to work within the new policy or procedure before anything launches. Sorters, drivers, weigh clerks, and managers complete certified hands-on walkthroughs.\n• Phase 3: Pilot — A small, bounded, monitored rollout. Test the new system on one specific waste stream or one designated neighborhood, with feedback loops built in from day one to catch mismatches early.\n• Phase 4: Scale — Expand only once the pilot\'s feedback data demonstrates that the process is holding up in practice and operational friction has been resolved.'
            },
            {
              heading: '3. Designing Day-One Feedback Loops',
              body: 'A pilot is an operational experiment. The goal of Phase 3 is not perfection on day one; it is discovering friction quickly while the stakes and costs are low.\n\nDo not wait for a quarterly report to discover bins are overflowing or sorters are bypassing scales. Build lightweight, low-overhead feedback channels from the first morning: 10-minute daily shift debriefs, visual whiteboard trackers on the sorting floor, and weekly reclaimer liaison huddles.'
            },
            {
              heading: '4. Associate Tier Certification Pathway',
              body: 'The Associate Tier credential evaluates your ability to synthesize all five modules into an integrated, real-world portfolio:\n\n1. Module 1 Deliverable: Personal Readiness Diagnostic with Written Risk List.\n2. Module 2 Deliverable: Completed Stakeholder & Empathy Mapping Template.\n3. Module 3 Deliverable: Drafted Policy or SOP Recommendation with Named Accountability.\n4. Module 4 Deliverable: One-Page Motivation (Problem, Evidence, Approach, Ask).\n5. Module 5 Capstone: One-Page Capstone Transformation Plan integrating all deliverables across the 4 phases.\n\nToolkit purchase price is credited toward enrolment in the Associate tier of the ZWL Certification pathway. Contact info@binpack.co.za to submit your portfolio.'
            }
          ]
        }
      },
      {
        id: 'les-zwl-5-tool',
        title: 'Interactive Activity: 4-Phase Project Roadmap Template (Toolkit Item 4)',
        durationMinutes: 30,
        type: 'exercise',
        summaryText: 'Sequence your project across Phase 1 (Alignment), Phase 2 (Training), Phase 3 (Pilot), and Phase 4 (Scale), defining What, Who is accountable, Target dates, and Success metrics.',
        exerciseContent: {
          objective: 'Sequence your project across the four phases. Each phase should only begin once the one before it is genuinely in place. Verify your portfolio against the Associate Tier Checklist.',
          instructions: 'Fill in the What, Who is accountable, Target date, and Metric for all four phases in the interactive roadmap template.',
          deliverablePrompt: 'Submit completed 4-Phase Project Roadmap Template and Capstone Transformation Plan.',
          templateFileName: 'Toolkit_Item_4_4_Phase_Project_Roadmap_Template.xlsx',
          templateFileSize: '480 KB Excel',
          checklist: [
            { id: 'rd-1', task: 'PHASE 1 (Stakeholder & Policy Alignment): What, Accountable person, Target date.' },
            { id: 'rd-2', task: 'PHASE 2 (Training): What, Accountable person, Target date.' },
            { id: 'rd-3', task: 'PHASE 3 (Pilot): What, Accountable person, Target date.' },
            { id: 'rd-4', task: 'PHASE 4 (Scale): What, Accountable person, Target date.' },
            { id: 'chk-cap', task: 'Capstone Transformation Plan integrating Modules 1–4 prepared for Associate submission.' }
          ]
        }
      },
      {
        id: 'les-zwl-5-quiz',
        title: 'Quiz 5: Final Comprehensive Capstone Quiz & Associate Certification Submission',
        durationMinutes: 20,
        type: 'quiz',
        summaryText: 'Final capstone assessment covering the ZWL Equation, Evidence Base, Principle 1, Principle 2, and 4-Phase Sequencing.',
        quiz: {
          id: 'quiz-mod-5',
          title: 'Final Capstone Assessment: ZWL Practitioner Associate Credential',
          description: 'Comprehensive evaluation of the entire ZWL Practitioner Programme curriculum across all five modules.',
          passingScore: 80,
          questions: [
            {
              id: 'q5-1',
              type: 'multiple-choice',
              prompt: 'In the 4-Phase Project Roadmap (Toolkit Item 4), when should Phase 2 (Training) begin?',
              options: [
                'Six months after the technology has already launched.',
                'Only once Phase 1 (Stakeholder & Policy Alignment) is genuinely in place.',
                'At the same time as Phase 4 scaling.',
                'Only if there is leftover budget at the end of the year.'
              ],
              correctAnswerIndex: 1,
              explanation: 'The fundamental sequencing rule of Toolkit Item 4 states: "each phase should only begin once the one before it is genuinely in place." Phase 2 follows Phase 1.'
            },
            {
              id: 'q5-2',
              type: 'multiple-choice',
              prompt: 'What is the primary assessment criteria for the Module 5 Capstone Transformation Plan in the Associate Tier?',
              options: [
                'The graphic design software used to export the PDF.',
                'Coherent integration of all five modules — the primary Associate tier assessment.',
                'Whether the student purchased equipment from preferred vendors.',
                'The number of social media followers of the organization.'
              ],
              correctAnswerIndex: 1,
              explanation: 'As stated in Toolkit Item 5: "Assessed on: coherent integration of all five modules — the primary Associate tier assessment."'
            },
            {
              id: 'q5-3',
              type: 'multiple-choice',
              prompt: 'What is the primary purpose of Phase 3 (Pilot) in the 4-Phase Roadmap?',
              options: [
                'Full nationwide procurement and rollout across all municipal districts.',
                'A small, bounded, monitored rollout with feedback loops built in from day one to catch mismatches early.',
                'Cancellation of all operational meetings.',
                'Immediate termination of all manual workers.'
              ],
              correctAnswerIndex: 1,
              explanation: 'Toolkit Item 4 defines Phase 3 (Pilot) as: "A small, bounded, monitored rollout — with feedback loops built in from day one to catch mismatches early."'
            },
            {
              id: 'q5-4',
              type: 'multiple-choice',
              prompt: 'When someone purchases the ZWL Toolkit for Individuals, how can they transition to full Associate Tier certification?',
              options: [
                'Toolkit purchase price is credited toward enrolment in the Associate tier of the ZWL Certification pathway.',
                'They must discard the toolkit and pay full price again.',
                'Associate tier certification is not available in South Africa.',
                'They must take a four-year university engineering degree first.'
              ],
              correctAnswerIndex: 0,
              explanation: 'As stated in Toolkit Item 5: "Toolkit purchase price is credited toward enrolment in the Associate tier of the ZWL Certification pathway. Contact info@binpack.co.za to enrol."'
            }
          ]
        }
      }
    ]
  }
];

export const ZWL_MUNICIPAL_MODULES: Module[] = [
  {
    id: 'mod-zwl-muni-1',
    title: 'Module 1: Diagnosing Transformation Risk',
    description: 'Identify where a municipal plan or intervention is at risk across People, Process and Technology before resources are committed.',
    durationHours: 3.5,
    durationLabel: 'Half-day',
    phase: 'UNDERSTAND',
    focus: 'Identify where a municipal plan is at risk across People, Process and Technology before resources are committed',
    interactiveActivity: {
      tool: 'Municipal Readiness Checklist (Toolkit Item 5)',
      task: 'Assess your municipality across governance, stakeholder alignment, frontline workflows, and operational technology before committing capital expenditure.',
      templateFileName: 'Toolkit_Item_5_Municipal_Readiness_Checklist.xlsx',
      templateFileSize: '410 KB Excel'
    },
    moduleAssessment: {
      deliverable: 'Municipal Risk Diagnostic Scorecard & Governance Gap Analysis',
      criteria: 'Assessed on: Identification of municipal IDP/MTREF alignment gaps, compliance with AGSA audit findings, and separation-at-source readiness.'
    },
    lessons: [
      {
        id: 'les-zwl-muni-1-guide',
        title: 'Module 1 Guide: Diagnosing Municipal Transformation Risk',
        durationMinutes: 45,
        type: 'reading',
        summaryText: 'People + Process + Technology = Zero Waste To Landfill. Why municipal waste programmes stall without people-centred design, the AGSA/CSIR evidence base, and pre-budget risk diagnosis.',
        keyTakeaways: [
          'The Core Equation: People + Process + Technology = Zero Waste To Landfill.',
          'The Municipal Reality: 97% of inspected municipal landfill sites are non-compliant (AGSA MFMA 2024-25); 90% of South African waste goes directly to landfill (DSI/CSIR).',
          'Why Municipal Initiatives Stall: Procuring expensive compactor trucks or smart bins without laying frontline operational and community groundwork guarantees failure.',
          'Diagnostic Before Budget: Diagnose failure risks across People, Process, and Technology dimensions before committing municipal capex in IDP cycles.'
        ],
        readingContent: {
          overview: 'Facilitated by Duduzile Ntuli, Circular Economy Lead at Binpack. Purpose-built for municipal officials, department heads, and technical services managers navigating public governance.',
          readTimeMinutes: 15,
          coreSections: [
            {
              heading: '1. The ZWL Equation in Local Government',
              body: 'Across South African local government, well-funded waste initiatives regularly stall or collapse within 18 months of launch. Separation at source pilots distribute color-coded bins to suburban streets only to see them contaminated or ignored; GPS fleet telemetry systems are deployed but ignored by dispatchers; and transfer station equipment sits idle.\n\nThe ZWL Equation — People + Process + Technology = Zero Waste To Landfill — explains why: technology and capital assets introduced before people and procedural frameworks are established land on unprepared ground. Technology accelerates an existing process; it cannot substitute for one.'
            },
            {
              heading: '2. The Independently Verifiable Evidence Base',
              body: 'Municipal leadership must base strategic proposals on incontrovertible public evidence:\n\n• 97% of inspected municipal landfill sites in South Africa are non-compliant with waste management licences and basic environmental standards (Auditor-General South Africa MFMA 2024-25 Audit Outcomes).\n• 90% of the country’s waste is still sent directly to landfill, missing vital resource recovery and job-creation targets (DSI/CSIR Waste RDI Roadmap Annual Progress Report).\n• The National Waste Management Strategy (NWMS) 2026 mandates structural transformation rather than incremental equipment procurement.'
            },
            {
              heading: '3. The Four Common Municipal Failure Patterns',
              body: '1. Capex Without Opex: Capital budget is allocated to buy sorting machinery or vehicles without budget for maintenance, fuel, or operator training.\n2. Displacing Informal Reclaimers: New collection routes or private contractor tenders shut out established informal waste reclaimers, sparking immediate community resistance and sabotage.\n3. Diffuse Departmental Accountability: Waste is treated as an environmental issue only, ignoring town planning, supply chain management, and community liaison departments.\n4. Launch-and-Leave: Projects celebrate an opening ribbon-cutting ceremony without day-to-day feedback loops to catch route friction.'
            }
          ]
        }
      },
      {
        id: 'les-zwl-muni-1-tool',
        title: 'Interactive Activity: Municipal Readiness Checklist (Toolkit Item 5)',
        durationMinutes: 30,
        type: 'exercise',
        summaryText: 'A short diagnostic scorecard for evaluating whether your municipality is ready to introduce new waste systems, routes, or incentive technology.',
        exerciseContent: {
          objective: 'Score your municipality across 9 strategic diagnostic statements (scores 1 to 5). Identify red-flag operational gaps before submitting MTREF budget requests.',
          instructions: 'Evaluate your current municipal department or proposed ward pilot. Any item scoring 2 or below requires targeted stakeholder or SOP intervention in Modules 2 & 3.',
          deliverablePrompt: 'Submit your completed Municipal Readiness Scorecard and gap analysis summary.',
          templateFileName: 'Toolkit_Item_5_Municipal_Readiness_Checklist.xlsx',
          templateFileSize: '410 KB Excel',
          checklist: [
            { id: 'm-p1', task: 'PEOPLE: Ward councilors, community leaders, and informal waste pickers have been actively engaged prior to technical specification.' },
            { id: 'm-p2', task: 'PEOPLE: Municipal truck drivers and depot crew supervisors were consulted on route timings and loading real-world constraints.' },
            { id: 'm-p3', task: 'PEOPLE: We have identified who stands to lose income or turf if the circular intervention succeeds as planned.' },
            { id: 'm-pr1', task: 'PROCESS: An approved Standard Operating Procedure (SOP) exists for co-operative onboarding and fair compensation.' },
            { id: 'm-pr2', task: 'PROCESS: Cross-departmental accountability is formalised between Waste, Fleet Management, Finance/SCM, and LED.' },
            { id: 'm-pr3', task: 'PROCESS: We have an escalation protocol for handling illegal dumping, contamination spikes, and vehicle breakdowns.' },
            { id: 'm-t1', task: 'TECHNOLOGY: Any new software, weighbridge telemetry, or smart sensor system is preceded by trained operational staff.' },
            { id: 'm-t2', task: 'TECHNOLOGY: Live data collection feeds directly into monthly municipal service delivery and budget oversight reports.' },
            { id: 'm-t3', task: 'TECHNOLOGY: All projected diversion volumes are verifiable against CSIR and NWMS benchmarks rather than vendor estimates.' }
          ]
        }
      },
      {
        id: 'les-zwl-muni-1-quiz',
        title: 'Quiz 1: Municipal Transformation Risk Knowledge Check',
        durationMinutes: 15,
        type: 'quiz',
        quiz: {
          id: 'quiz-muni-1',
          title: 'Module 1 Knowledge Check: Diagnosing Municipal Transformation Risk',
          description: 'Assess your comprehension of municipal waste transformation risks, AGSA audits, and the ZWL Equation.',
          passingScore: 75,
          questions: [
            {
              id: 'qm1-1',
              type: 'multiple-choice',
              prompt: 'According to the Auditor-General South Africa (AGSA) 2024-25 MFMA audit outcomes, what percentage of inspected municipal landfill sites were found to be non-compliant?',
              options: ['45%', '62%', '80%', '97%'],
              correctAnswerIndex: 3,
              explanation: 'The AGSA 2024-25 report verified that 97% of inspected municipal landfill sites were non-compliant with waste management licences and statutory regulations.'
            },
            {
              id: 'qm1-2',
              type: 'multiple-choice',
              prompt: 'Why do municipal waste management technology deployments (such as automated trucks or telemetry apps) frequently fail?',
              options: [
                'Because technology is inherently unsuited for African municipal environments.',
                'Because the human, community, and procedural groundwork was never laid before technology implementation.',
                'Because landfill sites do not have electricity connections.',
                'Because national legislation prohibits digital systems in municipalities.'
              ],
              correctAnswerIndex: 1,
              explanation: 'Grounded in the ZWL Equation, technical interventions stall when introduced onto unprepared ground without people and process alignment.'
            },
            {
              id: 'qm1-3',
              type: 'multiple-choice',
              prompt: 'Which official national progress report documents that 90% of South Africa’s waste still goes directly to landfill?',
              options: [
                'DSI/CSIR Waste RDI Roadmap Annual Progress Report',
                'Johannesburg Stock Exchange Annual Sustainability Bulletin',
                'South African Revenue Service Customs Ledger',
                'National Tourism Board Eco-Index'
              ],
              correctAnswerIndex: 0,
              explanation: 'The Department of Science and Innovation (DSI) and CSIR Waste RDI Roadmap Annual Progress Report verifies that 90% of waste is landfilled.'
            }
          ]
        }
      }
    ]
  },
  {
    id: 'mod-zwl-muni-2',
    title: 'Module 2: People — Stakeholder & Empathy Mapping',
    durationHours: 3.5,
    durationLabel: 'Half-day',
    phase: 'PEOPLE',
    focus: 'Understand the lived realities of operational staff, supervisors, informal reclaimers, and residents before designing systems or routes',
    interactiveActivity: {
      tool: 'Stakeholder Management Policy Template (Toolkit Item 2)',
      task: 'Map roles, accountabilities, and friction points across municipal departments, private sector partners, co-operatives, and ward structures.',
      templateFileName: 'Toolkit_Item_2_Stakeholder_Management_Policy_Template.docx',
      templateFileSize: '480 KB Word'
    },
    moduleAssessment: {
      deliverable: 'Municipal Stakeholder Accountability Framework & Reclaimer Empathy Map',
      criteria: 'Assessed on: Depth of frontline operational empathy, integration of informal pickers without displacement, and inter-departmental governance.'
    },
    lessons: [
      {
        id: 'les-zwl-muni-2-guide',
        title: 'Module 2 Guide: Understanding Frontline & Community Realities',
        durationMinutes: 45,
        type: 'reading',
        summaryText: 'Designing with municipal operational reality. Empathy mapping for compactor crews, depot superintendents, informal waste reclaimers, and resident rate-payers.',
        keyTakeaways: [
          'The 4 Critical Municipal Stakeholder Groups: Internal operational staff, informal waste reclaimers, inter-departmental peers (SCM/LED/Finance), and residents.',
          'Preventing Displacement: How integration of informal waste reclaimers creates municipal cost savings while safeguarding vulnerable livelihoods.',
          'Empathy Mapping for Operations: Understanding physical hazards, overtime pressures, and tool shortages before drafting mandatory policies.'
        ],
        readingContent: {
          overview: 'Techniques for conducting empathetic operational interviews across municipal waste yards, buy-back centres, and township collection routes.',
          readTimeMinutes: 15,
          coreSections: [
            {
              heading: '1. The Human Ecosystem of Municipal Waste',
              body: 'Waste management is not a mechanical logistics problem; it is a complex human ecosystem. The people who handle waste daily — compactor operators, truck loaders, depot sorters, and informal street reclaimers — possess granular, real-time knowledge of neighborhood dynamics that no GIS software can replicate. When municipal leaders fail to consult them, new routes collapse on day one.'
            },
            {
              heading: '2. Formalising the Informal Economy',
              body: 'In South Africa, informal reclaimers recover up to 80% of all post-consumer packaging paper and plastic, saving municipalities hundreds of millions of Rands annually in landfill airspace. A people-centred municipal plan formalises these contributors through co-operatives, protective PPE, designated buy-back access, and fair weighbridge access, rather than criminalising them.'
            },
            {
              heading: '3. The Stakeholder Policy Framework',
              body: 'Toolkit Item 2 provides an editable policy template defining explicit rights and duties across municipal directorates. Inter-departmental friction (such as SCM delays in procuring truck tyres) must be mapped as systemic risks with pre-agreed escalation mechanisms.'
            }
          ]
        }
      },
      {
        id: 'les-zwl-muni-2-tool',
        title: 'Interactive Activity: Stakeholder Management Policy & Empathy Mapping',
        durationMinutes: 30,
        type: 'exercise',
        summaryText: 'Apply structured design thinking tools to document the perspectives of compactor operators, reclaimers, and community leaders.',
        exerciseContent: {
          objective: 'Complete a multi-quadrant stakeholder empathy map identifying what frontline actors think, feel, see, say, do, and fear regarding planned waste changes.',
          instructions: 'Select a priority municipal ward. Map the needs of informal reclaimers and depot crew supervisors into the Stakeholder Management Policy matrix.',
          deliverablePrompt: 'Submit your completed Stakeholder Management Policy Template and Ward Empathy Canvas.',
          templateFileName: 'Toolkit_Item_2_Stakeholder_Management_Policy_Template.docx',
          templateFileSize: '480 KB Word'
        }
      },
      {
        id: 'les-zwl-muni-2-quiz',
        title: 'Quiz 2: Municipal Stakeholder Engagement Knowledge Check',
        durationMinutes: 15,
        type: 'quiz',
        quiz: {
          id: 'quiz-muni-2',
          title: 'Module 2 Knowledge Check: People & Stakeholder Governance',
          description: 'Assess understanding of reclaimer integration, operational empathy, and municipal policy co-design.',
          passingScore: 75,
          questions: [
            {
              id: 'qm2-1',
              type: 'multiple-choice',
              prompt: 'What proportion of post-consumer paper and packaging plastic in South Africa is recovered by the informal reclaimer sector?',
              options: ['Less than 10%', 'Approximately 30%', 'Up to 80-90%', 'None, it is done solely by municipalities'],
              correctAnswerIndex: 2,
              explanation: 'CSIR and industry studies verify that informal waste reclaimers recover up to 80-90% of South Africa’s post-consumer paper and packaging.'
            },
            {
              id: 'qm2-2',
              type: 'multiple-choice',
              prompt: 'What is the danger of drafting a municipal separation-at-source policy without engaging local informal waste reclaimers?',
              options: [
                'Recyclables become too clean.',
                'Reclaimers lose their primary income source, triggering community friction and project disruption.',
                'The municipal credit rating improves immediately.',
                'Vehicles automatically increase their fuel efficiency.'
              ],
              correctAnswerIndex: 1,
              explanation: 'Displacing informal reclaimers without structured integration undermines livelihoods and routinely leads to resistance and project failure.'
            }
          ]
        }
      }
    ]
  },
  {
    id: 'mod-zwl-muni-3',
    title: 'Module 3: Process — Policy & SOP Design',
    durationHours: 3.5,
    durationLabel: 'Half-day',
    phase: 'PROCESS',
    focus: 'Translate people-centred insight into policy and SOPs that define how new systems interact with staff judgement, exception-handling, and accountability',
    interactiveActivity: {
      tool: 'SOP Template — Co-operative & Community Partner Onboarding (Toolkit Item 3)',
      task: 'Standardize the standard operating procedure for onboarding community co-operatives into municipal waste service delivery.',
      templateFileName: 'Toolkit_Item_3_SOP_Partner_Onboarding.docx',
      templateFileSize: '420 KB Word'
    },
    moduleAssessment: {
      deliverable: 'Municipal Standard Operating Procedure (SOP) & Exception-Handling Protocol',
      criteria: 'Assessed on: Clear delineation of decision gates, dispute resolution, transparent pay-per-kg scales, and worker health & safety compliance.'
    },
    lessons: [
      {
        id: 'les-zwl-muni-3-guide',
        title: 'Module 3 Guide: Designing Resilient Municipal Standard Operating Procedures',
        durationMinutes: 45,
        type: 'reading',
        summaryText: 'Drafting policies that survive shift changes. Decision trees for contamination, vehicle breakdowns, weighbridge downtime, and reclaimer disputes.',
        keyTakeaways: [
          'Why Written SOPs Matter: Relying on informal operational customs creates catastrophic failure when personnel rotate.',
          'The Co-operative Onboarding Template: Establishing fair service-level agreements between municipal depots and registered micro-enterprises.',
          'Exception Handling as Core Design: Defining exactly what truck drivers do when commercial bins contain hazardous materials.'
        ],
        readingContent: {
          overview: 'How to write municipal waste SOPs that are clear, legally compliant with MFMA and OHS regulations, and practical for frontline staff.',
          readTimeMinutes: 15,
          coreSections: [
            {
              heading: '1. Bridging the Intent-Execution Gap',
              body: 'Municipal strategy documents are often beautifully written by external consultants, yet daily operations on the ground revert to old, wasteful habits. The bridge between strategic intent and daily execution is the Standard Operating Procedure (SOP). A resilient SOP specifies who does what, when, with what tool, and what to do when exceptions occur.'
            },
            {
              heading: '2. Onboarding Co-operatives Safely',
              body: 'Toolkit Item 3 outlines a complete, step-by-step onboarding protocol for community-based recycling co-operatives. It details registration verification, site induction, PPE compliance, weighbridge receipts, and weekly or bi-weekly electronic disbursement schedules that prevent payment disputes.'
            }
          ]
        }
      },
      {
        id: 'les-zwl-muni-3-tool',
        title: 'Interactive Activity: Co-operative & Community Partner Onboarding SOP (Toolkit Item 3)',
        durationMinutes: 30,
        type: 'exercise',
        summaryText: 'Draft an enforceable municipal operating procedure governing partnership with green SMMEs and informal reclaimers.',
        exerciseContent: {
          objective: 'Customize the SOP template for your municipality, defining roles, daily weighbridge protocols, and dispute resolution channels.',
          instructions: 'Work through the 5 sections of Toolkit Item 3. Define the criteria for co-operative onboarding, safety gear, and payment mechanisms.',
          deliverablePrompt: 'Submit your completed Partner Onboarding SOP and operational workflow diagram.',
          templateFileName: 'Toolkit_Item_3_SOP_Partner_Onboarding.docx',
          templateFileSize: '420 KB Word'
        }
      },
      {
        id: 'les-zwl-muni-3-quiz',
        title: 'Quiz 3: Municipal SOP & Policy Knowledge Check',
        durationMinutes: 15,
        type: 'quiz',
        quiz: {
          id: 'quiz-muni-3',
          title: 'Module 3 Knowledge Check: Process & SOP Design',
          description: 'Evaluate mastery of municipal standard operating procedures and formal partnership workflows.',
          passingScore: 75,
          questions: [
            {
              id: 'qm3-1',
              type: 'multiple-choice',
              prompt: 'What is the most frequent cause of breakdown in municipal co-operative waste partnerships?',
              options: [
                'Lack of written SOPs and irregular, delayed payout processes.',
                'Too much protective clothing.',
                'High collection volume of clean plastic.',
                'Excessive community participation.'
              ],
              correctAnswerIndex: 0,
              explanation: 'Without clear, written SOPs and predictable, transparent remuneration workflows, informal and co-operative partnerships break down rapidly.'
            }
          ]
        }
      }
    ]
  },
  {
    id: 'mod-zwl-muni-4',
    title: 'Module 4: Resourcing the Transformation',
    durationHours: 3.5,
    durationLabel: 'Half-day',
    phase: 'RESOURCE',
    focus: 'Build the budget motivation and evidence base that secures resourcing within municipal IDP and MTREF cycles',
    interactiveActivity: {
      tool: 'IDP / MTREF Budget Motivation & Risk Case Builder',
      task: 'Structure a defensible budget justification aligned with MFMA regulations, demonstrating long-term landfill airspace savings and revenue opportunities.',
      templateFileName: 'Toolkit_Item_4_Municipal_Budget_Motivation.xlsx',
      templateFileSize: '390 KB Excel'
    },
    moduleAssessment: {
      deliverable: 'IDP Circular Waste Chapter & MTREF 3-Year Capital/Opex Justification',
      criteria: 'Assessed on: Verifiable financial modeling, calculation of avoided landfill disposal costs, and MFMA SCM compliance.'
    },
    lessons: [
      {
        id: 'les-zwl-muni-4-guide',
        title: 'Module 4 Guide: Securing Budget in Municipal IDP & MTREF Cycles',
        durationMinutes: 45,
        type: 'reading',
        summaryText: 'How municipal money moves. Aligning circular economy programmes with the Municipal Finance Management Act (MFMA) and Integrated Development Plans (IDP).',
        keyTakeaways: [
          'The IDP/MTREF Timeline: When and how waste management proposals must be submitted to municipal CFOs and budget committees.',
          'Quantifying Avoided Costs: How diverting 1 ton of organic and recyclable waste saves R350-R650 in municipal landfill airspace costs.',
          'Grant Financing & EPR: Leveraging Extended Producer Responsibility (EPR) funds and the Municipal Infrastructure Grant (MIG) for resource recovery.'
        ],
        readingContent: {
          overview: 'Strategic financial planning for municipal waste transformation. Translating sustainability concepts into the language of municipal finance directors.',
          readTimeMinutes: 15,
          coreSections: [
            {
              heading: '1. Speaking the Language of Municipal Finance',
              body: 'Municipal Treasury and CFOs are constrained by strict audit compliance and competing claims for water, electricity, and roads. To win budget approval for circular initiatives, waste managers must demonstrate that circularity reduces operational risk and delivers direct savings in landfill closure and rehabilitation liabilities.'
            },
            {
              heading: '2. The Economics of Landfill Airspace',
              body: 'Constructing a new compliant engineered landfill cell costs upwards of R40 million to R100 million. Every cubic meter of landfill airspace consumed prematurely is a direct future liability. Proving that separation-at-source extends cell lifespan by 5 to 7 years provides CFOs with an unassailable financial justification.'
            }
          ]
        }
      },
      {
        id: 'les-zwl-muni-4-tool',
        title: 'Interactive Activity: Municipal IDP / MTREF Budget Motivation Builder',
        durationMinutes: 30,
        type: 'exercise',
        summaryText: 'Build a financial motivation sheet balancing capital outlay against operational savings and Extended Producer Responsibility (EPR) subsidies.',
        exerciseContent: {
          objective: 'Develop a 3-year MTREF budget motivation for a ward-level circular waste hub, including projected landfill airspace cost savings.',
          instructions: 'Fill in municipal baseline tonnage, transport costs, and co-operative partner incentives to generate a financial motivation memorandum.',
          deliverablePrompt: 'Submit your completed 3-Year MTREF Budget Motivation spreadsheet and narrative executive summary.',
          templateFileName: 'Toolkit_Item_4_Municipal_Budget_Motivation.xlsx',
          templateFileSize: '390 KB Excel'
        }
      },
      {
        id: 'les-zwl-muni-4-quiz',
        title: 'Quiz 4: Municipal Budgeting & Finance Knowledge Check',
        durationMinutes: 15,
        type: 'quiz',
        quiz: {
          id: 'quiz-muni-4',
          title: 'Module 4 Knowledge Check: Municipal Resourcing & MFMA Alignment',
          description: 'Assess grasp of municipal budget cycles, landfill economics, and avoided-cost justifications.',
          passingScore: 75,
          questions: [
            {
              id: 'qm4-1',
              type: 'multiple-choice',
              prompt: 'What does MTREF stand for in the context of South African municipal budgeting?',
              options: [
                'Medium Term Revenue and Expenditure Framework',
                'Municipal Technical Recycling Evaluation Fund',
                'Metropolitan Trash Resource and Energy Formula',
                'Ministerial Transport Regional Emergency Facility'
              ],
              correctAnswerIndex: 0,
              explanation: 'MTREF stands for Medium Term Revenue and Expenditure Framework, the 3-year rolling financial planning instrument under the MFMA.'
            }
          ]
        }
      }
    ]
  },
  {
    id: 'mod-zwl-muni-5',
    title: 'Module 5: Sequencing Implementation & Sustaining Change',
    durationHours: 3.5,
    durationLabel: 'Half-day',
    phase: 'SUSTAIN',
    focus: 'Sequence a phased pilot with monitoring and feedback loops, and present a complete capstone municipal transformation plan',
    interactiveActivity: {
      tool: '4-Phase Implementation Roadmap Template (Toolkit Item 4)',
      task: 'Sequence your municipal transformation across Alignment, Training, Pilot, and Scale phases, establishing real-time feedback mechanisms from day one.',
      templateFileName: 'Toolkit_Item_4_4_Phase_Implementation_Roadmap.xlsx',
      templateFileSize: '440 KB Excel'
    },
    moduleAssessment: {
      deliverable: 'Capstone Municipal Transformation Plan & 4-Phase Implementation Roadmap',
      criteria: 'Assessed on: Comprehensive synthesis of Modules 1 through 5, risk mitigation strategies, and realistic sequencing across municipal wards.'
    },
    lessons: [
      {
        id: 'les-zwl-muni-5-guide',
        title: 'Module 5 Guide: Sequencing Implementation Across the 4 Phases',
        durationMinutes: 45,
        type: 'reading',
        summaryText: 'Phase 1: Stakeholder Alignment; Phase 2: Training & Preparation; Phase 3: Bounded Pilot; Phase 4: Full Municipal Scale. Building agile feedback loops.',
        keyTakeaways: [
          'The Strict Sequencing Rule: No phase begins until the predecessor gate has been formally verified and tested.',
          'The Bounded Pilot: Testing changes in 1 or 2 selected wards with high reclaimer density to iron out friction before citywide rollout.',
          'The Capstone Plan: Integrating risk diagnosis, stakeholder policy, operational SOPs, and IDP budget into a single unassailable roadmap.'
        ],
        readingContent: {
          overview: 'Finalizing the capstone municipal blueprint for transition to Zero Waste To Landfill. Preparing leadership presentations for Mayoral Committees.',
          readTimeMinutes: 15,
          coreSections: [
            {
              heading: '1. Why Municipal Sequencing Matters',
              body: 'Most municipal project failures are failures of sequencing. Rolling out high-tech waste collection trucks without trained drivers or calibrated depot scales causes immediate fleet bottlenecks. The 4-Phase Roadmap ensures that policy and stakeholder agreements are signed before procurement, and that training precedes pilot testing.'
            },
            {
              heading: '2. The Capstone Transformation Plan',
              body: 'The culmination of the ZWL Municipal Practitioner Programme is the Capstone Plan. This document compiles your Module 1 risk analysis, Module 2 stakeholder charter, Module 3 operating SOPs, and Module 4 budget model into an executive master plan ready for Mayoral Committee and Council tabling.'
            }
          ]
        }
      },
      {
        id: 'les-zwl-muni-5-tool',
        title: 'Interactive Activity: 4-Phase Implementation Roadmap Template (Toolkit Item 4)',
        durationMinutes: 30,
        type: 'exercise',
        summaryText: 'Build a Gantt and milestone sequencing matrix for phased municipal waste transformation over 12-24 months.',
        exerciseContent: {
          objective: 'Complete the 4-Phase sequencing matrix, establishing gateway criteria that must be satisfied before moving from Pilot to Scale.',
          instructions: 'Assign departmental leads and milestone dates to each phase. Detail the day-one operational feedback loops.',
          deliverablePrompt: 'Submit your Capstone Municipal Transformation Plan and 4-Phase Roadmap.',
          templateFileName: 'Toolkit_Item_4_4_Phase_Implementation_Roadmap.xlsx',
          templateFileSize: '440 KB Excel'
        }
      },
      {
        id: 'les-zwl-muni-5-quiz',
        title: 'Quiz 5: Capstone Implementation & Certification Exam',
        durationMinutes: 20,
        type: 'quiz',
        quiz: {
          id: 'quiz-muni-5',
          title: 'Module 5 Knowledge Check: Sequencing & Sustaining Municipal Transformation',
          description: 'Final certification knowledge check for the Practitioner Tier ZWL Municipal Programme.',
          passingScore: 80,
          questions: [
            {
              id: 'qm5-1',
              type: 'multiple-choice',
              prompt: 'In the 4-Phase Implementation Roadmap, why must Phase 3 (Pilot) be kept bounded before Phase 4 (Scale)?',
              options: [
                'To delay spending the budget until the next financial year.',
                'To test real-world friction and calibrate SOPs with live feedback loops before committing citywide resources.',
                'Because local residents dislike seeing new trucks.',
                'Because the law forbids piloting in more than one street.'
              ],
              correctAnswerIndex: 1,
              explanation: 'A bounded pilot allows municipal managers to catch mismatches between plan and reality early, before scaling across the entire municipality.'
            },
            {
              id: 'qm5-2',
              type: 'multiple-choice',
              prompt: 'What credential is awarded upon successful completion of the ZWL for Municipalities course and capstone submission?',
              options: [
                'ZWL Practitioner Tier Certification in Municipal Waste Transformation',
                'Standard Commercial Driver Certificate',
                'General High School Diploma',
                'Attendance Note Only'
              ],
              correctAnswerIndex: 0,
              explanation: 'The course awards the official ZWL Practitioner Tier Certification awarded by Binpack.'
            }
          ]
        }
      }
    ]
  }
];

export const ZWL_PRIVATE_SECTOR_MODULES: Module[] = [
  {
    id: 'mod-zwl-corp-1',
    title: 'Module 1: Diagnosing Transformation Risk',
    description: 'Identify where an initiative is at risk across People, Process and Technology before you commit budget.',
    durationHours: 3.5,
    durationLabel: 'Half-day',
    phase: 'UNDERSTAND',
    focus: 'Identify where an initiative is at risk across People, Process and Technology before you commit budget',
    interactiveActivity: {
      tool: 'Corporate & EPR Readiness Diagnostic',
      task: 'Evaluate your corporate waste, recycling, or EPR initiative across People, Process, and Technology (scores 1-5) before committing capital or vendor budget.',
      templateFileName: 'Toolkit_Item_2_Personal_Readiness_Diagnostic.xlsx',
      templateFileSize: '380 KB Excel'
    },
    moduleAssessment: {
      deliverable: 'Corporate Transformation Risk Scorecard & Value-Chain Gap Summary',
      criteria: 'Assessed on: identification of People, Process, and Technology risks across corporate operations, suppliers, and EPR partners.'
    },
    lessons: [
      {
        id: 'les-zwl-corp-1-guide',
        title: 'Module 1 Guide: Diagnosing Corporate Transformation Risk',
        durationMinutes: 45,
        type: 'reading',
        summaryText: 'Why corporate recycling, supplier, and EPR initiatives stall when businesses buy equipment or reporting software without preparing the people and processes around them.',
        keyTakeaways: [
          'The Core Equation: People + Process + Technology = Zero Waste To Landfill.',
          'South Africa Context: 90% of South Africa’s waste still goes to landfill (DSI/CSIR Waste RDI Roadmap).',
          'Real Performance vs Reporting: Turning EPR and ESG compliance into operational waste diversion rather than paper exercises.',
          'Early Risk Diagnosis: Spotting operational friction across staff, contractors, suppliers, and recyclers before committing budget.'
        ],
        readingContent: {
          overview: 'Facilitated by Duduzile Ntuli, Lead Developer of the ZWL Equation at Binpack. Built for sustainability and ESG managers, operations and facilities managers, and procurement and CSI teams.',
          readTimeMinutes: 15,
          coreSections: [
            {
              heading: '1. Why Business Waste Initiatives Stall',
              body: 'Grounded in the ZWL Equation — People + Process + Technology = Zero Waste To Landfill — this module addresses a pattern seen repeatedly in corporate environments: colour-coded bin rollouts, supplier recycling programmes, and waste tracking software stalling because the employees, cleaning contractors, and procurement processes around them were never aligned first.'
            },
            {
              heading: '2. South Africa Evidence & EPR Obligations',
              body: 'With 90% of South Africa’s waste still going to landfill (Source: DSI/CSIR) and Extended Producer Responsibility (EPR) obligations tightening across packaging, paper, e-waste, and lighting sectors, compliance reporting alone is no longer enough. Technical partners deliver hardware and collection; the ZWL Equation equips your internal team to make the human and operational layer work on the first attempt.'
            }
          ]
        }
      },
      {
        id: 'les-zwl-corp-1-tool',
        title: 'Interactive Activity: Corporate Readiness & EPR Risk Diagnostic',
        durationMinutes: 30,
        type: 'exercise',
        summaryText: 'Score your organisation’s waste or EPR initiative across People, Process, and Technology to flag failure risks before budget sign-off.',
        exerciseContent: {
          objective: 'Identify where your corporate waste, recycling, or EPR initiative is exposed to contamination, contractor bypass, or reporting gaps.',
          instructions: 'Score each statement 1 to 5. Carry every item scoring 2 or below into Module 2 stakeholder mapping.',
          deliverablePrompt: 'Submit completed corporate risk scorecard with flagged priority interventions.',
          templateFileName: 'Toolkit_Item_2_Personal_Readiness_Diagnostic.xlsx',
          templateFileSize: '380 KB Excel'
        }
      },
      {
        id: 'les-zwl-corp-1-quiz',
        title: 'Quiz 1: Corporate Transformation Risk Knowledge Check',
        durationMinutes: 15,
        type: 'quiz',
        quiz: {
          id: 'quiz-corp-1',
          title: 'Module 1 Knowledge Check: Diagnosing Transformation Risk',
          description: 'Assess your grasp of corporate waste transformation risks and the ZWL Equation sequencing rule.',
          passingScore: 75,
          questions: [
            {
              id: 'qc1-1',
              type: 'multiple-choice',
              prompt: 'Why do corporate recycling systems and supplier waste programmes commonly stall after rollout?',
              options: [
                'Because technology and bins are deployed before preparing the people and processes around them.',
                'Because Extended Producer Responsibility (EPR) regulations prohibit workplace recycling.',
                'Because employees prefer generating contaminated general waste.',
                'Because CSIR benchmarks only apply to residential suburbs.'
              ],
              correctAnswerIndex: 0,
              explanation: 'Under the ZWL Equation, People + Process must be aligned before Technology is deployed, or initiatives stall on unprepared operational ground.'
            },
            {
              id: 'qc1-2',
              type: 'multiple-choice',
              prompt: 'According to DSI/CSIR, what share of South Africa’s waste still goes to landfill?',
              options: ['35%', '55%', '90%', '15%'],
              correctAnswerIndex: 2,
              explanation: '90% of South Africa’s waste still goes directly to landfill (Source: DSI/CSIR).'
            }
          ]
        }
      }
    ]
  },
  {
    id: 'mod-zwl-corp-2',
    title: 'Module 2: People — Stakeholder & Empathy Mapping',
    description: 'Understand the people affected across your operations and value chain before designing solutions.',
    durationHours: 3.5,
    durationLabel: 'Half-day',
    phase: 'EMPATHISE',
    focus: 'Understand the people affected across your operations and value chain before designing solutions',
    interactiveActivity: {
      tool: 'Corporate Value-Chain Stakeholder & Empathy Map',
      task: 'Map employees, cleaning and waste contractors, suppliers, recyclers, and community partners around your operations.',
      templateFileName: 'Toolkit_Item_3_Stakeholder_Empathy_Mapping_Template.xlsx',
      templateFileSize: '420 KB Excel'
    },
    moduleAssessment: {
      deliverable: 'Corporate Value-Chain Empathy Map & Core Friction Insight',
      criteria: 'Assessed on: depth of insight across internal staff, contractors, suppliers, recyclers, and community partners.'
    },
    lessons: [
      {
        id: 'les-zwl-corp-2-guide',
        title: 'Module 2 Guide: Mapping Employees, Contractors, Suppliers & Recyclers',
        durationMinutes: 45,
        type: 'reading',
        summaryText: 'Using design thinking to understand how a waste or EPR initiative impacts daily workflows across your operations and external partners.',
        keyTakeaways: [
          'Five Core Corporate Value-Chain Groups: Employees, contractors, suppliers, recyclers, and host communities.',
          'Frontline Reality Check: Why cleaning teams and warehouse loaders remix separated bins when shift timing or dock space is ignored.',
          'Contractor & Recycler Alignment: Designing collection workflows that work cleanly for off-takers and local community partners.'
        ],
        readingContent: {
          overview: 'Learn how to map operational stakeholders across factories, offices, retail sites, and logistics hubs before signing vendor SLAs.',
          readTimeMinutes: 15,
          coreSections: [
            {
              heading: '1. Putting People at the Centre of Corporate Waste',
              body: 'A corporate circular economy strategy can look impeccable in an ESG report while failing on the loading bay floor. If warehouse teams have nowhere to store baled cardboard without blocking forklifts, or if contracted cleaners are penalised for taking extra minutes to separate streams, sorted waste ends up right back in the compactor skip.'
            },
            {
              heading: '2. Mapping Across the Full Value Chain',
              body: 'Participants map what employees, outsourced facilities contractors, packaging suppliers, downstream recyclers, and neighbouring communities Say, Do, Think, and Feel so every friction point is surfaced before procedures are written.'
            }
          ]
        }
      },
      {
        id: 'les-zwl-corp-2-tool',
        title: 'Interactive Activity: Value-Chain Stakeholder & Empathy Map',
        durationMinutes: 30,
        type: 'exercise',
        summaryText: 'Map employees, contractors, suppliers, recyclers, and community partners using the 4 empathy quadrants.',
        exerciseContent: {
          objective: 'Surface real workflow barriers across your facility and value chain before designing SOPs.',
          instructions: 'Select your priority site or value stream and map at least three stakeholder groups across Say, Do, Think, and Feel.',
          deliverablePrompt: 'Submit your Value-Chain Empathy Map with one actionable operational insight.',
          templateFileName: 'Toolkit_Item_3_Stakeholder_Empathy_Mapping_Template.xlsx',
          templateFileSize: '420 KB Excel'
        }
      },
      {
        id: 'les-zwl-corp-2-quiz',
        title: 'Quiz 2: Value-Chain Stakeholder Mapping Check',
        durationMinutes: 15,
        type: 'quiz',
        quiz: {
          id: 'quiz-corp-2',
          title: 'Module 2 Knowledge Check: People Across Operations & Value Chain',
          description: 'Evaluate ability to surface operational friction among staff, contractors, suppliers, and recyclers.',
          passingScore: 75,
          questions: [
            {
              id: 'qc2-1',
              type: 'multiple-choice',
              prompt: 'Which groups must be mapped when applying people-centred design to a corporate waste initiative?',
              options: [
                'Only the ESG reporting team and external auditors.',
                'Employees, contractors, suppliers, recyclers, and community partners around operations.',
                'Marketing agencies and social media managers only.',
                'Software developers only.'
              ],
              correctAnswerIndex: 1,
              explanation: 'Effective corporate circular initiatives require mapping everyone impacted across operations and the value chain: employees, contractors, suppliers, recyclers, and community partners.'
            }
          ]
        }
      }
    ]
  },
  {
    id: 'mod-zwl-corp-3',
    title: 'Module 3: Process — Policy & SOP Design',
    description: 'Translate insight into policies and SOPs with clear accountability for staff, contractors and suppliers.',
    durationHours: 3.5,
    durationLabel: 'Half-day',
    phase: 'DESIGN',
    focus: 'Translate insight into policies and SOPs with clear accountability for staff, contractors and suppliers',
    interactiveActivity: {
      tool: 'Corporate Policy, Contractor & Recycler Onboarding SOP Builder',
      task: 'Draft a site waste policy or SOP with explicit named accountability for internal staff, facilities contractors, and newly onboarded recyclers.',
      templateFileName: 'Module_3_Policy_SOP_Recommendation_Template.docx',
      templateFileSize: '210 KB Word'
    },
    moduleAssessment: {
      deliverable: 'Corporate SOP with Explicit Accountability & Recycler Onboarding Clause',
      criteria: 'Assessed on: named accountability across staff, contractors, and suppliers plus clear onboarding and contamination protocols.'
    },
    lessons: [
      {
        id: 'les-zwl-corp-3-guide',
        title: 'Module 3 Guide: Corporate Policies, Contractor SLAs & Recycler Onboarding SOPs',
        durationMinutes: 45,
        type: 'reading',
        summaryText: 'Drafting policies and standard operating procedures with named accountability for staff, contractors, suppliers, and new recycling partners.',
        keyTakeaways: [
          'Principle 1: Name accountability explicitly across employees, outsourced contractors, and suppliers.',
          'Onboarding New Recyclers & Service Providers: Turning vendor vetting, weighbridge receipts, and site safety inductions into clear SOP steps.',
          'Procurement & Supplier Clauses: Embedding source-separation and take-back obligations directly into supplier SLAs.'
        ],
        readingContent: {
          overview: 'Turn Module 2 empathy findings into crystal-clear SOPs that govern daily floor operations, contractor accountability, and recycler onboarding.',
          readTimeMinutes: 15,
          coreSections: [
            {
              heading: '1. Closing Accountability Gaps Across Contractors & Suppliers',
              body: 'In private sector facilities, waste handling is frequently split across internal staff, outsourced cleaning contractors, facilities management firms, and third-party recyclers. When SOPs use passive language, contamination gets blamed on "the other contractor". Explicit accountability names exact roles, inspection gates, and sign-off points.'
            },
            {
              heading: '2. Onboarding Recyclers and Service Providers Safely',
              body: 'Participants design onboarding procedures covering PPE and site SHEQ compliance, calibrated weighing verification, data handovers for EPR audits, and fair service terms for local recycling partners.'
            }
          ]
        }
      },
      {
        id: 'les-zwl-corp-3-tool',
        title: 'Interactive Activity: Corporate Policy & SOP Drafter',
        durationMinutes: 30,
        type: 'exercise',
        summaryText: 'Draft an enforceable corporate SOP with clear accountability for staff, contractors, and service providers.',
        exerciseContent: {
          objective: 'Write a practical SOP that governs sorting, contractor handovers, and onboarding of a recycling service provider.',
          instructions: 'Specify named roles, frontline steps, exception protocols for contaminated loads, and recycler verification steps.',
          deliverablePrompt: 'Submit drafted Corporate Policy / SOP Recommendation.',
          templateFileName: 'Module_3_Policy_SOP_Recommendation_Template.docx',
          templateFileSize: '210 KB Word'
        }
      },
      {
        id: 'les-zwl-corp-3-quiz',
        title: 'Quiz 3: Corporate Policy & SOP Design Check',
        durationMinutes: 15,
        type: 'quiz',
        quiz: {
          id: 'quiz-corp-3',
          title: 'Module 3 Knowledge Check: Explicit Accountability Across Operations',
          description: 'Check understanding of named accountability and recycler onboarding SOPs.',
          passingScore: 75,
          questions: [
            {
              id: 'qc3-1',
              type: 'multiple-choice',
              prompt: 'Why must corporate waste SOPs explicitly name accountability for outsourced contractors and newly onboarded recyclers?',
              options: [
                'Because multi-party handovers fail when responsibility is implied rather than assigned to specific roles and steps.',
                'Because contractors prefer having no defined handover procedures.',
                'Only to increase legal paperwork length.',
                'To prevent facilities managers from checking weighbridge slips.'
              ],
              correctAnswerIndex: 0,
              explanation: 'Explicitly naming accountability ensures internal teams, contractors, and recyclers know exactly who owns sorting, verification, and exception escalation.'
            }
          ]
        }
      }
    ]
  },
  {
    id: 'mod-zwl-corp-4',
    title: 'Module 4: Resourcing the Transformation',
    description: 'Build the business case that secures buy-in and resourcing, aligned to ESG and compliance goals.',
    durationHours: 3.5,
    durationLabel: 'Half-day',
    phase: 'MOBILISE',
    focus: 'Build the business case that secures buy-in and resourcing, aligned to ESG and compliance goals',
    interactiveActivity: {
      tool: 'Executive ESG & Compliance Business Case Builder',
      task: 'Develop an evidence-based one-page business case linking People + Process investment to landfill cost avoidance, EPR compliance, and ESG performance.',
      templateFileName: 'Module_4_One_Page_Motivation_Template.docx',
      templateFileSize: '240 KB Word'
    },
    moduleAssessment: {
      deliverable: 'Executive Business Case Aligned to ESG & EPR Compliance Goals',
      criteria: 'Assessed on: verifiable evidence base, commercial and compliance framing, and specificity of resource ask.'
    },
    lessons: [
      {
        id: 'les-zwl-corp-4-guide',
        title: 'Module 4 Guide: Securing Executive Buy-In & Resourcing for ESG Goals',
        durationMinutes: 45,
        type: 'reading',
        summaryText: 'Structuring an evidence-based business case that wins CFO, ExCo, and procurement sign-off by linking human groundwork to ESG and EPR performance.',
        keyTakeaways: [
          'Principle 2: Anchor every business case in verifiable data and regulatory obligations.',
          'From CSI Cost to Operational Performance: Linking landfill diversion to skip-haul savings, EPR rebates, and audit readiness.',
          'The 4-Part Business Case: Problem, Evidence, People-First Approach, and The Ask.'
        ],
        readingContent: {
          overview: 'Equip sustainability and operations leads to pitch transformation budgets with commercial rigour and verifiable South African compliance drivers.',
          readTimeMinutes: 15,
          coreSections: [
            {
              heading: '1. Turning EPR & ESG Obligations Into a Commercial Case',
              body: 'Executive committees rarely approve vague sustainability requests. They approve quantified risk mitigation, haulage cost reduction, and verifiable ESG performance. Anchor your motivation in baseline landfill tonnages, disposal fee trends, DSI/CSIR benchmarks, and statutory EPR reporting requirements.'
            },
            {
              heading: '2. Protecting Capital & Vendor Spend',
              body: 'Position change management, staff training, and supplier alignment as the operational safeguard that ensures waste equipment and recycling contracts actually deliver measurable diversion rates.'
            }
          ]
        }
      },
      {
        id: 'les-zwl-corp-4-tool',
        title: 'Interactive Activity: Executive Business Case Builder',
        durationMinutes: 30,
        type: 'exercise',
        summaryText: 'Draft a one-page business case linking your transformation plan to ESG metrics and compliance obligations.',
        exerciseContent: {
          objective: 'Build an executive motivation that secures resourcing for your corporate waste or EPR programme.',
          instructions: 'Complete Problem, Verifiable Evidence, People + Process Approach, and Exact Budget/Resource Ask.',
          deliverablePrompt: 'Submit your One-Page Executive Business Case.',
          templateFileName: 'Module_4_One_Page_Motivation_Template.docx',
          templateFileSize: '240 KB Word'
        }
      },
      {
        id: 'les-zwl-corp-4-quiz',
        title: 'Quiz 4: Corporate Business Case & ESG Alignment Check',
        durationMinutes: 15,
        type: 'quiz',
        quiz: {
          id: 'quiz-corp-4',
          title: 'Module 4 Knowledge Check: Securing Corporate Buy-In',
          description: 'Assess ability to frame waste transformation as measurable ESG and compliance performance.',
          passingScore: 75,
          questions: [
            {
              id: 'qc4-1',
              type: 'multiple-choice',
              prompt: 'How should people-and-process preparation be positioned in an executive business case?',
              options: [
                'As risk mitigation that protects capital spend and turns EPR/ESG obligations into measurable operational performance.',
                'As an optional social event unrelated to operations.',
                'Only after hardware contracts have stalled.',
                'Without referencing any verifiable metrics or baseline tonnages.'
              ],
              correctAnswerIndex: 0,
              explanation: 'Positioning human and process groundwork as risk mitigation aligned to ESG and EPR targets secures executive buy-in and protects operational spend.'
            }
          ]
        }
      }
    ]
  },
  {
    id: 'mod-zwl-corp-5',
    title: 'Module 5: Sequencing Implementation & Sustaining Change',
    description: 'Sequence a phased pilot with monitoring and feedback loops; capstone transformation plan.',
    durationHours: 3.5,
    durationLabel: 'Half-day',
    phase: 'IMPLEMENT',
    focus: 'Sequence a phased pilot with monitoring and feedback loops; capstone transformation plan',
    interactiveActivity: {
      tool: '4-Phase Corporate Transformation Roadmap & Capstone Plan',
      task: 'Sequence your initiative across Alignment, Training, Site Pilot, and Enterprise Scale with day-one monitoring and feedback loops.',
      templateFileName: 'Toolkit_Item_4_4_Phase_Project_Roadmap_Template.xlsx',
      templateFileSize: '480 KB Excel'
    },
    moduleAssessment: {
      deliverable: 'Complete Corporate Capstone Transformation Plan (Integrating Modules 1–4)',
      criteria: 'Assessed on: coherent integration of all five modules into a phased, verifiable organisational pilot and scale plan.'
    },
    lessons: [
      {
        id: 'les-zwl-corp-5-guide',
        title: 'Module 5 Guide: Phased Corporate Pilots, Feedback Loops & Capstone Plan',
        durationMinutes: 45,
        type: 'reading',
        summaryText: 'Designing a bounded facility or supply-chain pilot with real-time monitoring before multi-site rollout.',
        keyTakeaways: [
          'The Four Sequential Phases: Phase 1 Alignment → Phase 2 Training → Phase 3 Bounded Pilot → Phase 4 Multi-Site Scale.',
          'Day-One Feedback Loops: Daily shift checks, contamination spot-audits, and recycler rejection tracking.',
          'Practitioner Tier Capstone: Presenting an executable transformation blueprint for your own organisation.'
        ],
        readingContent: {
          overview: 'Bring together Modules 1–4 into a sequenced implementation plan tailored to your company’s sites, contractors, and EPR goals.',
          readTimeMinutes: 15,
          coreSections: [
            {
              heading: '1. Why Bounded Pilots Beat Big-Bang Rollouts',
              body: 'Rolling out a new separation programme across 20 branches overnight multiplies any unspotted SOP flaw by 20. Starting with one flagship facility or distribution centre lets you validate bin placement, contractor handovers, and recycler pickups with daily feedback loops before scaling across the group.'
            },
            {
              heading: '2. Your Practitioner Tier Capstone Plan',
              body: 'Integrate your Module 1 Risk Diagnostic, Module 2 Value-Chain Empathy Map, Module 3 Policy & SOP Design, and Module 4 Business Case into a complete, board-ready Capstone Transformation Plan.'
            }
          ]
        }
      },
      {
        id: 'les-zwl-corp-5-tool',
        title: 'Interactive Activity: 4-Phase Corporate Roadmap & Capstone Builder',
        durationMinutes: 30,
        type: 'exercise',
        summaryText: 'Sequence Phase 1 Alignment, Phase 2 Training, Phase 3 Pilot, and Phase 4 Enterprise Scale with monitoring KPIs.',
        exerciseContent: {
          objective: 'Design an executable 4-phase rollout plan for your organisation with clear gateway checks between phases.',
          instructions: 'Define accountable owners, training milestones, pilot feedback loops, and scale criteria for your corporate initiative.',
          deliverablePrompt: 'Submit your Corporate Capstone Transformation Plan and 4-Phase Roadmap.',
          templateFileName: 'Toolkit_Item_4_4_Phase_Project_Roadmap_Template.xlsx',
          templateFileSize: '480 KB Excel'
        }
      },
      {
        id: 'les-zwl-corp-5-quiz',
        title: 'Quiz 5: Corporate Capstone Certification Check',
        durationMinutes: 20,
        type: 'quiz',
        quiz: {
          id: 'quiz-corp-5',
          title: 'Module 5 Knowledge Check: Sequencing & Sustaining Corporate Change',
          description: 'Final certification knowledge check for the ZWL for Private Sector Practitioner Tier course.',
          passingScore: 80,
          questions: [
            {
              id: 'qc5-1',
              type: 'multiple-choice',
              prompt: 'Before scaling a waste or recycling programme across multiple corporate sites, what must Phase 3 (Pilot) prove?',
              options: [
                'That daily workflows, contractor SOPs, and feedback loops hold up in practice at a single bounded site.',
                'Only that a marketing press release was published.',
                'That no training was needed for cleaning or warehouse contractors.',
                'That landfill disposal fees fell to zero on day one.'
              ],
              correctAnswerIndex: 0,
              explanation: 'Scale should only begin once a bounded pilot’s monitoring and feedback loops prove the process works reliably in practice.'
            }
          ]
        }
      }
    ]
  }
];


