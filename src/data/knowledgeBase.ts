import {
  AcademicStage,
  ApplicationEntry,
  CriterionKey,
  OpportunityItem,
  PathwayOption,
  PriorityKey,
} from '../types/decision';

export const STAGE_META: Record<
  AcademicStage,
  {
    label: string;
    shortLabel: string;
    primaryQuestion: string;
    decisionScope: 'stream' | 'career_track';
    summary: string;
  }
> = {
  post_10: {
    label: 'After Class 10 (Stream Selection)',
    shortLabel: 'After Class 10',
    primaryQuestion: 'Which stream and subject combination keeps the right doors open without burnout?',
    decisionScope: 'stream',
    summary:
      'Focuses on Class 11–12 stream choice, mathematics retention, entrance readiness, and low-risk skill exploration.',
  },
  class_11_12: {
    label: 'Class 11–12 (Degree & Entrance Planning)',
    shortLabel: 'Class 11–12',
    primaryQuestion: 'Which undergraduate degree cluster and early skills match your realistic timeline?',
    decisionScope: 'stream',
    summary:
      'Balances board and entrance exam preparation with portfolio or foundational skill readiness before college begins.',
  },
  college_early: {
    label: 'College Year 1–2 (Skills, Projects & Hackathons)',
    shortLabel: 'College Yr 1–2',
    primaryQuestion: 'Which career track should you commit to for the next 12 months of skill building?',
    decisionScope: 'career_track',
    summary:
      'Moves you out of random tutorials into an ordered skill tree, 3 proof-of-work projects, and first hackathons.',
  },
  college_late: {
    label: 'College Year 3–4 & Fresh Grad (Internships & First Job)',
    shortLabel: 'Yr 3–4 / Grad',
    primaryQuestion: 'How do you convert skills and projects into paid internships and your first full-time offer?',
    decisionScope: 'career_track',
    summary:
      'Prioritizes production capstones, targeted outreach, interview execution, and measurable application velocity.',
  },
};

export const CRITERION_LABELS: Record<
  CriterionKey,
  { label: string; description: string }
> = {
  analyticalAffinity: {
    label: 'Analytical & Problem-Solving',
    description: 'Enjoying structured logic, breaking down complex systems, and finding root causes.',
  },
  visualProductThinking: {
    label: 'Visual, Design & User Empathy',
    description: 'Caring about how interfaces, products, or human experiences look, feel, and communicate.',
  },
  buildingPersistence: {
    label: 'Building & Debugging Patience',
    description: 'Tolerance for trial-and-error, fixing broken code or hardware, and iterating on drafts.',
  },
  researchWritingDepth: {
    label: 'Research, Reading & Communication',
    description: 'Comfort reading dense material, synthesizing evidence, writing clearly, and presenting ideas.',
  },
  mathReadiness: {
    label: 'Quantitative & Math Comfort',
    description: 'Willingness to work with algebra, calculus, probability, statistics, or financial modeling.',
  },
};

export const PRIORITY_LABELS: Record<
  PriorityKey,
  { label: string; description: string }
> = {
  incomeSpeed: {
    label: 'Faster Time to First Income',
    description: 'Prefer tracks that reach paid internships or entry jobs in fewer years.',
  },
  optionFlexibility: {
    label: 'Maximum Future Flexibility',
    description: 'Keep multiple degree and career doors open instead of locking in too early.',
  },
  academicRigorTolerance: {
    label: 'Willingness for Heavy Exam / Theory Load',
    description: 'Readiness for intense competitive exams, long study hours, and deep theory.',
  },
  marketDemand: {
    label: 'Hiring Volume & Market Demand',
    description: 'Prioritize fields with large, consistent entry-level internship and job pipelines.',
  },
};

export const PATHWAYS: PathwayOption[] = [
  // ================= STREAM OPTIONS (POST-10 & CLASS 11-12) =================
  {
    id: 'stream-pcm',
    category: 'stream',
    name: 'Science — Physics, Chemistry & Mathematics (PCM)',
    shortName: 'Science (PCM)',
    tagline: 'Maximum STEM and analytical optionality; highest math and exam rigor.',
    overview:
      'PCM keeps almost every technical, quantitative, design, economics, and management undergraduate path open. However, it carries heavy conceptual volume in Physics and Calculus, requiring steady weekly problem-solving rather than last-minute memorization.',
    requiresMathematics: true,
    idealAffinities: {
      analyticalAffinity: 5,
      visualProductThinking: 3,
      buildingPersistence: 4,
      researchWritingDepth: 3,
      mathReadiness: 5,
    },
    structuralScores: {
      incomeSpeed: 3,
      optionFlexibility: 5,
      academicRigorTolerance: 5,
      marketDemand: 5,
    },
    studyFocus: [
      'NCERT Physics, Chemistry & Mathematics conceptual mastery',
      'Calculus, Vectors, Probability & Coordinate Geometry fluency',
      'Optional CS/IP (Python + SQL) or Engineering Graphics',
    ],
    coreExamsOrCredentials: [
      'Class 12 Boards (Target 85%+ for broad eligibility)',
      'JEE Main / State CET / BITSAT (Engineering & Tech)',
      'UCEED / NID (Product Design), IPMAT / CUET (Management & Econ)',
    ],
    doorsOpened: [
      'Computer Science, AI/ML & Software Engineering',
      'Core Engineering (ECE, Mechanical, Aerospace, Robotics)',
      'Architecture, Industrial Design (UCEED), Quantitative Economics & FinTech',
    ],
    doorsClosedOrTradeoff:
      'Closes MBBS/clinical medical degrees (unless Bio is taken as 5th/6th subject). Demands 18–25 hrs/week of disciplined practice; poor fit if you strongly dislike algebra and physics derivations.',
    timeToFirstInternshipMonths: 30,
    entryRoles: [
      'B.Tech / B.E. -> Software, Data, Electronics or Product roles',
      'B.Des / B.Sc Data Science / B.A. Economics (Hons)',
    ],
    compensationBand: 'Broadest tech & quantitative ceiling post-graduation',
    switchingFlexibility: 'High',
    riskFactor:
      'Joining aggressive coaching without building independent problem-solving habits often leads to burnout in Class 11.',
    mitigationPlan:
      'Master NCERT fundamentals before advanced problem sets; reserve 3 hrs/week for practical Python or electronics tinkering so learning stays tangible.',
    roadmapSteps: [
      {
        id: 'pcm-1',
        phase: 1,
        phaseLabel: 'Study & Foundations',
        title: 'Lock Class 11 Math & Mechanics Core',
        actionSummary:
          'Complete Basic Math for Physics (Vectors, Differentiation, Trigonometry) in the first 6 weeks before touching Kinematics or Electrostatics.',
        estimatedHours: 60,
        masteryCriterion:
          'Done when you can solve 80% of NCERT Exemplar problems in Trigonometry and Laws of Motion without peeking at solutions.',
        recommendedResources: ['NCERT Class 11 Textbooks', 'Khan Academy AP Calculus / Physics', 'HC Verma Vol 1'],
      },
      {
        id: 'pcm-2',
        phase: 2,
        phaseLabel: 'Core Skills',
        title: 'Build Computational Thinking with Python & Git',
        actionSummary:
          'Learn Python basics, loops, functions, file handling, and basic Git version control alongside schoolwork (3 hrs/week on weekends).',
        estimatedHours: 35,
        masteryCriterion:
          'Done when you can write a command-line script that parses a CSV of your own mock test scores and plots topic accuracy.',
        recommendedResources: ['CS50P (Harvard Python)', 'Official Python Tutorial', 'GitHub Student Pack'],
      },
      {
        id: 'pcm-3',
        phase: 3,
        phaseLabel: 'Proof-of-Work Projects',
        title: 'Create a Physics / Math Interactive Simulation',
        actionSummary:
          'Build a simple visual projectile-motion or compound-interest visualizer in Python or HTML/JS to connect theory to real software.',
        estimatedHours: 24,
        masteryCriterion:
          'Done when the project runs cleanly, takes user inputs, and is documented in a public GitHub repository with screenshots.',
        recommendedResources: ['Desmos Graphing Calculator', 'Replit / VS Code', 'Matplotlib or p5.js'],
      },
      {
        id: 'pcm-4',
        phase: 4,
        phaseLabel: 'Hackathons & Competitions',
        title: 'Enter Junior Olympiads or High-School Hackathons',
        actionSummary:
          'Participate in IOQM/NSEP for analytical depth or beginner-friendly school hackathons (ATL Marathon, CBSE Science Exhibition, Hack Club).',
        estimatedHours: 20,
        masteryCriterion:
          'Done when you submit one functional team prototype or complete a full national-level qualifying paper.',
        recommendedResources: ['Atal Tinkering Lab Marathon', 'Hack Club', 'IAPT Olympiads Portal'],
      },
      {
        id: 'pcm-5',
        phase: 5,
        phaseLabel: 'Internships & Next Step',
        title: 'Shortlist 6 Target Degrees & Prepare Entrance Timeline',
        actionSummary:
          'Create a balanced college target list (2 reach, 2 match, 2 safe) spanning JEE, BITSAT, CUET, and state/private engineering or design exams.',
        estimatedHours: 12,
        masteryCriterion:
          'Done when every exam registration window, syllabus overlap, and backup degree option is logged in your calendar.',
        recommendedResources: ['NTA Exam Calendar', 'JoSAA / CSAB Cutoff Archives', 'NPTEL Career Guides'],
      },
    ],
    projects: [
      {
        id: 'pcm-p1',
        tier: 'Starter',
        title: 'Exam Error & Accuracy Tracker CLI / Sheet',
        problemStatement: 'Students repeat the same conceptual mistakes across mock tests without tracking error categories.',
        stackOrTools: ['Python', 'CSV / Google Sheets', 'Matplotlib'],
        deliverableProof: 'Working script + chart separating silly errors vs conceptual gaps.',
        estimatedWeeks: 2,
      },
      {
        id: 'pcm-p2',
        tier: 'Intermediate',
        title: 'Interactive Kinematics & Optics Simulator',
        problemStatement: 'Static textbook diagrams make angle, velocity, and focal-length intuition hard to visualize.',
        stackOrTools: ['HTML/JS Canvas or Python Tkinter', 'Trigonometry'],
        deliverableProof: 'Live hosted page or video demo with adjustable sliders.',
        estimatedWeeks: 4,
      },
      {
        id: 'pcm-p3',
        tier: 'Capstone',
        title: 'Community Utility Micro-App for School Peers',
        problemStatement: 'Lab scheduling, peer doubt sharing, or attendance tracking is fragmented.',
        stackOrTools: ['React or Flask', 'LocalStorage / SQLite', 'GitHub'],
        deliverableProof: 'Deployed web prototype tested by 10+ classmates.',
        estimatedWeeks: 6,
      },
    ],
    recommendedHackathons: [
      'ATL Innovation Marathon (School Level)',
      'Hack Club High-School Ship Events',
      'CBSE National Science Exhibition',
      'IRIS National Fair / Youth Ideathon',
    ],
    internshipChannels: [
      'IIT/IISER Summer Outreach & Science Camps',
      'Open-Source Junior Contributor Programs (Hacktoberfest)',
      'Local University Lab Shadowing (Post-Class 12 Summer)',
    ],
  },
  {
    id: 'stream-pcb',
    category: 'stream',
    name: 'Science — Physics, Chemistry & Biology (PCB)',
    shortName: 'Science (PCB)',
    tagline: 'Gateway to medicine, biotech, neuroscience, and life sciences; requires long study horizon.',
    overview:
      'PCB is essential for clinical medicine (MBBS/BDS/AYUSH), pharmacy, veterinary science, and pure life sciences. Without Mathematics as a 5th subject, however, quantitative engineering and pure CS degrees close—so adding Applied/Core Math or Bio-computation awareness is a strategic safeguard.',
    requiresMathematics: false,
    idealAffinities: {
      analyticalAffinity: 4,
      visualProductThinking: 3,
      buildingPersistence: 4,
      researchWritingDepth: 5,
      mathReadiness: 3,
    },
    structuralScores: {
      incomeSpeed: 2,
      optionFlexibility: 3,
      academicRigorTolerance: 5,
      marketDemand: 4,
    },
    studyFocus: [
      'NCERT Biology line-by-line conceptual & diagram mastery',
      'Organic Chemistry mechanisms and Physical Chemistry numericals',
      'Optional Mathematics or Psychology/Biotechnology as 5th subject',
    ],
    coreExamsOrCredentials: [
      'NEET-UG (Medicine, Dental, AYUSH)',
      'CUET-UG (B.Sc Biotech, Microbiology, Life Sciences, Psychology)',
      'IAT (IISER Aptitude Test) & NEST (Pure Science Research)',
    ],
    doorsOpened: [
      'Medicine (MBBS), Dentistry, Physiotherapy & Public Health',
      'Biotechnology, Genetics, Microbiology & Pharmacology',
      'Psychology, Nutrition Science, Forensic Science & Environmental Policy',
    ],
    doorsClosedOrTradeoff:
      'Without Class 12 Math, most B.Tech CS/ECE, Architecture, and top Economics Honours programs close. Clinical medical training also requires 5.5 to 8+ years before independent practice.',
    timeToFirstInternshipMonths: 36,
    entryRoles: [
      'Clinical Intern / Medical Trainee (post-degree)',
      'Biotech Lab Assistant, Clinical Research Coordinator, Bioinformatics Analyst',
    ],
    compensationBand: 'Long ramp in medicine; steady lab/pharma demand in biotech',
    switchingFlexibility: 'Moderate',
    riskFactor:
      'Focusing exclusively on a single-attempt NEET mindset with zero backup degrees creates high anxiety and multi-year drop traps.',
    mitigationPlan:
      'Consider keeping Mathematics or Biotechnology as an additional subject, and register for IAT (IISER) and CUET alongside NEET so multiple high-respect life-science paths remain active.',
    roadmapSteps: [
      {
        id: 'pcb-1',
        phase: 1,
        phaseLabel: 'Study & Foundations',
        title: 'Build Active-Recall Systems for NCERT Biology & Organic Chem',
        actionSummary:
          'Convert NCERT Biology chapters into spaced-repetition flashcards and diagram-labeling drills instead of passive re-reading.',
        estimatedHours: 55,
        masteryCriterion:
          'Done when you consistently score 85%+ on chapter-wise assertion-reason and NCERT-statement mock questions.',
        recommendedResources: ['NCERT Class 11-12 Biology', 'Anki Spaced Repetition', 'Khan Academy Biology'],
      },
      {
        id: 'pcb-2',
        phase: 2,
        phaseLabel: 'Core Skills',
        title: 'Learn Scientific Literature Reading & Basic Biostatistics',
        actionSummary:
          'Learn how to read a PubMed abstract, understand p-values/sample sizes, and plot lab data in spreadsheets or basic Python.',
        estimatedHours: 25,
        masteryCriterion:
          'Done when you can summarize 3 peer-reviewed abstracts accurately in plain language with sample limitations noted.',
        recommendedResources: ['PubMed Central', 'Coursera Bioethics / Intro Genetics', 'Google Sheets Statistics'],
      },
      {
        id: 'pcb-3',
        phase: 3,
        phaseLabel: 'Proof-of-Work Projects',
        title: 'Author an Evidence-Based Health or Ecology Case Study',
        actionSummary:
          'Investigate a real local issue (water quality, antibiotic awareness, circadian sleep patterns) using structured surveys or open datasets.',
        estimatedHours: 20,
        masteryCriterion:
          'Done when your report includes methodology, cited sources, clean charts, and a clear 1-page visual summary.',
        recommendedResources: ['WHO Open Data', 'NCBI Datasets', 'Canva / Figma for Scientific Posters'],
      },
      {
        id: 'pcb-4',
        phase: 4,
        phaseLabel: 'Hackathons & Competitions',
        title: 'Compete in Bio-Olympiads & Health Ideathons',
        actionSummary:
          'Target NSEB (Biology Olympiad), Brain Bee (Neuroscience), or Youth Ideathon healthcare tracks.',
        estimatedHours: 18,
        masteryCriterion:
          'Done when you complete one Olympiad mock cycle or present a health-tech/public-health solution brief.',
        recommendedResources: ['IAPT NSEB', 'Indian National Brain Bee', 'IRIS Science Fair'],
      },
      {
        id: 'pcb-5',
        phase: 5,
        phaseLabel: 'Internships & Next Step',
        title: 'Map Dual-Track Applications (Clinical + Research/Biotech)',
        actionSummary:
          'Map deadlines for NEET, IISER Aptitude Test (IAT), CUET Life Sciences, and top Pharmacy/Biotech universities.',
        estimatedHours: 10,
        masteryCriterion:
          'Done when you have 3+ non-NEET life-science backups locked with verified eligibility criteria.',
        recommendedResources: ['IISER Admissions Portal', 'NTA CUET Portal', 'NIPER / DBT Biotech Guides'],
      },
    ],
    projects: [
      {
        id: 'pcb-p1',
        tier: 'Starter',
        title: 'Visual Human Physiology Reference Deck',
        problemStatement: 'Cardiovascular, renal, and neural pathways are memorized as isolated facts rather than feedback loops.',
        stackOrTools: ['Anki', 'Vector Diagrams', 'NCERT'],
        deliverableProof: 'Shareable 150-card spaced-repetition deck with original flowcharts.',
        estimatedWeeks: 3,
      },
      {
        id: 'pcb-p2',
        tier: 'Intermediate',
        title: 'Open-Data Epidemiology Trend Brief',
        problemStatement: 'Public health metrics like dengue seasonality or anemia prevalence are buried in raw PDFs.',
        stackOrTools: ['WHO / NFHS Datasets', 'Sheets / Excel', 'Data Charts'],
        deliverableProof: '5-page analytical brief with 4 reproducible visualizations.',
        estimatedWeeks: 4,
      },
      {
        id: 'pcb-p3',
        tier: 'Capstone',
        title: 'Protein Sequence & Mutation Explorer Notebook',
        problemStatement: 'Modern biology runs on computation, yet school students rarely inspect real genetic databases.',
        stackOrTools: ['NCBI GenBank', 'BLAST Web Tool', 'Basic Python'],
        deliverableProof: 'Documented comparison of a conserved gene across 3 species.',
        estimatedWeeks: 5,
      },
    ],
    recommendedHackathons: [
      'Indian National Brain Bee',
      'NSEB (National Standard Examination in Biology)',
      'iGEM High School / Bio-Design Challenges',
      'ATL Healthcare Innovation Track',
    ],
    internshipChannels: [
      'Local Diagnostic / Hospital Observation Shadowing',
      'IISER / CSIR Summer Science Outreach Programs',
      'Public Health NGO Data & Awareness Volunteering',
    ],
  },
  {
    id: 'stream-commerce-math',
    category: 'stream',
    name: 'Commerce with Mathematics (Core / Applied)',
    shortName: 'Commerce + Math',
    tagline: 'Strongest route to finance, economics, data analytics, consulting, and business leadership.',
    overview:
      'Pairing Accountancy, Business Studies, and Economics with Mathematics transforms Commerce from a purely clerical track into a high-leverage quantitative business path—keeping top Economics (Hons), Finance, Actuarial Science, and Data Analytics degrees open.',
    requiresMathematics: true,
    idealAffinities: {
      analyticalAffinity: 4,
      visualProductThinking: 3,
      buildingPersistence: 3,
      researchWritingDepth: 4,
      mathReadiness: 4,
    },
    structuralScores: {
      incomeSpeed: 4,
      optionFlexibility: 4,
      academicRigorTolerance: 4,
      marketDemand: 5,
    },
    studyFocus: [
      'Microeconomics, Macroeconomics & Indian Economic Development',
      'Financial Accounting & Statement Analysis',
      'Applied/Core Mathematics (Calculus, Probability, Financial Math)',
    ],
    coreExamsOrCredentials: [
      'CUET-UG (SRCC, St. Stephen’s, B.Com Hons, B.A. Economics Hons)',
      'IPMAT (IIM Indore / Rohtak Integrated Management)',
      'CA Foundation / CFA Investment Foundations / Actuarial ACET',
    ],
    doorsOpened: [
      'Economics (Hons), Quantitative Finance, Investment Banking & FinTech',
      'Chartered Accountancy (CA), CFA, Actuarial Science & Risk Analytics',
      'BBA / BMS, Product Management, Management Consulting & Business Analytics',
    ],
    doorsClosedOrTradeoff:
      'Closes hardware/core engineering and clinical medicine. Retaining Mathematics requires consistent problem practice alongside Accounting balance sheets.',
    timeToFirstInternshipMonths: 20,
    entryRoles: [
      'Financial Analyst Intern, Business Analytics Intern, Growth & Strategy Intern',
      'Audit/Tax Trainee or Economics Research Assistant',
    ],
    compensationBand: 'Fast path to paid business/finance internships by College Year 2',
    switchingFlexibility: 'High',
    riskFactor:
      'Dropping Mathematics in Class 11 cuts eligibility for almost all premier B.A. Economics (Hons) and quantitative finance degrees.',
    mitigationPlan:
      'Keep Core or Applied Mathematics in Class 11–12 and complement Accountancy theory with real Excel/SQL financial modeling.',
    roadmapSteps: [
      {
        id: 'com-1',
        phase: 1,
        phaseLabel: 'Study & Foundations',
        title: 'Connect Accounting Principles to Real Annual Reports',
        actionSummary:
          'While studying Class 11–12 Accountancy and Economics, download real listed-company annual reports to see P&L, Balance Sheets, and Cash Flows in practice.',
        estimatedHours: 40,
        masteryCriterion:
          'Done when you can explain a real company’s revenue drivers, operating margin, and debt ratio in 5 minutes.',
        recommendedResources: ['NCERT Accountancy & Economics', 'Screener.in', 'Zerodha Varsity'],
      },
      {
        id: 'com-2',
        phase: 2,
        phaseLabel: 'Core Skills',
        title: 'Master Spreadsheet Modeling & Basic SQL',
        actionSummary:
          'Learn Excel/Google Sheets formulas (INDEX/MATCH, XLOOKUP, Pivot Tables, IRR/NPV) plus basic SQL SELECT/GROUP BY queries.',
        estimatedHours: 30,
        masteryCriterion:
          'Done when you build a dynamic 3-statement personal or mock-business budget model without hardcoding totals.',
        recommendedResources: ['ExcelIsFun / Corporate Finance Institute Free', 'SQLBolt', 'Khan Academy Finance'],
      },
      {
        id: 'com-3',
        phase: 3,
        phaseLabel: 'Proof-of-Work Projects',
        title: 'Write an Industry & Company Equity Tear-Down',
        actionSummary:
          'Pick one sector (EVs, Quick-Commerce, Renewable Energy) and produce a structured 6-slide or 4-page competitive and financial breakdown.',
        estimatedHours: 22,
        masteryCriterion:
          'Done when your report compares 3 competitors across unit economics, market share, and macro risks.',
        recommendedResources: ['NSE / BSE Filings', 'RBI Handbook of Statistics', 'Notion / Google Slides'],
      },
      {
        id: 'com-4',
        phase: 4,
        phaseLabel: 'Hackathons & Competitions',
        title: 'Enter Case Competitions & Economics Olympiads',
        actionSummary:
          'Participate in high-school case competitions (Wharton Global Youth, Young Economist, Unstop Junior Case Challenges).',
        estimatedHours: 16,
        masteryCriterion:
          'Done when you submit a full slide deck and executive summary for at least one national business/econ challenge.',
        recommendedResources: ['Unstop Case Competitions', 'Wharton Global Youth Program', 'International Economics Olympiad'],
      },
      {
        id: 'com-5',
        phase: 5,
        phaseLabel: 'Internships & Next Step',
        title: 'Target Premier UG Degrees & Early Finance Internships',
        actionSummary:
          'Prepare for CUET + IPMAT verbal/quant aptitude and line up a post-Class-12 operations or research internship at an early-stage startup.',
        estimatedHours: 15,
        masteryCriterion:
          'Done when you have a shortlist of 8 colleges across DU, IIM IPM, NMIMS, Christ, and Ashoka/Krea with exam dates mapped.',
        recommendedResources: ['CUET Commerce & Math Syllabus', 'IIM IPMAT Past Papers', 'Internshala / LinkedIn'],
      },
    ],
    projects: [
      {
        id: 'com-p1',
        tier: 'Starter',
        title: 'Interactive Personal & College Cost Simulator',
        problemStatement: 'Families compare degrees without modeling tuition, inflation, and payback periods.',
        stackOrTools: ['Google Sheets / Excel', 'NPV / IRR Formulas'],
        deliverableProof: 'Dynamic 5-year cashflow model with scenario toggles.',
        estimatedWeeks: 2,
      },
      {
        id: 'com-p2',
        tier: 'Intermediate',
        title: 'Unit Economics Breakdown of a Consumer Startup',
        problemStatement: 'Headline revenue hides contribution margin, customer acquisition cost, and burn.',
        stackOrTools: ['Excel', 'Public Filings', 'Slide Deck'],
        deliverableProof: '8-slide analytical memo with sensitivity table.',
        estimatedWeeks: 3,
      },
      {
        id: 'com-p3',
        tier: 'Capstone',
        title: 'Local Small-Business Inventory & Margin Audit',
        problemStatement: 'Local retail or family businesses track inventory mentally without SKU profitability data.',
        stackOrTools: ['Sheets Pivot Tables', 'Basic SQL', 'Dashboard'],
        deliverableProof: 'Working dashboard identifying top-margin vs slow-moving SKUs.',
        estimatedWeeks: 5,
      },
    ],
    recommendedHackathons: [
      'International Economics Olympiad (IEO)',
      'Wharton Global High School Investment Competition',
      'Unstop Junior Business Case Challenges',
      'Conrad Challenge (Business & Innovation)',
    ],
    internshipChannels: [
      'CA Firm Observational Accounting Stint',
      'Early-Stage Startup Operations / Growth Internships',
      'College Economics & Finance Cell Research Projects',
    ],
  },
  {
    id: 'stream-humanities-design',
    category: 'stream',
    name: 'Humanities, Social Sciences & Design Foundations',
    shortName: 'Humanities & Design',
    tagline: 'Builds depth in policy, law, psychology, UX design, media, and product strategy.',
    overview:
      'Far from a "last resort", Humanities paired with strong analytical writing, Economics/Psychology, and optional Math or Design builds high-agency thinkers for Law, Public Policy, Product Design (UX/UI), Journalism, and Civil Services.',
    requiresMathematics: false,
    idealAffinities: {
      analyticalAffinity: 3,
      visualProductThinking: 5,
      buildingPersistence: 3,
      researchWritingDepth: 5,
      mathReadiness: 2,
    },
    structuralScores: {
      incomeSpeed: 3,
      optionFlexibility: 3,
      academicRigorTolerance: 3,
      marketDemand: 4,
    },
    studyFocus: [
      'Political Science, Economics, Psychology, History or Sociology',
      'Structured argumentative writing, critical reasoning & legal aptitude',
      'Visual communication, sketching & human-centered design (if design-leaning)',
    ],
    coreExamsOrCredentials: [
      'CLAT / AILET (National Law Universities — 5-Year Integrated LLB)',
      'NID DAT / UCEED (Non-PCM options at select institutes) / NIFT (Design)',
      'CUET-UG (Top Liberal Arts, Psychology, Sociology, Political Science)',
    ],
    doorsOpened: [
      'Corporate & Constitutional Law, Public Policy & Think Tanks',
      'Product Design (UX/UI), Visual Communication & Brand Strategy',
      'Organizational Psychology, Journalism, UX Research & Management',
    ],
    doorsClosedOrTradeoff:
      'Closes traditional engineering, medicine, and math-mandatory Economics/CS degrees (unless Math is kept as an elective). Career clarity depends heavily on building tangible portfolios, writing samples, or internships early.',
    timeToFirstInternshipMonths: 22,
    entryRoles: [
      'UX/UI Design Intern, Legal Research Intern, Policy & Editorial Fellow',
      'UX Researcher, Brand Strategist, Content & Product Marketing Associate',
    ],
    compensationBand: 'High variance: top law/UX/policy roles scale strongly with portfolio & pedigree',
    switchingFlexibility: 'Moderate',
    riskFactor:
      'Treating Humanities casually without targeting a concrete skill track (Law, Design, Policy, or Research) makes post-college job search vague.',
    mitigationPlan:
      'Pair humanities subjects with a verifiable craft—either legal/policy brief writing, UX prototyping in Figma, or quantitative social research.',
    roadmapSteps: [
      {
        id: 'hum-1',
        phase: 1,
        phaseLabel: 'Study & Foundations',
        title: 'Train Structured Reasoning & Evidence-Backed Writing',
        actionSummary:
          'Practice reading long-form editorials and landmark policy/design analyses, summarizing arguments into claim-evidence-counterargument outlines.',
        estimatedHours: 40,
        masteryCriterion:
          'Done when you can write a crisp 800-word policy or product critique with zero filler and 4+ verified citations.',
        recommendedResources: ['The Hindu / Indian Express Editorial Analysis', 'Purdue OWL', 'CLAT Reading Passages'],
      },
      {
        id: 'hum-2',
        phase: 2,
        phaseLabel: 'Core Skills',
        title: 'Pick Your Applied Craft: Figma UX or Legal/Policy Research',
        actionSummary:
          'Learn wireframing, typography, and usability heuristics in Figma—or learn statutory reading, case briefing, and public dataset analysis.',
        estimatedHours: 35,
        masteryCriterion:
          'Done when you produce a clickable 6-screen app redesign or a 5-page legal/policy brief following standard citation format.',
        recommendedResources: ['Figma Learn', 'Laws of UX', 'PRS Legislative Research'],
      },
      {
        id: 'hum-3',
        phase: 3,
        phaseLabel: 'Proof-of-Work Projects',
        title: 'Conduct a Real User Research or Civic Field Audit',
        actionSummary:
          'Interview 8–10 real users about a painful everyday workflow (campus transit, hospital queues, exam portals) and propose an actionable redesign.',
        estimatedHours: 24,
        masteryCriterion:
          'Done when your case study documents interview synthesis, pain-point clusters, before/after prototypes, and test feedback.',
        recommendedResources: ['Notion Case Study Templates', 'Google Forms / Maze', 'Figma'],
      },
      {
        id: 'hum-4',
        phase: 4,
        phaseLabel: 'Hackathons & Competitions',
        title: 'Join Designathons, Moot Courts & Policy Challenges',
        actionSummary:
          'Enter beginner UX designathons, Model UN/Youth Parliament policy tracks, or essay competitions.',
        estimatedHours: 18,
        masteryCriterion:
          'Done when you ship one judged competition submission with external mentor critique.',
        recommendedResources: ['Figma Community Designathons', 'SCC Online Essay Contests', 'Unstop Design Challenges'],
      },
      {
        id: 'hum-5',
        phase: 5,
        phaseLabel: 'Internships & Next Step',
        title: 'Build a Portfolio / Writing Archive Before College Starts',
        actionSummary:
          'Publish your best 3 projects or essays on a clean personal site and prepare exam timelines for CLAT, NID, or CUET.',
        estimatedHours: 14,
        masteryCriterion:
          'Done when any mentor or recruiter can click one link and review 3 original pieces of your work.',
        recommendedResources: ['CLAT Consortium Portal', 'NID Admissions', 'Read.cv / Notion Site'],
      },
    ],
    projects: [
      {
        id: 'hum-p1',
        tier: 'Starter',
        title: 'Government / EdTech Portal Usability Audit',
        problemStatement: 'Students struggle with confusing scholarship and exam registration interfaces.',
        stackOrTools: ['Figma', 'Heuristic Evaluation', 'User Flows'],
        deliverableProof: 'Annotated teardown + cleaner 4-screen redesign.',
        estimatedWeeks: 3,
      },
      {
        id: 'hum-p2',
        tier: 'Intermediate',
        title: 'Civic Policy Brief on Local Youth Employment or Transit',
        problemStatement: 'Debates lack grounded local data and feasible implementation steps.',
        stackOrTools: ['Census / PLFS Data', 'Qualitative Interviews', 'Editorial Layout'],
        deliverableProof: '6-page policy memo with executive summary and cost trade-offs.',
        estimatedWeeks: 4,
      },
      {
        id: 'hum-p3',
        tier: 'Capstone',
        title: 'End-to-End Accessibility Redesign Case Study',
        problemStatement: 'Most student apps ignore contrast, keyboard navigation, and screen-reader hierarchy.',
        stackOrTools: ['Figma', 'WCAG AA Audit', 'Usability Testing'],
        deliverableProof: 'Published portfolio case study tested with 5 participants.',
        estimatedWeeks: 5,
      },
    ],
    recommendedHackathons: [
      'Adobe Creative Jam / Designathons',
      'National Youth Parliament / Policy Case Challenges',
      'Conrad Challenge (Social Innovation)',
      'Unstop UX & Brand Strategy Contests',
    ],
    internshipChannels: [
      'Think Tanks & Civic NGO Research Fellowships',
      'Early-Stage Design Studio Junior Internships',
      'Legal Aid Clinics & Editorial Publications',
    ],
  },

  // ================= COLLEGE & GRAD CAREER TRACKS =================
  {
    id: 'track-swe',
    category: 'career_track',
    name: 'Full-Stack & Systems Software Engineering',
    shortName: 'Software Engineering',
    tagline: 'Highest volume of internships and entry-level roles; rewards shipped code and algorithmic fluency.',
    overview:
      'Software Engineering remains the deepest entry-level hiring pipeline across product startups, SaaS companies, and global tech firms. Success requires escaping tutorial loops: pairing strong CS fundamentals (DSA, OS, DBMS, Networking) with 2–3 deployed, real-world software systems.',
    requiresMathematics: false,
    idealAffinities: {
      analyticalAffinity: 5,
      visualProductThinking: 3,
      buildingPersistence: 5,
      researchWritingDepth: 3,
      mathReadiness: 4,
    },
    structuralScores: {
      incomeSpeed: 5,
      optionFlexibility: 5,
      academicRigorTolerance: 3,
      marketDemand: 5,
    },
    studyFocus: [
      'Data Structures & Algorithms (Arrays, Trees, Graphs, DP)',
      'Databases (PostgreSQL, Indexing, Transactions) & REST/WebSockets',
      'Operating Systems, Git, Linux CLI, Docker & System Design Basics',
    ],
    coreExamsOrCredentials: [
      'No mandatory license—evaluated via GitHub proof-of-work + coding assessments',
      'Optional certifications: AWS Cloud Practitioner / Linux Foundation (secondary to projects)',
    ],
    doorsOpened: [
      'Backend, Frontend, Full-Stack & Platform Engineering',
      'Developer Tools, Cloud Infrastructure & Distributed Systems',
      'Technical Product Management or Founding Engineer paths',
    ],
    doorsClosedOrTradeoff:
      'Highly competitive at the entry level for generic "to-do app" clones. Requires consistent debugging resilience and 300–500 hrs of deliberate coding + DSA practice.',
    timeToFirstInternshipMonths: 6,
    entryRoles: [
      'Software Development Engineer Intern (SDE Intern)',
      'Junior Full-Stack / Backend Engineer',
      'Open-Source Fellow (GSoC / LFX)',
    ],
    compensationBand: 'Strongest early-career salary & remote/global flexibility',
    switchingFlexibility: 'High',
    riskFactor:
      'Spending 100% of time watching video courses or grinding only LeetCode without deploying real software—or vice versa, building UI with zero CS fundamentals.',
    mitigationPlan:
      'Follow the 50/50 split: build and deploy real backend+frontend projects while solving 2–3 structured DSA problems daily with timed review.',
    roadmapSteps: [
      {
        id: 'swe-1',
        phase: 1,
        phaseLabel: 'Study & Foundations',
        title: 'CS Fundamentals: One Language + Git + Memory & Complexity',
        actionSummary:
          'Commit to one primary language (TypeScript/JS, Python, Java, or C++), master Git branching/PRs, and understand Big-O time/space complexity.',
        estimatedHours: 45,
        masteryCriterion:
          'Done when you use Git from the terminal daily and can analyze the time/space complexity of recursive and iterative functions.',
        recommendedResources: ['CS50x', 'Missing Semester of Your CS Education (MIT)', 'Pro Git Book'],
      },
      {
        id: 'swe-2',
        phase: 2,
        phaseLabel: 'Core Skills',
        title: 'Full-Stack Web + Relational SQL + Structured DSA',
        actionSummary:
          'Build REST APIs with authentication and PostgreSQL schemas, pair with React/TypeScript UI, and complete core DSA patterns (two pointers, BFS/DFS, heaps, DP).',
        estimatedHours: 120,
        masteryCriterion:
          'Done when you can design a normalized 4-table SQL schema with auth AND solve medium array/tree/graph problems in under 35 minutes.',
        recommendedResources: ['Full Stack Open', 'NeetCode 150 Roadmap', 'PostgreSQL Tutorial'],
      },
      {
        id: 'swe-3',
        phase: 3,
        phaseLabel: 'Proof-of-Work Projects',
        title: 'Ship 3 Real Projects (No Generic Clones)',
        actionSummary:
          'Build a CLI/tool, an API-backed multi-user web app with tests, and a real-time or high-performance capstone deployed on a live URL.',
        estimatedHours: 110,
        masteryCriterion:
          'Done when all 3 projects have live demos, clean README architecture diagrams, error handling, and automated unit/API tests.',
        recommendedResources: ['Railway / Render / Fly.io', 'Vitest / Playwright', 'Excalidraw for Architecture Diagrams'],
      },
      {
        id: 'swe-4',
        phase: 4,
        phaseLabel: 'Hackathons & Competitions',
        title: 'Ship Under Time Pressure at Hackathons & Open Source',
        actionSummary:
          'Join 2–3 hackathons (Smart India Hackathon, MLH, Devfolio) taking ownership of backend APIs or deployment, plus merge 2 real open-source PRs.',
        estimatedHours: 48,
        masteryCriterion:
          'Done when you have 1 shipped hackathon submission with a 2-minute demo video and 2 merged PRs in external GitHub repos.',
        recommendedResources: ['Devfolio', 'Major League Hacking (MLH)', 'Good First Issues / GSoC Archive'],
      },
      {
        id: 'swe-5',
        phase: 5,
        phaseLabel: 'Internships & First Job',
        title: 'Execute Targeted Outreach, Referrals & Technical Interviews',
        actionSummary:
          'Combine job portals (Wellfound, Internshala, LinkedIn) with direct founder/engineering-manager emails linking directly to your live capstone.',
        estimatedHours: 40,
        masteryCriterion:
          'Done when you maintain 25+ tailored applications/month, conduct 6 mock interviews, and pass online coding + project deep-dive rounds.',
        recommendedResources: ['Wellfound (AngelList)', 'Pramp / Interviewing.io Guides', 'Tech Interview Handbook'],
      },
    ],
    projects: [
      {
        id: 'swe-p1',
        tier: 'Starter',
        title: 'Log Analyzer & Broken-Link Site Auditor CLI',
        problemStatement: 'Manual QA misses broken URLs and slow endpoints in static or student sites.',
        stackOrTools: ['Node.js or Python', 'Async HTTP', 'CLI Testing'],
        deliverableProof: 'Published npm/PyPI package or GitHub release generating JSON/CSV audit reports.',
        estimatedWeeks: 2,
      },
      {
        id: 'swe-p2',
        tier: 'Intermediate',
        title: 'Campus Study Group & Peer Resource Scheduler',
        problemStatement: 'College cohorts coordinate mock interviews and notes chaotically across chat threads.',
        stackOrTools: ['React', 'TypeScript', 'Express/FastAPI', 'PostgreSQL'],
        deliverableProof: 'Deployed multi-user app with JWT auth, role permissions, and integration tests.',
        estimatedWeeks: 4,
      },
      {
        id: 'swe-p3',
        tier: 'Capstone',
        title: 'Real-Time Collaborative Queue or Incident Monitor',
        problemStatement: 'Teams need low-latency live state sync, rate limiting, and audit logs.',
        stackOrTools: ['WebSockets', 'Redis / Postgres', 'Docker', 'CI/CD'],
        deliverableProof: 'Load-tested live system with architecture write-up and latency benchmarks.',
        estimatedWeeks: 6,
      },
    ],
    recommendedHackathons: [
      'Smart India Hackathon (SIH)',
      'Major League Hacking (MLH) Weekend Hackathons',
      'ETHIndia / Devfolio University Hackathons',
      'Google Summer of Code (GSoC) / Outreachy',
    ],
    internshipChannels: [
      'Wellfound (Seed & Series-A Engineering Teams)',
      'GitHub Externship / GSoC / LFX Mentorships',
      'Company Careers Pages (Atlassian, Razorpay, Postman, Microsoft Engage)',
      'Cold Email to Startup CTOs with 60-sec Loom Demo of Capstone',
    ],
  },
  {
    id: 'track-data-ai',
    category: 'career_track',
    name: 'Data Science, Analytics & Applied AI',
    shortName: 'Data & Applied AI',
    tagline: 'Turns messy real-world datasets and models into measurable business or product decisions.',
    overview:
      'Many students confuse Data Science with training toy models on clean Kaggle CSVs. Real hiring teams look for SQL fluency, experimental statistics (A/B testing), clean data pipelines, and the engineering ability to evaluate and deploy reliable ML/LLM workflows.',
    requiresMathematics: true,
    idealAffinities: {
      analyticalAffinity: 5,
      visualProductThinking: 2,
      buildingPersistence: 4,
      researchWritingDepth: 4,
      mathReadiness: 5,
    },
    structuralScores: {
      incomeSpeed: 4,
      optionFlexibility: 4,
      academicRigorTolerance: 4,
      marketDemand: 5,
    },
    studyFocus: [
      'Probability, Linear Algebra, Hypothesis Testing & A/B Experimentation',
      'Advanced SQL (Window Functions, CTEs) & Python (Pandas, Polars, Scikit-Learn)',
      'Applied ML Evaluation, Feature Engineering, Retrieval & MLOps Basics',
    ],
    coreExamsOrCredentials: [
      'Portfolio of end-to-end data analyses + deployed inference APIs',
      'Optional: DeepLearning.AI / Stanford CS229 lecture mastery',
    ],
    doorsOpened: [
      'Data Analyst, Business Intelligence & Product Analytics (fastest entry)',
      'Machine Learning Engineer & Applied AI Engineer',
      'Decision Scientist & Quantitative Marketing Analyst',
    ],
    doorsClosedOrTradeoff:
      'Pure ML Research roles often prefer Master’s/PhD credentials or published benchmarks; undergraduates break in fastest via Data Analytics -> Applied ML Engineering.',
    timeToFirstInternshipMonths: 6,
    entryRoles: [
      'Data Analyst Intern / Product Analyst Intern',
      'Junior ML Engineer / Applied AI Intern',
    ],
    compensationBand: 'High demand; Data Analyst offers fastest bridge to paid internships',
    switchingFlexibility: 'High',
    riskFactor:
      'Building dozens of Jupyter notebooks on Titanic/Iris datasets without SQL, statistical rigor, or deployment.',
    mitigationPlan:
      'Start every project with an ugly raw dataset or live API, write clean SQL/Python transforms, quantify business error metrics, and wrap the model in a working web endpoint.',
    roadmapSteps: [
      {
        id: 'ds-1',
        phase: 1,
        phaseLabel: 'Study & Foundations',
        title: 'Statistics, Probability & SQL Mastery Before Deep Learning',
        actionSummary:
          'Master Bayes theorem, distributions, confidence intervals, p-values, and intermediate SQL (JOINs, CTEs, Window functions).',
        estimatedHours: 50,
        masteryCriterion:
          'Done when you can design an A/B test sample size calculation and solve 30+ SQL analytical queries cleanly.',
        recommendedResources: ['StatQuest (Josh Starmer)', 'Mode SQL Tutorial', 'Khan Academy Statistics'],
      },
      {
        id: 'ds-2',
        phase: 2,
        phaseLabel: 'Core Skills',
        title: 'Python Data Stack + Classical ML + Evaluation Discipline',
        actionSummary:
          'Learn Pandas, data cleaning, scikit-learn pipelines, cross-validation, precision/recall trade-offs, and explainability (SHAP).',
        estimatedHours: 80,
        masteryCriterion:
          'Done when you prevent data leakage in pipelines and justify model choice against a simple heuristic baseline.',
        recommendedResources: ['Kaggle Learn', 'Hands-On Machine Learning (Geron)', 'Fast.ai'],
      },
      {
        id: 'ds-3',
        phase: 3,
        phaseLabel: 'Proof-of-Work Projects',
        title: 'Build 3 Decision-Grade Data & ML Applications',
        actionSummary:
          'Create a SQL+BI analytical case study, a predictive ML service exposed via FastAPI, and an evaluated domain-specific retrieval/NLP tool.',
        estimatedHours: 100,
        masteryCriterion:
          'Done when each project answers a real decision question, states error bars, and runs interactively outside a notebook.',
        recommendedResources: ['FastAPI + Streamlit/React', 'DuckDB', 'Weights & Biases / MLflow'],
      },
      {
        id: 'ds-4',
        phase: 4,
        phaseLabel: 'Hackathons & Competitions',
        title: 'Compete on Real-World Tabular & Applied AI Challenges',
        actionSummary:
          'Enter Kaggle Getting Started / Playground competitions for disciplined validation, plus AI/Data hackathons (Kaggle, Analytics Vidhya, SIH).',
        estimatedHours: 36,
        masteryCriterion:
          'Done when you publish 2 well-documented notebooks or team hackathon submissions ranked in top 25% of participants.',
        recommendedResources: ['Kaggle Competitions', 'DataHack (Analytics Vidhya)', 'Hugging Face Spaces'],
      },
      {
        id: 'ds-5',
        phase: 5,
        phaseLabel: 'Internships & First Job',
        title: 'Target Data Analyst & Applied ML Internships',
        actionSummary:
          'Apply to product analytics, fintech risk, and applied AI startups; prepare SQL live-coding, case-study metric debugging, and ML fundamentals.',
        estimatedHours: 35,
        masteryCriterion:
          'Done when your resume highlights quantified project outcomes (e.g. RMSE/F1 lift over baseline) and you complete 5+ mock case rounds.',
        recommendedResources: ['StrataScratch (SQL/Data)', 'Wellfound', 'LinkedIn & Company Analytics Teams'],
      },
    ],
    projects: [
      {
        id: 'ds-p1',
        tier: 'Starter',
        title: 'Public Transit / E-Commerce Funnel SQL Analysis',
        problemStatement: 'Raw event logs do not explain where users drop off or which cohorts retain.',
        stackOrTools: ['SQL (DuckDB/Postgres)', 'Python', 'Cohort Charts'],
        deliverableProof: 'Executive decision memo + reproducible SQL query repository.',
        estimatedWeeks: 2,
      },
      {
        id: 'ds-p2',
        tier: 'Intermediate',
        title: 'Churn & Demand Forecasting Pipeline with Calibration',
        problemStatement: 'Unverified classification scores mislead operations teams on who needs intervention.',
        stackOrTools: ['Scikit-Learn', 'XGBoost', 'SHAP', 'FastAPI'],
        deliverableProof: 'Live prediction endpoint + cost-benefit threshold simulator.',
        estimatedWeeks: 4,
      },
      {
        id: 'ds-p3',
        tier: 'Capstone',
        title: 'Document Q&A / Citation Evaluator with Grounding Metrics',
        problemStatement: 'Domain document search hallucinates unless retrieval precision and citations are measured.',
        stackOrTools: ['Python', 'Embeddings/BM25 Hybrid', 'Evaluation Harness'],
        deliverableProof: 'Benchmark table comparing chunking strategies + live web UI.',
        estimatedWeeks: 6,
      },
    ],
    recommendedHackathons: [
      'Kaggle Playground & Tabular Competitions',
      'Smart India Hackathon (AI / Data Tracks)',
      'Analytics Vidhya DataHack',
      'Amazon ML Challenge / American Express Campus Challenge',
    ],
    internshipChannels: [
      'Fintech & Consumer Tech Product Analytics Teams',
      'AI-Native Startups on Wellfound & Y Combinator Work at a Startup',
      'Professor Research Assistantships in Applied ML / NLP',
    ],
  },
  {
    id: 'track-product-design',
    category: 'career_track',
    name: 'Product Design & UX Engineering',
    shortName: 'Product Design / UX',
    tagline: 'Solves user friction through research, interaction architecture, visual craft, and front-end prototyping.',
    overview:
      'Serious Product Design is not just making pretty Dribbble screens—it is user research, information architecture, accessibility, edge-case states, and measurable conversion or usability improvements. Designers who also understand basic HTML/CSS/React stand out sharply.',
    requiresMathematics: false,
    idealAffinities: {
      analyticalAffinity: 3,
      visualProductThinking: 5,
      buildingPersistence: 4,
      researchWritingDepth: 4,
      mathReadiness: 2,
    },
    structuralScores: {
      incomeSpeed: 4,
      optionFlexibility: 3,
      academicRigorTolerance: 2,
      marketDemand: 4,
    },
    studyFocus: [
      'Human-Computer Interaction, Information Architecture & Usability Heuristics',
      'Typography, Grid Systems, WCAG AA Contrast & Component Design Systems',
      'User Interviewing, Usability Testing & Basic Frontend (HTML/CSS/React)',
    ],
    coreExamsOrCredentials: [
      'Evaluated 90% on a 3-case-study Portfolio Website + Live Design Critique',
    ],
    doorsOpened: [
      'Product Designer (UI/UX), Interaction Designer & UX Researcher',
      'Design Systems Designer & Design Engineer (UX + Frontend)',
      'Product Management transition roles',
    ],
    doorsClosedOrTradeoff:
      'Fewer mass-campus placements than Software Engineering; hiring depends heavily on portfolio storytelling, taste, and proactive cold outreach.',
    timeToFirstInternshipMonths: 5,
    entryRoles: [
      'Product Design Intern / UI-UX Intern',
      'UX Research Intern / Junior Design Engineer',
    ],
    compensationBand: 'Strong at SaaS & consumer product startups; scales rapidly with portfolio quality',
    switchingFlexibility: 'Moderate',
    riskFactor:
      'Copying aesthetic templates without explaining why a layout solves a real user problem or forgetting error/empty/mobile states.',
    mitigationPlan:
      'Document messy research findings, rejected wireframes, edge cases, and usability test fixes inside every case study.',
    roadmapSteps: [
      {
        id: 'ux-1',
        phase: 1,
        phaseLabel: 'Study & Foundations',
        title: 'Visual Hierarchy, Typography & Usability Heuristics',
        actionSummary:
          'Study Nielsen’s 10 usability heuristics, 8px spatial grids, WCAG AA contrast, and reconstruct 3 respected apps screen-by-screen to train your eye.',
        estimatedHours: 35,
        masteryCriterion:
          'Done when you can spot alignment, contrast, and cognitive-load flaws in any landing page or mobile flow.',
        recommendedResources: ['Refactoring UI', 'Laws of UX', 'Nielsen Norman Group Articles'],
      },
      {
        id: 'ux-2',
        phase: 2,
        phaseLabel: 'Core Skills',
        title: 'Master Figma Auto-Layout, Variables & Design Systems',
        actionSummary:
          'Learn component variants, auto-layout, interactive prototyping, plus qualitative user-interview synthesis and flow mapping.',
        estimatedHours: 55,
        masteryCriterion:
          'Done when you build a reusable multi-state component kit (buttons, inputs, tables, modals) with zero broken resizing.',
        recommendedResources: ['Figma Official YouTube', 'The Design of Everyday Things', 'Google UX Certificate (Audit)'],
      },
      {
        id: 'ux-3',
        phase: 3,
        phaseLabel: 'Proof-of-Work Projects',
        title: 'Publish 3 Deep Case Studies (Problem -> Prototype -> Test)',
        actionSummary:
          'Complete 1 existing-product usability teardown, 1 0-to-1 mobile/web workflow from user interviews, and 1 dense SaaS dashboard or coded prototype.',
        estimatedHours: 95,
        masteryCriterion:
          'Done when each case study is readable in 4 minutes, shows before/after testing metrics, and lives on a clean portfolio domain.',
        recommendedResources: ['Framer / Notion / Custom HTML-Tailwind Site', 'Maze Usability Testing', 'Loom'],
      },
      {
        id: 'ux-4',
        phase: 4,
        phaseLabel: 'Hackathons & Competitions',
        title: 'Join Product Hackathons as the Dedicated Designer',
        actionSummary:
          'Team up with 2–3 developers in hackathons (SIH, Devfolio, Adobe Creative Jam) to own user flows, UI system, and final pitch storytelling.',
        estimatedHours: 36,
        masteryCriterion:
          'Done when you ship 2 live products alongside engineers and handle real implementation trade-offs.',
        recommendedResources: ['Devfolio (Filter for Designer Roles)', 'Adobe Creative Jam', 'Unstop Design Tracks'],
      },
      {
        id: 'ux-5',
        phase: 5,
        phaseLabel: 'Internships & First Job',
        title: 'Portfolio Critiques, Take-Home Audits & Direct Outreach',
        actionSummary:
          'Send concise Loom UX audits (90 seconds) of a target startup’s onboarding flow directly to their Head of Design or Founders.',
        estimatedHours: 30,
        masteryCriterion:
          'Done when you get 3+ external portfolio critiques from working designers and run 20+ targeted outreach messages.',
        recommendedResources: ['ADPList (Free 1:1 Design Mentorship)', 'Wellfound', 'BuiltIn / Startup Design Boards'],
      },
    ],
    projects: [
      {
        id: 'ux-p1',
        tier: 'Starter',
        title: 'Hospital or Rail Booking Friction Teardown',
        problemStatement: 'High drop-off and anxiety during multi-step booking and error recovery.',
        stackOrTools: ['Figma', 'Heuristic Audit', 'Task-Time Testing'],
        deliverableProof: 'Interactive prototype reducing steps from 9 to 4 with clear error states.',
        estimatedWeeks: 3,
      },
      {
        id: 'ux-p2',
        tier: 'Intermediate',
        title: '0-to-1 Student Expense & Split-Rent Mobile Workflow',
        problemStatement: 'Existing split apps fail on recurring hostel/mess bills and offline reminders.',
        stackOrTools: ['User Interviews (n=8)', 'Figma Prototypes', 'Usability Testing'],
        deliverableProof: 'Full case study with affinity map, wireframe iterations, and test results.',
        estimatedWeeks: 5,
      },
      {
        id: 'ux-p3',
        tier: 'Capstone',
        title: 'B2B Operations Dashboard + Live Tailwind Prototype',
        problemStatement: 'Designers who cannot handle dense tables or frontend constraints struggle in SaaS teams.',
        stackOrTools: ['Figma Design System', 'HTML/Tailwind or React', 'WCAG Check'],
        deliverableProof: 'Live coded or Framer-hosted dashboard with light/dark hierarchy and keyboard states.',
        estimatedWeeks: 6,
      },
    ],
    recommendedHackathons: [
      'Adobe Creative Jam',
      'Devfolio / ETHIndia (Team Designer Role)',
      'Figma Config Campus Challenges',
      'UX India / IIT Designathons',
    ],
    internshipChannels: [
      'ADPList Mentors -> Referral Pipeline',
      'SaaS Startups on Wellfound & Y Combinator Jobs',
      'Boutique Product Studios (Lollypop, Foley, Independent Studios)',
    ],
  },
  {
    id: 'track-embedded',
    category: 'career_track',
    name: 'Core Electronics, Embedded Systems & Robotics',
    shortName: 'Embedded & Robotics',
    tagline: 'Builds physical-world hardware, firmware, IoT devices, and autonomous systems.',
    overview:
      'For students who enjoy circuits, sensors, microcontrollers, and low-level C/C++ more than pure web apps. High moat because fewer graduates master bare-metal firmware, PCB layout, and hardware debugging—leading to resilient careers in EVs, aerospace, semiconductor, and robotics companies.',
    requiresMathematics: true,
    idealAffinities: {
      analyticalAffinity: 5,
      visualProductThinking: 2,
      buildingPersistence: 5,
      researchWritingDepth: 3,
      mathReadiness: 4,
    },
    structuralScores: {
      incomeSpeed: 3,
      optionFlexibility: 3,
      academicRigorTolerance: 5,
      marketDemand: 4,
    },
    studyFocus: [
      'Embedded C / C++, Pointers, Bitwise Ops, RTOS & Memory Registers',
      'Digital Logic, Analog Circuits, Protocols (I2C, SPI, UART, CAN)',
      'PCB Design (KiCad), Control Loops (PID) or Digital VLSI / Verilog Basics',
    ],
    coreExamsOrCredentials: [
      'B.Tech ECE/EEE/Mechatronics or proven hardware build logs + GATE (for PSUs/M.Tech)',
    ],
    doorsOpened: [
      'Firmware & Embedded Software Engineer (EVs, Drones, Medical Devices)',
      'Robotics & ROS2 Autonomy Engineer',
      'VLSI / RTL Verification Engineer (with Digital Design specialization)',
    ],
    doorsClosedOrTradeoff:
      'Hardware prototyping requires small component kits (or simulators like Wokwi) and longer debugging cycles than software; fewer remote-only internships.',
    timeToFirstInternshipMonths: 8,
    entryRoles: [
      'Embedded Firmware Intern / IoT Hardware Intern',
      'Robotics Systems Intern / RTL Verification Intern',
    ],
    compensationBand: 'Strong stability and rising EV/semiconductor demand',
    switchingFlexibility: 'Moderate',
    riskFactor:
      'Relying only on copy-pasted Arduino library sketches without understanding datasheets, interrupts, or memory registers.',
    mitigationPlan:
      'Transition early from Arduino abstractions to bare-metal STM32/ESP-IDF C programming and document oscilloscope/logic-analyzer debugging.',
    roadmapSteps: [
      {
        id: 'emb-1',
        phase: 1,
        phaseLabel: 'Study & Foundations',
        title: 'Master C Programming, Pointers & Circuit Fundamentals',
        actionSummary:
          'Solidify C memory layout, bitwise manipulation, Ohm’s/Kirchhoff’s laws, and MOSFET/op-amp basics before touching complex boards.',
        estimatedHours: 55,
        masteryCriterion:
          'Done when you can read a microcontroller datasheet register map and write bitmask operations from scratch.',
        recommendedResources: ['NPTEL Embedded Systems', 'FastBit Embedded Brain Academy', 'All About Circuits'],
      },
      {
        id: 'emb-2',
        phase: 2,
        phaseLabel: 'Core Skills',
        title: 'Communication Protocols, Timers, Interrupts & KiCad',
        actionSummary:
          'Implement UART, SPI, and I2C drivers without high-level wrappers, learn FreeRTOS task scheduling, and design a 2-layer PCB in KiCad.',
        estimatedHours: 90,
        masteryCriterion:
          'Done when you interface a sensor via raw I2C/SPI using interrupts and pass KiCad Design Rule Checks (DRC).',
        recommendedResources: ['STM32 / ESP-IDF Docs', 'KiCad Official Tutorials', 'Wokwi Simulator'],
      },
      {
        id: 'emb-3',
        phase: 3,
        phaseLabel: 'Proof-of-Work Projects',
        title: 'Build 3 Hardware-Firmware Builds with Lab Logs',
        actionSummary:
          'Ship a simulator/breadboard sensor node, a custom KiCad PCB controller, and an RTOS or ROS2 closed-loop control system.',
        estimatedHours: 110,
        masteryCriterion:
          'Done when each project includes schematics, firmware repo, power/timing measurements, and a 90-sec hardware video demo.',
        recommendedResources: ['Hackaday.io', 'GitHub', 'Wokwi / Saleae Logic Analyzer'],
      },
      {
        id: 'emb-4',
        phase: 4,
        phaseLabel: 'Hackathons & Competitions',
        title: 'Compete in Hardware Hackathons & Robotics Contests',
        actionSummary:
          'Join college robotics clubs, e-Yantra (IIT Bombay), SAE Baja/Aero, or Smart India Hackathon hardware editions.',
        estimatedHours: 60,
        masteryCriterion:
          'Done when your team delivers a working physical prototype tested against competition constraints.',
        recommendedResources: ['e-Yantra (IIT Bombay)', 'Smart India Hackathon Hardware', 'RoboCon / SAE India'],
      },
      {
        id: 'emb-5',
        phase: 5,
        phaseLabel: 'Internships & First Job',
        title: 'Apply to EV, Drone, IoT & Semiconductor Teams',
        actionSummary:
          'Send short build logs to hardware startups (Ather, IdeaForge, Agnikul, IoT firms) and semiconductor campus programs (TI, Qualcomm, NXP).',
        estimatedHours: 30,
        masteryCriterion:
          'Done when you can walk an interviewer through interrupt latency, volatile keywords, and schematic trade-offs.',
        recommendedResources: ['LinkedIn Hardware Teams', 'AICTE / NATS Apprenticeships', 'Campus Placement Cells'],
      },
    ],
    projects: [
      {
        id: 'emb-p1',
        tier: 'Starter',
        title: 'Bare-Metal Interrupt-Driven Traffic / Telemetry Controller',
        problemStatement: 'Polling loops waste CPU cycles and miss time-critical events.',
        stackOrTools: ['C', 'STM32 or Wokwi', 'Timers & UART'],
        deliverableProof: 'Register-level C firmware + serial telemetry log.',
        estimatedWeeks: 3,
      },
      {
        id: 'emb-p2',
        tier: 'Intermediate',
        title: 'Custom 2-Layer Environmental Sensor Node PCB',
        problemStatement: 'Breadboard jumper wires fail under vibration and power noise.',
        stackOrTools: ['KiCad', 'ESP32 / STM32', 'I2C + MQTT'],
        deliverableProof: 'Verified Gerbers, BOM cost breakdown, and live dashboard feed.',
        estimatedWeeks: 5,
      },
      {
        id: 'emb-p3',
        tier: 'Capstone',
        title: 'Closed-Loop PID Motor / Line-Following Autonomy Rig',
        problemStatement: 'Open-loop actuators drift under changing battery load and friction.',
        stackOrTools: ['FreeRTOS or ROS2', 'PID Tuning', 'Encoders / IMU'],
        deliverableProof: 'Video benchmark comparing step response before/after PID tuning.',
        estimatedWeeks: 6,
      },
    ],
    recommendedHackathons: [
      'e-Yantra Robotics Competition (IIT Bombay)',
      'Smart India Hackathon (Hardware Edition)',
      'Texas Instruments India Innovation Challenge',
      'SAE Aero / Formula Bharat',
    ],
    internshipChannels: [
      'IIT / IISc Summer Research Fellowships (SRFP)',
      'EV, Drone & Deep-Tech Startups (Bengaluru, Pune, Chennai, Hyderabad)',
      'Semiconductor University Programs (TI, Qualcomm, Infineon, Bosch)',
    ],
  },
  {
    id: 'track-pm-analytics',
    category: 'career_track',
    name: 'Product Management & Business Analytics',
    shortName: 'Product & Analytics',
    tagline: 'Bridges user needs, business metrics, and engineering execution to ship the right features.',
    overview:
      'Ideal for students who enjoy structured business problems, user empathy, data interpretation, and cross-functional leadership more than writing low-level code all day. Breaking in straight out of college requires strong SQL/metrics fluency and rigorous product teardowns.',
    requiresMathematics: false,
    idealAffinities: {
      analyticalAffinity: 4,
      visualProductThinking: 4,
      buildingPersistence: 3,
      researchWritingDepth: 5,
      mathReadiness: 3,
    },
    structuralScores: {
      incomeSpeed: 4,
      optionFlexibility: 4,
      academicRigorTolerance: 3,
      marketDemand: 4,
    },
    studyFocus: [
      'Product Discovery, User Segmentation, North-Star Metrics & Retention Funnels',
      'SQL, Spreadsheet Modeling, A/B Test Interpretation & Wireframing',
      'PRD Writing, Prioritization Frameworks (RICE) & Stakeholder Communication',
    ],
    coreExamsOrCredentials: [
      'No license required; evaluated on Product Teardowns, Case Competitions & APM Programs',
    ],
    doorsOpened: [
      'Associate Product Manager (APM) & Product Analyst',
      'Growth Manager, Strategy & Founder’s Office Associate',
      'Management Consulting & Business Operations',
    ],
    doorsClosedOrTradeoff:
      'Pure APM fresh-grad seats are fewer than SDE roles; many students start as Business/Product Analysts or Founder’s Office interns for 6–12 months before converting to PM.',
    timeToFirstInternshipMonths: 5,
    entryRoles: [
      'Product Analyst Intern / Founder’s Office Intern',
      'Associate Product Manager Intern / Growth Intern',
    ],
    compensationBand: 'Competitive at consumer internet & SaaS startups; strong growth trajectory',
    switchingFlexibility: 'High',
    riskFactor:
      'Writing vague "feature wishlists" without validating user pain, quantifying impact, or understanding technical feasibility.',
    mitigationPlan:
      'Anchor every product deck in real user interviews, SQL/public funnel estimates, and explicit engineering trade-offs.',
    roadmapSteps: [
      {
        id: 'pm-1',
        phase: 1,
        phaseLabel: 'Study & Foundations',
        title: 'Learn Product Thinking, Funnels & Metric Trees',
        actionSummary:
          'Study AARRR funnels, retention cohorts, activation milestones, and how engineering, design, and revenue constraints interact.',
        estimatedHours: 35,
        masteryCriterion:
          'Done when you can map a product’s North Star metric and diagnose a hypothetical 15% drop in D7 retention.',
        recommendedResources: ['Lenny’s Podcast / Newsletter', 'Inspired (Marty Cagan)', 'Reforge Free Essays'],
      },
      {
        id: 'pm-2',
        phase: 2,
        phaseLabel: 'Core Skills',
        title: 'SQL + Analytical Spreadsheets + Wireframing',
        actionSummary:
          'Master SQL queries for cohort/funnel pulls, Excel sensitivity analysis, and low-fidelity wireframing in Figma or Excalidraw.',
        estimatedHours: 50,
        masteryCriterion:
          'Done when you write a 1-page PRD with success metrics, edge cases, and accompanying wireframes.',
        recommendedResources: ['Mode SQL', 'Figma', 'Product School PRD Templates'],
      },
      {
        id: 'pm-3',
        phase: 3,
        phaseLabel: 'Proof-of-Work Projects',
        title: 'Publish 3 Quantified Product Teardowns & Ship 1 Live Micro-Product',
        actionSummary:
          'Author 2 deep product teardown decks, plus collaborate with 1 developer (or no-code/code tools) to launch a real utility and measure 20+ users.',
        estimatedHours: 75,
        masteryCriterion:
          'Done when you have live user feedback data showing what broke after launch and how your v2 fixed it.',
        recommendedResources: ['Notion Portfolio', 'Google Analytics / PostHog', 'Loom'],
      },
      {
        id: 'pm-4',
        phase: 4,
        phaseLabel: 'Hackathons & Competitions',
        title: 'Dominate Product Case Competitions & B-Plan Challenges',
        actionSummary:
          'Enter national product case competitions on Unstop (Flipkart Wired, Swiggy, Razorpay, PM School challenges) and hackathons as Product Lead.',
        estimatedHours: 35,
        masteryCriterion:
          'Done when you reach finalist/shortlist stage in at least 1 national product case challenge.',
        recommendedResources: ['Unstop Case Competitions', 'The Product Folks (TPF)', 'Exponent PM Cases'],
      },
      {
        id: 'pm-5',
        phase: 5,
        phaseLabel: 'Internships & First Job',
        title: 'Target APM, Product Analyst & Founder’s Office Roles',
        actionSummary:
          'Send a custom 4-slide improvement deck for the company’s product directly to the PM lead or Founder alongside your application.',
        estimatedHours: 30,
        masteryCriterion:
          'Done when you complete 8+ mock product-sense/RCA interviews and submit 15 tailored product-audit applications.',
        recommendedResources: ['The Product Folks Job Board', 'Wellfound', 'Cracking the PM Interview'],
      },
    ],
    projects: [
      {
        id: 'pm-p1',
        tier: 'Starter',
        title: 'Onboarding Drop-Off Teardown of a Consumer App',
        problemStatement: 'First-time users abandon signup before reaching the core value moment.',
        stackOrTools: ['Figma Wireframes', 'User Flow Audit', 'RICE Scoring'],
        deliverableProof: '10-slide product teardown with prioritized experiment roadmap.',
        estimatedWeeks: 2,
      },
      {
        id: 'pm-p2',
        tier: 'Intermediate',
        title: 'Marketplace Supply-Demand SQL & Pricing Case Study',
        problemStatement: 'Discounts increase orders temporarily while destroying unit contribution margin.',
        stackOrTools: ['SQL / Sheets', 'Cohort Analysis', 'PRD'],
        deliverableProof: 'Data-backed PRD recommending targeted retention nudges.',
        estimatedWeeks: 4,
      },
      {
        id: 'pm-p3',
        tier: 'Capstone',
        title: '0-to-1 Shipped Campus Micro-Product (With Real Users)',
        problemStatement: 'Talking about product theory is weaker than actually shipping and iterating with real users.',
        stackOrTools: ['No-Code / Web App', 'PostHog Analytics', 'User Interviews'],
        deliverableProof: 'Launch report showing 30+ active users and 2 post-launch iterations.',
        estimatedWeeks: 6,
      },
    ],
    recommendedHackathons: [
      'Unstop Product Case Challenges (Flipkart, Razorpay, Groww)',
      'The Product Folks (TPF) Teardown Competitions',
      'E-Cell National B-Plan & Case Competitions',
      'College Tech Hackathons (Product + Pitch Lead)',
    ],
    internshipChannels: [
      'Startup Founder’s Office & Product Analyst Internships (Wellfound)',
      'APM Programs (Razorpay, Flipkart, Cred, Sprinklr, Google APM)',
      'The Product Folks Community Job Drops',
    ],
  },
  {
    id: 'track-fintech',
    category: 'career_track',
    name: 'Quantitative Finance, FinTech & Risk Analytics',
    shortName: 'FinTech & Quant',
    tagline: 'Applies probability, coding, and financial modeling to markets, credit risk, and payments.',
    overview:
      'Combines strong mathematical rigor with programming and market intuition. Ideal for students drawn to stock/derivatives mechanics, credit underwriting, algorithmic backtesting, or payments infrastructure—without needing an MBA first.',
    requiresMathematics: true,
    idealAffinities: {
      analyticalAffinity: 5,
      visualProductThinking: 2,
      buildingPersistence: 4,
      researchWritingDepth: 3,
      mathReadiness: 5,
    },
    structuralScores: {
      incomeSpeed: 4,
      optionFlexibility: 3,
      academicRigorTolerance: 5,
      marketDemand: 4,
    },
    studyFocus: [
      'Probability Puzzles, Stochastic Intuition, Time-Series & Regression',
      'Financial Markets, Corporate Valuation, Fixed Income & Derivatives',
      'Python (NumPy/Pandas), C++ (for low-latency quant) & SQL',
    ],
    coreExamsOrCredentials: [
      'Strong probability + coding skill; optional CFA Level 1 / FRM / NISM modules',
    ],
    doorsOpened: [
      'Quant Analyst / Risk Modeling Intern (Banks, NBFCs, Hedge Funds)',
      'FinTech Data & Fraud Analytics Engineer',
      'Investment Banking / Equity Research Analyst',
    ],
    doorsClosedOrTradeoff:
      'High-frequency Quant Trading firms filter heavily on elite math competition performance and C++/probability speed; broader FinTech Risk & Credit Analytics is much wider and welcoming.',
    timeToFirstInternshipMonths: 7,
    entryRoles: [
      'Risk Analytics Intern / Quantitative Research Intern',
      'FinTech Data Analyst / Equity Research Intern',
    ],
    compensationBand: 'Among the highest compensation tiers; steep analytical bar',
    switchingFlexibility: 'Moderate',
    riskFactor:
      'Building overfitted trading backtests with look-ahead bias or ignoring transaction costs and risk-adjusted drawdowns.',
    mitigationPlan:
      'Always validate time-series models with strict walk-forward splits and track Sharpe ratio, max drawdown, and slippage explicitly.',
    roadmapSteps: [
      {
        id: 'fin-1',
        phase: 1,
        phaseLabel: 'Study & Foundations',
        title: 'Probability, Linear Algebra & Market Mechanics',
        actionSummary:
          'Master conditional probability, expected value, variance, corporate financial statements, and how equities, bonds, and options are priced.',
        estimatedHours: 55,
        masteryCriterion:
          'Done when you can solve standard quant probability brainteasers and read a bank or fintech balance sheet accurately.',
        recommendedResources: ['Zerodha Varsity', 'Heard on the Street (Quant Prep)', 'MIT 18.S096 Topics in Math Finance'],
      },
      {
        id: 'fin-2',
        phase: 2,
        phaseLabel: 'Core Skills',
        title: 'Python Financial Modeling, Time-Series & SQL Risk Queries',
        actionSummary:
          'Build vectorized Python simulations, Monte Carlo pricing, logistic credit-scoring models, and SQL transaction fraud queries.',
        estimatedHours: 75,
        masteryCriterion:
          'Done when you implement Monte Carlo VaR and walk-forward backtesting cleanly with zero look-ahead leakage.',
        recommendedResources: ['Python for Finance (Hilpisch)', 'QuantConnect Docs', 'NISM Research Analyst Modules'],
      },
      {
        id: 'fin-3',
        phase: 3,
        phaseLabel: 'Proof-of-Work Projects',
        title: 'Build 3 Transparent Risk, Valuation & Backtest Engines',
        actionSummary:
          'Ship a DCF valuation simulator, a credit-default risk classifier with explainability, and a statistical arbitrage or portfolio-optimizer tool.',
        estimatedHours: 90,
        masteryCriterion:
          'Done when each project includes explicit assumptions, failure cases, and reproducible historical data benchmarks.',
        recommendedResources: ['yfinance / RBI DBIE Data', 'Streamlit / React', 'GitHub'],
      },
      {
        id: 'fin-4',
        phase: 4,
        phaseLabel: 'Hackathons & Competitions',
        title: 'Enter Quant, Credit-Risk & FinTech Hackathons',
        actionSummary:
          'Compete in WorldQuant Brain IQC, FinTech API hackathons (Razorpay/NPCI tracks), or campus equity research challenges.',
        estimatedHours: 40,
        masteryCriterion:
          'Done when you submit valid alphas or a working fraud/credit prototype under competition validation rules.',
        recommendedResources: ['WorldQuant BRAIN', 'CFA Institute Research Challenge', 'FinTech Hackathons on Devfolio'],
      },
      {
        id: 'fin-5',
        phase: 5,
        phaseLabel: 'Internships & First Job',
        title: 'Apply to Risk Analytics, FinTech & Quant Internships',
        actionSummary:
          'Target global banks, Indian FinTechs (Razorpay, Groww, Cred, Zerodha, Paytm), and prop-trading intern cohorts.',
        estimatedHours: 35,
        masteryCriterion:
          'Done when you practice 40+ probability/mental-math rounds and pitch your risk project clearly.',
        recommendedResources: ['QuantNet / Glassdoor Prep', 'LinkedIn FinTech Teams', 'Campus Placement Cells'],
      },
    ],
    projects: [
      {
        id: 'fin-p1',
        tier: 'Starter',
        title: 'Automated DCF & Sensitivity Valuation Sheet/App',
        problemStatement: 'Static valuations hide how sensitive fair price is to WACC and terminal growth.',
        stackOrTools: ['Python / Excel', 'Public Filings', 'Sensitivity Matrix'],
        deliverableProof: 'Interactive valuation tool covering 3 real listed companies.',
        estimatedWeeks: 3,
      },
      {
        id: 'fin-p2',
        tier: 'Intermediate',
        title: 'Credit Default & Fraud Anomaly Scorer',
        problemStatement: 'Imbalanced lending datasets produce misleading accuracy if precision-recall is ignored.',
        stackOrTools: ['Python', 'Scikit-Learn', 'ROC-AUC / Calibration'],
        deliverableProof: 'Calibrated risk engine minimizing expected monetary loss.',
        estimatedWeeks: 4,
      },
      {
        id: 'fin-p3',
        tier: 'Capstone',
        title: 'Walk-Forward Portfolio Optimizer & Stress Tester',
        problemStatement: 'Naive mean-variance portfolios blow up during volatility spikes.',
        stackOrTools: ['NumPy/SciPy', 'Historical Returns', 'Sharpe/Drawdown Dashboard'],
        deliverableProof: 'Live backtest explorer comparing Equal-Weight, Markowitz, and Risk-Parity.',
        estimatedWeeks: 6,
      },
    ],
    recommendedHackathons: [
      'WorldQuant International Quant Championship (IQC)',
      'CFA Institute Research Challenge',
      'American Express Makeathon / Credit Analytics Challenge',
      'NPCI / Razorpay FinTech Hackathons',
    ],
    internshipChannels: [
      'FinTech Credit & Risk Analytics Teams (Groww, Cred, Razorpay, Slice)',
      'Global Investment Banks & Quant Risk Centers (Goldman, JPMC, Morgan Stanley)',
      'Boutique Asset Management & Equity Research Firms',
    ],
  },
];

export const OPPORTUNITIES: OpportunityItem[] = [
  // COURSES
  {
    id: 'opp-cs50',
    title: 'CS50x: Introduction to Computer Science',
    provider: 'Harvard University (edX / OpenCourseWare)',
    type: 'Course',
    stages: ['post_10', 'class_11_12', 'college_early'],
    pathwayIds: ['stream-pcm', 'track-swe', 'track-data-ai', 'track-embedded'],
    costOrStipend: 'Free (Audit)',
    mode: 'Remote',
    cadence: 'Self-paced · 10–12 weeks',
    eligibility: 'Open to school and college beginners with zero prior coding experience.',
    whyItMatters: 'Builds true mental models of memory, algorithms, SQL, and web systems instead of shallow syntax.',
    actionStep: 'Complete Weeks 0–6 (C, Arrays, Algorithms, Python) and push every problem set to GitHub.',
    url: 'https://cs50.harvard.edu/x/',
  },
  {
    id: 'opp-nptel',
    title: 'NPTEL Credit & Core Engineering / Science Courses',
    provider: 'IITs & IISc via SWAYAM',
    type: 'Course',
    stages: ['class_11_12', 'college_early', 'college_late'],
    pathwayIds: ['stream-pcm', 'stream-pcb', 'track-swe', 'track-embedded', 'track-data-ai'],
    costOrStipend: 'Free lectures · ₹1,000 optional exam',
    mode: 'Remote',
    cadence: 'Jan & July semesters · 8–12 weeks',
    eligibility: 'Any high-school or university student.',
    whyItMatters: 'Strongest university-grade rigor for Embedded Systems, DSA, DBMS, Biotech, and Economics.',
    actionStep: 'Pick 1 core semester course aligned to your weakest foundation and solve weekly assignments.',
    url: 'https://nptel.ac.in/',
  },
  {
    id: 'opp-fso',
    title: 'Full Stack Open (Modern Web & Backend Engineering)',
    provider: 'University of Helsinki',
    type: 'Course',
    stages: ['college_early', 'college_late'],
    pathwayIds: ['track-swe', 'track-pm-analytics'],
    costOrStipend: 'Free',
    mode: 'Remote',
    cadence: 'Self-paced · 8–10 weeks',
    eligibility: 'Basic programming comfort in any language.',
    whyItMatters: 'Forces real production practices: testing, TypeScript, GraphQL/REST, containers, and CI.',
    actionStep: 'Finish Parts 0–5 (React, Node, Testing) before starting your intermediate full-stack project.',
    url: 'https://fullstackopen.com/en/',
  },
  {
    id: 'opp-kaggle-learn',
    title: 'Kaggle Micro-Courses (SQL, Pandas, Intro to ML)',
    provider: 'Kaggle',
    type: 'Course',
    stages: ['class_11_12', 'college_early', 'college_late'],
    pathwayIds: ['track-data-ai', 'track-fintech', 'stream-commerce-math'],
    costOrStipend: 'Free',
    mode: 'Remote',
    cadence: 'Self-paced · 4–6 hours each',
    eligibility: 'Open to all learners.',
    whyItMatters: 'Zero-fluff interactive notebooks that move you directly into real data manipulation.',
    actionStep: 'Complete Intro to SQL, Advanced SQL, and Feature Engineering in one focused weekend.',
    url: 'https://www.kaggle.com/learn',
  },
  {
    id: 'opp-zerodha-varsity',
    title: 'Zerodha Varsity (Markets, Valuation & Risk Modules)',
    provider: 'Zerodha',
    type: 'Course',
    stages: ['post_10', 'class_11_12', 'college_early', 'college_late'],
    pathwayIds: ['stream-commerce-math', 'track-fintech', 'track-pm-analytics'],
    costOrStipend: 'Free',
    mode: 'Remote',
    cadence: 'Self-paced',
    eligibility: 'Open to all; clear plain-English explanations.',
    whyItMatters: 'Best practical foundation for financial statements, derivatives, and risk management.',
    actionStep: 'Read Fundamental Analysis (Module 3) and Risk Management before building your DCF sheet.',
    url: 'https://zerodha.com/varsity/',
  },
  {
    id: 'opp-figma-learn',
    title: 'Figma Design Systems & Prototyping Curriculum',
    provider: 'Figma',
    type: 'Course',
    stages: ['post_10', 'class_11_12', 'college_early', 'college_late'],
    pathwayIds: ['stream-humanities-design', 'track-product-design', 'track-pm-analytics'],
    costOrStipend: 'Free (Free Student Plan)',
    mode: 'Remote',
    cadence: 'Self-paced · 2–3 weeks',
    eligibility: 'Open to students; verify .edu/college ID for Education plan.',
    whyItMatters: 'Industry-standard tooling for product design, wireframing, and component variables.',
    actionStep: 'Apply for Figma Education plan and complete the Auto-Layout + Variables tutorials.',
    url: 'https://help.figma.com/hc/en-us/categories/360002051613',
  },
  {
    id: 'opp-mit-ocw',
    title: 'MIT OpenCourseWare (Calculus, Linear Algebra & Algorithms)',
    provider: 'Massachusetts Institute of Technology',
    type: 'Course',
    stages: ['class_11_12', 'college_early', 'college_late'],
    pathwayIds: ['stream-pcm', 'track-swe', 'track-data-ai', 'track-fintech', 'track-embedded'],
    costOrStipend: 'Free',
    mode: 'Remote',
    cadence: 'Self-paced',
    eligibility: 'High school seniors and college students.',
    whyItMatters: 'Gilbert Strang’s Linear Algebra (18.06) and 6.006 Algorithms are gold standards.',
    actionStep: 'Pair lecture videos with official problem sets and solutions.',
    url: 'https://ocw.mit.edu/',
  },
  {
    id: 'opp-adplist',
    title: 'ADPList Free 1:1 Portfolio & Career Mentorship',
    provider: 'ADPList Community',
    type: 'Course',
    stages: ['college_early', 'college_late'],
    pathwayIds: ['track-product-design', 'track-pm-analytics', 'track-swe', 'track-data-ai'],
    costOrStipend: 'Free',
    mode: 'Remote',
    cadence: 'On-demand 30-min sessions',
    eligibility: 'Students with at least 1 draft project or resume ready for critique.',
    whyItMatters: 'Direct feedback from working designers, PMs, and engineers replaces guesswork.',
    actionStep: 'Book 2 sessions only AFTER publishing your first case study or live repo.',
    url: 'https://adplist.org/',
  },

  // HACKATHONS & COMPETITIONS
  {
    id: 'opp-sih',
    title: 'Smart India Hackathon (SIH) — Software & Hardware',
    provider: 'Ministry of Education Innovation Cell & AICTE',
    type: 'Hackathon',
    stages: ['college_early', 'college_late'],
    pathwayIds: ['track-swe', 'track-data-ai', 'track-embedded', 'track-product-design', 'track-pm-analytics'],
    costOrStipend: 'Free · Prizes up to ₹1,00,000+',
    mode: 'Hybrid',
    cadence: 'Annual · Aug–Dec cycle',
    eligibility: 'Teams of 6 from recognized Indian colleges (must include diverse roles).',
    whyItMatters: 'Real government/industry problem statements; strong credential on entry-level resumes.',
    actionStep: 'Form a 6-person balanced team (2 backend, 1 frontend/design, 1 data/hardware, 1 presenter) before college internal rounds.',
    url: 'https://www.sih.gov.in/',
  },
  {
    id: 'opp-mlh',
    title: 'Major League Hacking (MLH) Global Hackathon Season',
    provider: 'Major League Hacking',
    type: 'Hackathon',
    stages: ['class_11_12', 'college_early', 'college_late'],
    pathwayIds: ['track-swe', 'track-data-ai', 'track-product-design', 'stream-pcm'],
    costOrStipend: 'Free · Hardware kits & sponsor prizes',
    mode: 'Hybrid',
    cadence: 'Weekly weekend events year-round',
    eligibility: 'High school & university students worldwide.',
    whyItMatters: 'Low barrier to entry for shipping your very first 24–48 hour prototype in a friendly community.',
    actionStep: 'Pick a beginner-friendly 36-hour online hackathon this month and ship a working MVP.',
    url: 'https://mlh.io/seasons/2026/events',
  },
  {
    id: 'opp-eyantra',
    title: 'e-Yantra Robotics Competition (eYRC)',
    provider: 'IIT Bombay',
    type: 'Hackathon',
    stages: ['college_early', 'college_late'],
    pathwayIds: ['track-embedded', 'track-swe'],
    costOrStipend: 'Free · Hardware kits shipped to selected teams',
    mode: 'Hybrid',
    cadence: 'Annual · Aug–March',
    eligibility: 'Undergraduate engineering/science teams.',
    whyItMatters: 'Hands-on embedded C, ROS, and control systems training structured over real engineering tasks.',
    actionStep: 'Register a 4-member team early in August and complete Task 0 simulation.',
    url: 'https://portal.e-yantra.org/',
  },
  {
    id: 'opp-devfolio',
    title: 'Devfolio Verified University & Product Hackathons',
    provider: 'Devfolio',
    type: 'Hackathon',
    stages: ['college_early', 'college_late'],
    pathwayIds: ['track-swe', 'track-product-design', 'track-data-ai', 'track-fintech'],
    costOrStipend: 'Free · Bounties & internship interviews',
    mode: 'Hybrid',
    cadence: 'Monthly regional & online hackathons',
    eligibility: 'Students & indie builders.',
    whyItMatters: 'Many sponsor companies hire hackathon finalists directly into summer internships.',
    actionStep: 'Complete your Devfolio builder profile with 2 GitHub projects before applying.',
    url: 'https://devfolio.co/hackathons',
  },
  {
    id: 'opp-unstop-cases',
    title: 'Unstop Corporate Case & Product Challenges',
    provider: 'Unstop',
    type: 'Hackathon',
    stages: ['class_11_12', 'college_early', 'college_late'],
    pathwayIds: ['stream-commerce-math', 'stream-humanities-design', 'track-pm-analytics', 'track-fintech', 'track-product-design'],
    costOrStipend: 'Free · PPIs (Pre-Placement Interviews) & cash awards',
    mode: 'Remote',
    cadence: 'Rolling corporate challenges year-round',
    eligibility: 'UG/PG students (plus select junior school tracks).',
    whyItMatters: 'Direct Pre-Placement Interview (PPI) route into Flipkart, Amazon, Razorpay, and consulting firms.',
    actionStep: 'Enter 1 corporate case challenge every 6 weeks to sharpen deck storytelling and metrics.',
    url: 'https://unstop.com/competitions',
  },
  {
    id: 'opp-worldquant',
    title: 'WorldQuant International Quant Championship (IQC)',
    provider: 'WorldQuant BRAIN',
    type: 'Hackathon',
    stages: ['college_early', 'college_late'],
    pathwayIds: ['track-fintech', 'track-data-ai'],
    costOrStipend: 'Free · Research consultant stipends & cash prizes',
    mode: 'Remote',
    cadence: 'Annual global stages',
    eligibility: 'University students comfortable with math, stats, and coding.',
    whyItMatters: 'Lets students build real quantitative alphas on institutional datasets without needing a Wall Street resume.',
    actionStep: 'Complete the BRAIN onboarding tutorials and submit your first 5 validated alphas.',
    url: 'https://www.worldquant.com/brain/',
  },
  {
    id: 'opp-atl-marathon',
    title: 'ATL Marathon & Youth Ideathon',
    provider: 'Atal Innovation Mission (NITI Aayog)',
    type: 'Hackathon',
    stages: ['post_10', 'class_11_12'],
    pathwayIds: ['stream-pcm', 'stream-pcb', 'stream-commerce-math', 'stream-humanities-design'],
    costOrStipend: 'Free · Student Innovator Program & mentorship',
    mode: 'Hybrid',
    cadence: 'Annual school innovation cycle',
    eligibility: 'Classes 6–12 students across India.',
    whyItMatters: 'Turns school theory into real prototypes before college even starts.',
    actionStep: 'Form a 2–3 person school team and pick one community problem statement.',
    url: 'https://aim.gov.in/',
  },
  {
    id: 'opp-kaggle-comp',
    title: 'Kaggle Playground & Community Data Competitions',
    provider: 'Kaggle',
    type: 'Hackathon',
    stages: ['college_early', 'college_late'],
    pathwayIds: ['track-data-ai', 'track-fintech'],
    costOrStipend: 'Free · Cloud GPU quota included',
    mode: 'Remote',
    cadence: 'Monthly tabular & ML challenges',
    eligibility: 'Open globally.',
    whyItMatters: 'Builds real feature engineering and cross-validation instincts on noisy data.',
    actionStep: 'Avoid copying top public notebooks blindly—write your own validation split first.',
    url: 'https://www.kaggle.com/competitions',
  },

  // INTERNSHIPS
  {
    id: 'opp-gsoc',
    title: 'Google Summer of Code (GSoC)',
    provider: 'Google Open Source',
    type: 'Internship',
    stages: ['college_early', 'college_late'],
    pathwayIds: ['track-swe', 'track-data-ai', 'track-embedded'],
    costOrStipend: 'Paid Stipend ($1,500–$3,000+ depending on size)',
    mode: 'Remote',
    cadence: 'Annual · Orgs announced Feb, coding May–Aug',
    eligibility: 'Students & new open-source contributors 18+.',
    whyItMatters: 'One of the strongest globally recognized signals of real software engineering ability.',
    actionStep: 'Start contributing small bugfixes to 1–2 past GSoC orgs in November–January.',
    url: 'https://summerofcode.withgoogle.com/',
  },
  {
    id: 'opp-lfx',
    title: 'Linux Foundation Mentorship (LFX)',
    provider: 'The Linux Foundation',
    type: 'Internship',
    stages: ['college_early', 'college_late'],
    pathwayIds: ['track-swe', 'track-embedded'],
    costOrStipend: 'Paid Stipend',
    mode: 'Remote',
    cadence: '3 Terms/Year (Spring, Summer, Fall)',
    eligibility: 'Open-source contributors with merged PRs in CNCF/Linux projects.',
    whyItMatters: 'Direct exposure to cloud-native, Kubernetes, RISC-V, and systems engineering.',
    actionStep: 'Filter active mentorships by language (Go, Rust, C, TypeScript) and resolve 2 starter issues.',
    url: 'https://mentorship.lfx.linuxfoundation.org/',
  },
  {
    id: 'opp-aicte',
    title: 'AICTE National Internship Portal',
    provider: 'AICTE & Ministry of Education',
    type: 'Internship',
    stages: ['college_early', 'college_late'],
    pathwayIds: ['track-swe', 'track-embedded', 'track-data-ai', 'track-pm-analytics'],
    costOrStipend: 'Stipend / Academic Credit Internships',
    mode: 'Hybrid',
    cadence: 'Rolling year-round',
    eligibility: 'Enrolled college students across India.',
    whyItMatters: 'Verified government, PSU, smart-city, and corporate internships avoiding fake fee-charging scams.',
    actionStep: 'Filter for verified paid/credit roles and verify zero upfront registration fees.',
    url: 'https://internship.aicte-india.org/',
  },
  {
    id: 'opp-wellfound',
    title: 'Wellfound (Early-Stage Startup Internships & Roles)',
    provider: 'Wellfound (formerly AngelList Talent)',
    type: 'Internship',
    stages: ['college_early', 'college_late'],
    pathwayIds: ['track-swe', 'track-data-ai', 'track-product-design', 'track-pm-analytics', 'track-fintech'],
    costOrStipend: 'Paid Stipend / Equity',
    mode: 'Remote',
    cadence: 'Rolling daily listings',
    eligibility: 'Students with live projects/portfolios.',
    whyItMatters: 'Connects you directly to founders and engineering leads rather than automated HR black holes.',
    actionStep: 'Write a 3-line custom note linking directly to your live project or teardown.',
    url: 'https://wellfound.com/jobs',
  },
  {
    id: 'opp-internshala',
    title: 'Internshala Verified Startup & Design Internships',
    provider: 'Internshala',
    type: 'Internship',
    stages: ['class_11_12', 'college_early', 'college_late'],
    pathwayIds: ['stream-commerce-math', 'stream-humanities-design', 'track-swe', 'track-product-design', 'track-pm-analytics', 'track-data-ai'],
    costOrStipend: 'Paid Stipend (₹8k–₹35k/mo typical)',
    mode: 'Remote',
    cadence: 'Rolling daily listings',
    eligibility: 'College students and post-12 gap/summer learners.',
    whyItMatters: 'High volume of beginner-friendly first internships—use "Stipend-guaranteed" filters.',
    actionStep: 'Apply only to listings with clear assignments and attach a project link in the cover answer.',
    url: 'https://internshala.com/',
  },
  {
    id: 'opp-ias-srfp',
    title: 'IAS-INSA-NASI Summer Research Fellowship (SRFP)',
    provider: 'Indian Academy of Sciences',
    type: 'Internship',
    stages: ['college_early', 'college_late'],
    pathwayIds: ['stream-pcb', 'stream-pcm', 'track-embedded', 'track-data-ai'],
    costOrStipend: 'Paid Fellowship + Travel Allowance',
    mode: 'In-Person',
    cadence: 'Annual · Applications Oct–Nov',
    eligibility: 'UG/PG science & engineering students with strong academics.',
    whyItMatters: 'Places undergraduates directly inside IISc, IIT, CSIR, and NCBS research labs.',
    actionStep: 'Draft a focused 200-word research interest write-up aligned to a faculty member’s lab.',
    url: 'https://webjapps.ias.ac.in/fellowship2026/',
  },
  {
    id: 'opp-yc-jobs',
    title: 'Y Combinator Work at a Startup (Engineering & Design)',
    provider: 'Y Combinator',
    type: 'Internship',
    stages: ['college_late'],
    pathwayIds: ['track-swe', 'track-data-ai', 'track-product-design', 'track-pm-analytics'],
    costOrStipend: 'High Paid Stipend / Full-Time',
    mode: 'Remote',
    cadence: 'Rolling',
    eligibility: 'Builders with strong shipped work and autonomy.',
    whyItMatters: 'High-growth startups evaluating real building speed over college brand.',
    actionStep: 'Include GitHub/portfolio metrics in your 1-paragraph founder pitch.',
    url: 'https://www.workatastartup.com/',
  },

  // ENTRY JOBS
  {
    id: 'opp-github-jobs',
    title: 'Direct Company Engineering & Analyst New-Grad Boards',
    provider: 'Levels.fyi / Company Career Portals',
    type: 'Entry Job',
    stages: ['college_late'],
    pathwayIds: ['track-swe', 'track-data-ai', 'track-fintech', 'track-pm-analytics'],
    costOrStipend: 'Full-Time Entry Compensation',
    mode: 'Hybrid',
    cadence: 'Peak hiring Aug–Nov & Jan–Mar',
    eligibility: 'Final-year students and 0–1 yr graduates.',
    whyItMatters: 'Applying directly on company career pages within 48 hours of posting beats aggregator spam.',
    actionStep: 'Build a watchlist of 20 target companies and check career pages every Tuesday/Friday.',
    url: 'https://www.levels.fyi/jobs',
  },
  {
    id: 'opp-tpf-jobs',
    title: 'The Product Folks — APM & Product Analyst Job Board',
    provider: 'The Product Folks',
    type: 'Entry Job',
    stages: ['college_late'],
    pathwayIds: ['track-pm-analytics', 'track-product-design'],
    costOrStipend: 'Full-Time APM / Intern-to-FTE',
    mode: 'Hybrid',
    cadence: 'Weekly curated drops',
    eligibility: 'Graduates with product teardowns or analytics proof.',
    whyItMatters: 'Curates real entry-level APM cohorts that are invisible on generic job boards.',
    actionStep: 'Submit at least one product teardown alongside your resume for each APM cohort.',
    url: 'https://www.theproductfolks.com/',
  },
  {
    id: 'opp-nats',
    title: 'NATS 2.0 (National Apprenticeship Training Scheme)',
    provider: 'Ministry of Education, Govt. of India',
    type: 'Entry Job',
    stages: ['college_late'],
    pathwayIds: ['track-embedded', 'track-swe', 'stream-commerce-math'],
    costOrStipend: 'Paid 1-Year Apprenticeship Stipend',
    mode: 'In-Person',
    cadence: 'Rolling enrollment',
    eligibility: 'Fresh engineering/diploma/general graduates within 3–5 years of graduation.',
    whyItMatters: 'Provides structured industrial shop-floor, core electronics, and PSU entry pathways.',
    actionStep: 'Register on NATS 2.0 immediately after final exams if targeting core manufacturing/electronics.',
    url: 'https://nats.education.gov.in/',
  },
  {
    id: 'opp-hiring-challenges',
    title: 'Campus & Off-Campus Hiring Hackathons (Flipkart, Amazon, TCS, Juspay)',
    provider: 'Unstop / HackerEarth / Direct Portals',
    type: 'Entry Job',
    stages: ['college_late'],
    pathwayIds: ['track-swe', 'track-data-ai', 'track-pm-analytics'],
    costOrStipend: 'Full-Time SDE / Analyst Offers',
    mode: 'Remote',
    cadence: 'Annual seasonal windows (Jul–Oct)',
    eligibility: 'Pre-final and final-year students across Tier-1/2/3 colleges.',
    whyItMatters: 'Equalizes off-campus access—strong performance bypasses college-tier resume filters.',
    actionStep: 'Track opening dates for Flipkart GRiD, Juspay Hiring Challenge, and HackerEarth contests.',
    url: 'https://www.hackerearth.com/challenges/',
  },
];

export const DEFAULT_APPLICATIONS: ApplicationEntry[] = [
  {
    id: 'app-sample-1',
    title: 'MLH Beginner Weekend Hackathon',
    organizationOrPlatform: 'Major League Hacking',
    type: 'Hackathon',
    status: 'Planned',
    targetDate: '2026-12-20',
    nextAction: 'Pick team of 2–3 and finalize 1 problem statement',
  },
  {
    id: 'app-sample-2',
    title: 'CS50x Problem Set Track (Weeks 0–5)',
    organizationOrPlatform: 'Harvard OpenCourseWare',
    type: 'Course',
    status: 'Applied',
    targetDate: '2027-01-15',
    nextAction: 'Complete Week 3 Algorithms & commit to GitHub',
  },
];
