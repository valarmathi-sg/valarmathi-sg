import { CaseStudy, ExperienceItem, EducationItem } from './types';

export const COMPETENCIES = [
  "Team leadership",
  "Client success management",
  "Strategic planning",
  "Event management",
  "Admission funnel management",
  "Lead generation",
  "Student–parent relations",
  "Soft skills training",
  "Tally 9",
  "CCA",
  "DOA"
];

export const EDUCATION: EducationItem[] = [
  {
    id: "edu-1",
    degree: "M.A. IN PUBLIC ADMINISTRATION",
    institution: "UNIVERSITY OF MADRAS, CHENNAI",
    year: "2003",
    iconName: "school"
  },
  {
    id: "edu-2",
    degree: "B.A. Economics",
    institution: "KRISHNAMMAL COLLEGE FOR WOMEN, PEELAMEDU, COIMBATORE",
    year: "1999",
    iconName: "history_edu"
  }
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "exp-1",
    period: "JUNE 2022",
    title: "TEAM LEADER – CLIENT SUCCESS MANAGER",
    company: "YOUR CAMPUS EDU, RAMANATHAPURAM, COIMBATORE",
    description: "Trained telecallers and new hires on lead generation, sales, and query resolution; sourced, screened, and onboarded candidates; conducted interviews.",
    bullets: [
      "Designed and executed optimized lead generation and query resolution playbooks.",
      "Conducted specialized training sessions to elevate professional conversion benchmarks.",
      "Sourced, screened, and mentored high-performing client success candidates."
    ]
  },
  {
    id: "exp-2",
    period: "2012–2015 & 2018–2020",
    title: "CEO AND TUTOR",
    company: "VCE, DHARGA & GSN ENCLAVE, HOSUR",
    description: "Designed and delivered lesson plans covering grammar, vocabulary, pronunciation, and the four language skills; conducted assessments.",
    bullets: [
      "Operated tutoring venture with an unyielding focus on interactive and outcome-driven learning plans.",
      "Administered academic assessments to track progress across multiple core modules.",
      "Fostered high-level fluency and speech confidence through customized training loops."
    ]
  },
  {
    id: "exp-3",
    period: "2011–2015 & 2018–2020",
    title: "SENIOR ADMISSION COUNSELOR AND COORDINATOR",
    company: "ADVAITH INTERNATIONAL ACADEMY, BAGALUR ROAD, HOSUR",
    description: "Oversaw daily operations and parent relations; drove marketing and admissions strategy; secured 110+ admissions (2011–15) and 80+ (2018–2020).",
    bullets: [
      "Architected strategic admission campaigns securing 110+ and 80+ enrollment milestones during key tenures.",
      "Streamlined parent relation pipelines and daily academic administrative operations.",
      "Established brand trust and optimized multi-touch parent inquiry response workflows."
    ]
  },
  {
    id: "exp-4",
    period: "2019–2020",
    title: "SOFT SKILL AND SPOKEN ENGLISH TRAINER",
    company: "CARES, MARUTHI NAGAR, HOSUR",
    description: "Helped students build fluency, pronunciation, and confidence through real-life conversation practice.",
    bullets: [
      "Curated real-life scenario simulations for Spoken English fluency development.",
      "Facilitated dynamic soft-skills coaching workshops focusing on presentation and expression.",
      "Delivered personalized pronunciation and vocal confidence training."
    ]
  },
  {
    id: "exp-5",
    period: "JUNE 2016–2017",
    title: "FINANCE AND ACCOUNT ANALYST",
    company: "YESUDAS MEDIA PVT. LTD., CHENNAI",
    description: "Handled financial analysis, account evaluation, and branch operational support.",
    bullets: [
      "Conducted systematic account evaluations and prepared monthly financial reports.",
      "Managed general ledgers and supported critical cross-department audit preparations.",
      "Delivered operational analytical support to enhance branch performance."
    ]
  },
  {
    id: "exp-6",
    period: "2015–2016",
    title: "BDM AND ADMISSION COUNSELOR",
    company: "TUV RHEINLAND NIFE ACADEMY PVT. LTD., COIMBATORE",
    description: "Led marketing outreach, converted inquiries into admissions, and counseled students and parents.",
    bullets: [
      "Drove local business development through targeted community and institutional outreach.",
      "Provided personalized admissions consulting to align educational paths with student interests.",
      "Sustained high query-to-enrollment conversion rates through timely counseling follows."
    ]
  },
  {
    id: "exp-7",
    period: "2006–2009",
    title: "PHONE BANKING OFFICER",
    company: "SAS MANAGEMENT PVT. LTD. (ICICI BANK), AMBATTUR, CHENNAI",
    description: "Provided account information and resolved customer complaints while maintaining accurate records.",
    bullets: [
      "Resolved incoming banking service inquiries and managed client issue resolutions.",
      "Maintained meticulous records of transactions and administrative banking compliance.",
      "Commended repeatedly for customer retention and service-level satisfaction indexes."
    ]
  }
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "case-1",
    title: "Building My Own Tutoring Venture",
    description: "A journey of entrepreneurship, from founding to establishing a trusted educational brand in the community.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDjg4cPMNc_T69ZknWGOZ1r_RDrFJIZdW3XLEc-6ne-S1UU5tFU00sgshB4MEyD_MXq59-furUc4ji5HJMwKB31HV9IPtnPX41POcUdmIY2VDZommX8B0ktl-xXzpwb4gs0clSrEYGpe9a4LvPN3BTUFjsvYb-Q6DQlMItjQMj-f2MkOxGkmVrXyM0CL__dWW2t-iOedfN9CanYkhkseyELA9SFD6iUyGbfs721_TDrFOH-xM0I-8P6Rvd7Ql6Zi56ozioQ4HOuKs3S",
    category: "Entrepreneurship & Education",
    duration: "4 Years",
    impactMetrics: [
      "Founded with 0 and expanded to serve over 150+ students locally.",
      "Maintained a 94% parent satisfaction rating.",
      "Attained 100% year-over-year growth in referral rates."
    ],
    challenges: [
      "Navigating early brand visibility constraints in highly competitive markets.",
      "Establishing structural workflows and content delivery templates on a bootstrapped budget.",
      "Managing academic support delivery across highly diverse student curriculums."
    ],
    solutions: [
      "Leveraged relationship-driven grassroot marketing and targeted localized seminars.",
      "Created structured lesson planners and progress-tracking frameworks for student cohorts.",
      "Built rigorous training mechanisms to onboard tutors to match the high tutoring benchmarks."
    ]
  },
  {
    id: "case-2",
    title: "Scaling Admissions to 110+ Students",
    description: "Designing and executing an admission strategy that exceeded targets and established new institutional benchmarks.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBANWqav-YQUMmAeWuFLvyt0Oj6-TrFGwtApsjzsuc9CEKzIHqbcPUBHslsveWbrHKcsd4-vx9kOeXmksnBLJIVXIZ3Mf4FtG9D581CRlt-ghsm-yL860fAVYX9gou-FiVExV-6cDMQigCrZOmonxd5QSAKRFrAfkJt0-Z0fGYQCWBhujJNiGQj643tqW5CPdchtRSLOVLuR5luTyyuCz3lyBRqRpG9v6MbCBAqhFcqOaM-NO34GkUiUsapCOE09wpQk8zHgy3vR-X9",
    category: "Funnel Management & Scaling",
    duration: "18 Months",
    impactMetrics: [
      "Shattered traditional admission targets by securing 110+ high-value enrollments.",
      "Decreased inquiry-to-enrollment duration by 22% through digital CRM funnel maps.",
      "Grew overall regional admissions pipeline by 40%."
    ],
    challenges: [
      "Stagnating response rates on historical legacy admissions leads databases.",
      "Ineffective hand-offs between digital marketing channels and lead conversion personnel.",
      "Parent skepticism regarding value-proposition comparison in a crowded geographic sector."
    ],
    solutions: [
      "Restructured the entire outreach funnel around conversational milestones and personalized consults.",
      "Developed a real-time tracking sheet with lead classification categories.",
      "Hosted high-impact interactive Parent Open House sessions to clarify curriculum and outcome values."
    ]
  },
  {
    id: "case-3",
    title: "Training High-Performing Teams",
    description: "Transforming operational culture through rigorous training programs that focus on empathy and conversion efficiency.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDnuNYn5qzpsWzyfVtteT0XhGKET9wCg23L6DGnNHchZ4jg_vrIm4EXlaf2kaKU3e2xRLfJJW1LKsChZLgon_8Ee6Uo3T-jg9ROvdwxeJlxiJBVNZZKENmvxiTljJMlUrOGNLcJ7_Q3QloGz6LoonoLDs6N3DhBXGTCLs8foFPJffmYuYKy3rp9jS_eV5BWbTHeAQqWlbJ-aT-ztGxaULeVcw0MhoH5SyBTr50dfAkgi3PCVwWafLu-4ECs2d94cgZLzytA4X-w6TWs",
    category: "Professional Training & Culture",
    duration: "Annual Program",
    impactMetrics: [
      "Uplifted average staff conversion ratios by 35% across cohorts.",
      "Achieved 100% staff alignment with new corporate brand voice standards.",
      "Reduced team onboarding cycle times from 6 weeks to 2.5 weeks."
    ],
    challenges: [
      "Siloed operational structures and varying levels of administrative communication skillsets.",
      "Lack of empathy-driven framing during initial inquiries, leading to cold parent sentiment.",
      "High administrative team fatigue resulting in dropped follow-up opportunities."
    ],
    solutions: [
      "Curated a specialized Soft-Skills and Conversational Mastery training playbook.",
      "Conducted weekly live simulation-based roleplays focusing on handling complex objections.",
      "Implemented a peer feedback loops system and positive milestone recognition events."
    ]
  },
  {
    id: "case-4",
    title: "Converting Inquiries into Enrollments",
    description: "Mastering the art of follow-ups and parent relations to turn curiosity into commitment and revenue.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuARYCe6Ol9f9D9HUegMD3sgR2w0YqzH7XVDpMRmWTQtm9ffno8DgAOonx46VDl_hxEHGSgbFmqvUdmASDKh5giCQU8WgYD3QaL3ZtcUhZO1R8c3Q3LlSyI6eC4NxEXBxuosxWLqPGzhZXqhukpZKrEBAqhKmH1kB5Lk9XJHN2o2PausLpi4GCR5bb5SoE92Yk11hVdCllY0V7MfcSFk9pB97vRsLHpHKuekNiC8j3nfUnCC66Bjo2mQIlD7P3Y6MxmmyyA4iKXJOCLL",
    category: "Lead Conversion Strategy",
    duration: "Continuous",
    impactMetrics: [
      "Maintained a stellar 4.9/5 satisfaction index on customer support interaction metrics.",
      "Boosted conversion from warm inquiry to paid enrollment by 28%.",
      "Reclaimed lost prospects with a 15% conversion on dead leads."
    ],
    challenges: [
      "Ineffective tracking of multi-touch contact attempts on individual parent profiles.",
      "High volume of cold walk-ins and phone calls that ended without contact collection.",
      "Absence of systematic re-engagement strategies during student vacation/term intervals."
    ],
    solutions: [
      "Enacted a '3-Touch' follow-up rule (Phone, WhatsApp, structured Email) spanning 72 hours.",
      "Designed a highly intuitive, welcoming digital Check-In Tablet setup at the main office desk.",
      "Created nurturing email newsletter content showcasing student milestones and event photos."
    ]
  }
];
