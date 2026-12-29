export interface VisionPillar {
  number: string;
  title: string;
  summary: string;
  fullDetail: string;
  keyPoints: string[];
}

export interface PriorityItem {
  id: string;
  title: string;
  description: string;
  iconName: "briefcase" | "trees" | "graduation" | "compass" | "shield" | "users";
}

export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  location: string;
  role: string;
  avatar: string;
}

export interface EventItem {
  slug: string;
  title: string;
  date: string;
  time: string;
  location: string;
  district: "North Goa" | "South Goa";
  category: string;
  image: string;
  summary: string;
  agenda: string[];
}

export interface NewsItem {
  slug: string;
  category: string;
  title: string;
  date: string;
  readTime: string;
  image: string;
  excerpt: string;
  content: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface TimelineMilestone {
  year: string;
  role: string;
  description: string;
}

export interface TeamMember {
  name: string;
  role: string;
  region: string;
  bio: string;
}

export const SOCIAL_LINKS = {
  wikipedia: "https://en.wikipedia.org/wiki/Girish_Chodankar",
  x: "https://x.com/girishgoaINC",
  facebook: "https://www.facebook.com/GirishChodankarGoa/",
  instagram: "https://www.instagram.com/girishgoainc?jplx=MXM5MTQ2cXR2OHFqaw==",
  googleSearch:
    "https://www.google.com/search?q=girish+chodankar",
};

export const LEADER_PROFILE = {
  name: "Girish Chodankar",
  fullName: "Girish Raya Chodankar",
  title: "President, Goa Pradesh Congress Committee (INC)",
  secondaryTitle: "Permanent Invitee, Congress Working Committee (CWC)",
  party: "Indian National Congress",
  shortParty: "INC · Goa",
  officeAddress: "Congress House, Altinho, Panaji, Goa 403001",
  homeTown: "Gogol, Margao, South Goa",
  email: "office@girishchodankargoa.in",
  phone: "+91 (832) 222-4195",
  education: [
    "M.Com. (Business Management) — Goa University (1990)",
    "B.Ed. (Commerce) — Annamalai University, Tamil Nadu (1993)",
  ],
  formerProfession: "Higher Secondary School Teacher, Curchorem",
};

export const HERO_DATA = {
  eyebrow: "Goa Pradesh Congress Committee · Indian National Congress",
  headline: "A Steady Hand for Goa's Future",
  subheadline:
    "Standing up for Goan youth, protecting our land and ecological heritage, and restoring accountable governance across all 40 constituencies of Goa.",
  primaryCta: "Join the Movement",
  secondaryCta: "Our Vision",
  image: "/images/hero-bg.jpg",
};

export const QUOTE_DATA = {
  quote:
    "“Governance in Goa must work for every common household—protecting our youth, our land, and our democracy—not just the privileged few.”",
  author: "Girish Chodankar",
  context: "President, Goa Pradesh Congress Committee · INC",
};

export const VISION_PILLARS: VisionPillar[] = [
  {
    number: "01",
    title: "5,000 Annual Goan Jobs",
    summary:
      "Creating sustainable livelihoods for Goan youth, prioritizing local recruitment, and redirecting wasteful event spending into skills and enterprise.",
    fullDetail:
      "Goa's educated youth should not be forced to leave their homeland in search of dignified employment. Under a Congress administration, public funds will be channeled into genuine job creation, modern vocational hubs, and sustainable tourism & IT corridors built around Goan talent.",
    keyPoints: [
      "Annual commitment of 5,000 transparent, merit-based jobs for Goan youth",
      "Redirecting extravagant state event budgets into skill development and local startups",
      "Protecting livelihoods of taxi operators, shack owners, and traditional coastal communities",
    ],
  },
  {
    number: "02",
    title: "Land & Ecological Protection",
    summary:
      "Halting reckless land conversions across Goa and enforcing a citizen-led Regional Plan that safeguards villages, forests, and the Mhadei river.",
    fullDetail:
      "Goa's unique identity lives in its hills, fields, rivers, and village ecosystems. Chodankar has consistently challenged arbitrary land-use conversions and opaque PPP concessions, advocating for an enforceable Regional Plan centered on Goan communities.",
    keyPoints: [
      "Strict review and freeze on arbitrary conversion of agricultural and green zones",
      "Uncompromising legal and civic defense of Goa's Mhadei river waters",
      "Transparent public audits of major coastal and infrastructure concessions",
    ],
  },
  {
    number: "03",
    title: "Integrity & Anti-Defection",
    summary:
      "Restoring moral accountability to Goa's politics by empowering booth-level workers and honoring every citizen's democratic mandate.",
    fullDetail:
      "Having risen from a Comba booth president in 1990 to the Congress Working Committee and GPCC Presidency, Girish Chodankar champions grassroots democracy over backroom politics and defection.",
    keyPoints: [
      "Booth-committee empowerment across all 40 North and South Goa constituencies",
      "Strict candidate accountability and anti-defection commitments to voters",
      "Constructive opposition unity to protect Goa's secular and democratic fabric",
    ],
  },
];

export interface FloatingStatCard {
  id: string;
  value: number;
  suffix?: string;
  useCommas?: boolean;
  label: string;
  detail: string;
  to: string;
  side: "left" | "right";
}

export const FLOATING_AGENDA_CARDS: FloatingStatCard[] = [
  {
    id: "supporters",
    value: 32450,
    suffix: "+",
    useCommas: true,
    label: "Goan Supporters Enrolled",
    detail: "Households across North & South Goa backing accountable Congress governance.",
    to: "/donations",
    side: "left",
  },
  {
    id: "constituencies",
    value: 40,
    suffix: "",
    useCommas: false,
    label: "Assembly Constituencies",
    detail: "Active booth and block committees organized across every taluka of Goa.",
    to: "/about#timeline",
    side: "right",
  },
  {
    id: "jobs",
    value: 5000,
    suffix: "+",
    useCommas: true,
    label: "Annual Youth Jobs Pledge",
    detail: "Structured employment & skill-building roadmap for Goan youth.",
    to: "/agenda#priorities",
    side: "left",
  },
  {
    id: "volunteers",
    value: 1200,
    suffix: "+",
    useCommas: true,
    label: "Active Booth Volunteers",
    detail: "Youth Congress, NSUI, Mahila & grassroots karyakartas on the ground.",
    to: "/contact",
    side: "right",
  },
  {
    id: "legacy",
    value: 1989,
    suffix: "",
    useCommas: false,
    label: "Grassroots Service Since",
    detail: "From Comba ward booth president to GPCC President & CWC Invitee.",
    to: "/about",
    side: "left",
  },
  {
    id: "sabhas",
    value: 40,
    suffix: "+",
    useCommas: false,
    label: "Community Sabhas & Dialogues",
    detail: "Public town halls on Mhadei protection, Regional Plan & local livelihoods.",
    to: "/events",
    side: "right",
  },
];

export const STATS_DATA = [
  {
    value: "1989",
    label: "Grassroots Journey Since",
    sublabel: "From Comba booth president to GPCC & CWC",
  },
  {
    value: "40",
    label: "Assembly Constituencies",
    sublabel: "Active block & booth organization across Goa",
  },
  {
    value: "5,000+",
    label: "Annual Youth Jobs Pledge",
    sublabel: "Sustainable livelihoods for Goan families",
  },
];

export const PRIORITIES: PriorityItem[] = [
  {
    id: "jobs",
    title: "Youth & Employment",
    description:
      "A clear pledge of 5,000 annual jobs for Goan youth through transparent recruitment, local entrepreneurship grants, and skill academies.",
    iconName: "briefcase",
  },
  {
    id: "environment",
    title: "Land & Mhadei Defense",
    description:
      "Enacting a protective Regional Plan for Goa, halting indiscriminate land conversions, and safeguarding the Mhadei lifeline.",
    iconName: "trees",
  },
  {
    id: "education",
    title: "Education & Public Health",
    description:
      "As a former teacher, championing modernized public schools, commerce and tech training, and upgraded taluka health centres.",
    iconName: "graduation",
  },
  {
    id: "tourism",
    title: "Sustainable Goan Economy",
    description:
      "Supporting local tourism stakeholders, traditional fisherfolk, agriculture, and small businesses over crony mega-projects.",
    iconName: "compass",
  },
  {
    id: "integrity",
    title: "Anti-Defection & Transparency",
    description:
      "Standing firm against political horse-trading, demanding full transparency in PPP land deals and public procurement.",
    iconName: "shield",
  },
  {
    id: "harmony",
    title: "Social Justice & Harmony",
    description:
      "Protecting Goa's cherished communal harmony while empowering Bhandari, OBC, ST/SC, women, and coastal communities.",
    iconName: "users",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "voice-1",
    quote:
      "“Girish started right at the Comba booth level and has never lost touch with ordinary Goan families. When local communities raised concerns over land conversions, he stood with us on the ground.”",
    name: "Prakash Naik",
    location: "Margao, South Goa",
    role: "Small Business Owner & Civic Volunteer",
    avatar: "/images/girish-press-gpcc.jpg",
  },
  {
    id: "voice-2",
    quote:
      "“As a former teacher and Youth Congress leader, he genuinely listens to young Goans worried about jobs and migration. His 5,000-jobs roadmap gives our graduates real hope at home.”",
    name: "Rachel D'Souza",
    location: "Panaji, North Goa",
    role: "Postgraduate Student & Youth Organizer",
    avatar: "/images/girish-meeting-goa.jpg",
  },
  {
    id: "voice-3",
    quote:
      "“From his bicycle campaign across North Goa to leading the GPCC revival, Girish Chodankar represents grit, simplicity, and an unwavering Congress commitment to Goa's identity.”",
    name: "Sandeep Shirodkar",
    location: "Mapusa, Bardez",
    role: "Block Congress Organizer",
    avatar: "/images/girish-alliance-talks.jpg",
  },
];

export const INVOLVEMENT_TRACKS = [
  {
    title: "Booth & Block Organizing",
    description:
      "Strengthen Congress booth committees across Goa's 40 constituencies and connect directly with neighbors.",
  },
  {
    title: "Town Hall & Sabha Outreach",
    description:
      "Help coordinate public dialogues, citizen listening sessions, and community sabhas in North and South Goa.",
  },
  {
    title: "Digital & Social Advocacy",
    description:
      "Amplify Goa's key issues and official Congress updates alongside @girishgoaINC across X, Facebook, and Instagram.",
  },
  {
    title: "Youth & NSUI Mobilization",
    description:
      "Engage students, first-time voters, and young professionals in shaping Goa's employment and education agenda.",
  },
];

export const EVENTS: EventItem[] = [
  {
    slug: "goa-youth-jobs-town-hall-panaji",
    title: "Goa Youth & 5,000 Jobs Vision Town Hall",
    date: "JAN 18, 2027",
    time: "4:30 PM IST",
    location: "Azad Maidan, Panaji",
    district: "North Goa",
    category: "Town Hall",
    image: "/images/girish-meeting-goa.jpg",
    summary:
      "An open dialogue with young Goans, educators, and local entrepreneurs on merit-based recruitment, skill hubs, and sustainable employment.",
    agenda: [
      "Keynote address by GPCC President Girish Chodankar",
      "Open Q&A with Goa University students and job seekers",
      "Launch of Constituency Youth Employment Helpdesks",
    ],
  },
  {
    slug: "save-goa-land-mhadei-dialogue-margao",
    title: "Regional Plan & Mhadei Protection Sabha",
    date: "FEB 02, 2027",
    time: "5:00 PM IST",
    location: "Lohia Maidan, Margao",
    district: "South Goa",
    category: "Public Sabha",
    image: "/images/girish-alliance-talks.jpg",
    summary:
      "Community consultation bringing together villagers, environmental advocates, and Congress leadership to defend Goa's land and water heritage.",
    agenda: [
      "Presentation on protecting agricultural and green zones",
      "Status briefing on Mhadei river legal and civic actions",
      "Village-level Gram Sabha resolution workshops",
    ],
  },
  {
    slug: "north-goa-karyakarta-samelan-mapusa",
    title: "North Goa Booth Karyakarta Samelan",
    date: "FEB 16, 2027",
    time: "10:30 AM IST",
    location: "Mapusa Municipal Hall, Bardez",
    district: "North Goa",
    category: "Organization",
    image: "/images/girish-press-gpcc.jpg",
    summary:
      "Grassroots training and organizational review for block presidents, booth workers, Youth Congress, Mahila Congress, and NSUI teams.",
    agenda: [
      "Booth-level voter outreach & citizen grievance mapping",
      "Digital volunteer onboarding and rapid response cell",
      "Interactive strategy session with Girish Chodankar",
    ],
  },
];

export const NEWS_STORIES: NewsItem[] = [
  {
    slug: "girish-chodankar-gpcc-president-goa-congress-revival",
    category: "Organization",
    title: "Girish Chodankar Helms Goa Pradesh Congress Revival Across All 40 Seats",
    date: "May 29, 2026",
    readTime: "4 min read",
    image: "/images/girish-portrait.png",
    excerpt:
      "Re-appointed as GPCC President by the AICC, Chodankar brings three decades of grassroots Goan activism and national CWC leadership back to Congress House, Panaji.",
    content: [
      "Following pivotal national assignments as Permanent Invitee to the Congress Working Committee (CWC) and AICC In-Charge for Tamil Nadu, Puducherry, and four Northeastern states, Girish Raya Chodankar returned to lead the Goa Pradesh Congress Committee in May 2026.",
      "Addressing party workers at Congress House in Panaji, Chodankar emphasized rebuilding from the booth upwards—the very foundation where he began his own political journey in 1989 as booth president of Comba in Fatorda.",
      "His roadmap focuses on energizing Youth Congress, NSUI, and Mahila Congress units, uniting anti-defection democratic forces in Goa, and holding the ruling administration accountable on jobs, land conversions, and public infrastructure transparency.",
    ],
  },
  {
    slug: "congress-pledges-5000-annual-jobs-regional-plan-goa",
    category: "Goa Policy",
    title: "Congress Pledges 5,000 Annual Jobs & Strict Regional Plan to Protect Goan Land",
    date: "January 14, 2026",
    readTime: "5 min read",
    image: "/images/girish-alliance-talks.jpg",
    excerpt:
      "GPCC President outlines a people-first economic blueprint prioritizing sustainable youth livelihoods and halting indiscriminate conversion of Goa's green cover.",
    content: [
      "Speaking on Goa's pressing livelihood and ecological challenges, Girish Chodankar pledged that a Congress government will generate 5,000 structured jobs annually for Goan youth while cutting wasteful public event expenditure.",
      "Chodankar highlighted serious public concern over the large-scale conversion of green and agricultural land across Goa, committing to a transparent, community-vetted Regional Plan that protects village ecosystems and local heritage.",
      "He also called for full scrutiny of high-value PPP land concessions and reinforced the party's unwavering stance on safeguarding the Mhadei river basin for future generations of Goans.",
    ],
  },
  {
    slug: "from-comba-booth-worker-to-cwc-three-decades-of-service",
    category: "Biography",
    title: "From Comba Booth Worker & School Teacher to National Congress Leadership",
    date: "December 10, 2025",
    readTime: "6 min read",
    image: "/images/girish-congress-house.jpg",
    excerpt:
      "The story of how an M.Com., B.Ed. commerce teacher from Goa rose organically through NSUI, Youth Congress, and AICC ranks without losing his grassroots connect.",
    content: [
      "Before stepping onto the national political stage, Girish Chodankar taught commerce at a higher secondary school in Curchorem after earning his M.Com. from Goa University and B.Ed. from Annamalai University.",
      "Joining the Indian National Congress in 1989, he worked as a grassroots booth president in Comba, won election to the Margao Municipal Council in 1995, and led the Goa Pradesh Youth Congress Committee from 2000 to 2008.",
      "Whether leading the NSUI nationally, contesting tough battles in Panaji (2017) and North Goa (2019—where he rode a bicycle across districts to meet voters directly), or overseeing major state alliances for the AICC, his politics has remained rooted in accessibility and organizational discipline.",
    ],
  },
];

export const CAREER_TIMELINE: TimelineMilestone[] = [
  {
    year: "1989 – 1995",
    role: "Grassroots Entry & Margao Municipal Councillor",
    description:
      "Joined the Indian National Congress in 1989, served as Comba (Fatorda) booth president, and won election to the Margao Municipal Council in 1995.",
  },
  {
    year: "1998 – 2008",
    role: "President, Goa Pradesh Youth Congress Committee",
    description:
      "Led youth mobilization across Goa (General Secretary 1998, President 2000–2008), building strong student and booth-level networks.",
  },
  {
    year: "2011 – 2017",
    role: "AICC Secretary & NSUI National In-Charge",
    description:
      "Worked at the AICC Secretariat in New Delhi, appointed AICC Secretary (2013), strengthened NSUI nationwide, and contested the 2017 Panaji by-election.",
  },
  {
    year: "2018 – 2022",
    role: "President, Goa Pradesh Congress Committee (First Term)",
    description:
      "Led GPCC through challenging legislative battles, championed anti-defection accountability, and conducted a bicycle yatra during the 2019 North Goa Lok Sabha campaign.",
  },
  {
    year: "2023 – 2026",
    role: "CWC Permanent Invitee & AICC State In-Charge",
    description:
      "Elevated to the Congress Working Committee (2023); served as AICC In-Charge for Tripura, Sikkim, Manipur & Nagaland (2023–25) and Tamil Nadu & Puducherry (2025–26).",
  },
  {
    year: "May 2026 – Present",
    role: "President, Goa Pradesh Congress Committee (Incumbent)",
    description:
      "Re-appointed GPCC President to spearhead Goa Congress's organizational renewal, youth jobs pledge, and protection of Goa's land and Mhadei waters.",
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: "Girish Chodankar",
    role: "President, Goa Pradesh Congress Committee",
    region: "Panaji & Margao · State Leadership",
    bio: "CWC Permanent Invitee, former AICC Secretary & In-Charge for Tamil Nadu/Puducherry and Northeast states, leading Goa Congress from the grassroots.",
  },
  {
    name: "North Goa District Congress Committee",
    role: "District & Block Leadership",
    region: "Bardez · Tiswadi · Pernem · Bicholim · Sattari · Ponda",
    bio: "Coordinating constituency sabhas, coastal livelihood protection, and youth employment outreach across North Goa.",
  },
  {
    name: "South Goa District Congress Committee",
    role: "District & Block Leadership",
    region: "Salcete · Mormugao · Quepem · Sanguem · Canacona · Dharbandora",
    bio: "Defending village land rights, Mhadei ecosystems, and grassroots booth committees across South Goa.",
  },
  {
    name: "Goa Pradesh Youth Congress & NSUI",
    role: "Youth & Student Wings",
    region: "Pan-Goa Campuses & Talukas",
    bio: "Driving the 5,000 Annual Goan Jobs campaign, campus democracy, and digital citizen engagement.",
  },
];

export const FAQS: FaqItem[] = [
  {
    question: "How can I volunteer for Girish Chodankar & the Goa Congress movement?",
    answer:
      "Visit our Contact / Join page or attend any upcoming Town Hall in Panaji, Margao, or Mapusa. Volunteers can contribute to booth-level organizing, digital outreach, youth & NSUI initiatives, or community grievance drives.",
  },
  {
    question: "What are the top policy priorities for Goa under Girish Chodankar's leadership?",
    answer:
      "Our immediate priorities include generating 5,000 structured jobs annually for Goan youth, halting arbitrary land conversions via a protective Regional Plan, defending Goa's Mhadei river, strengthening public education and healthcare, and upholding strict anti-defection accountability.",
  },
  {
    question: "Where is the Goa Pradesh Congress Committee (GPCC) office located?",
    answer:
      "The GPCC headquarters is located at Congress House, Altinho, Panaji, Goa 403001. You can also submit constituency issues or request a meeting through our online contact form.",
  },
  {
    question: "How can I follow official updates from Girish Chodankar?",
    answer:
      "You can follow verified updates directly on X (@girishgoaINC), Facebook (GirishChodankarGoa), and Instagram (@girishgoainc), all linked in the Contact section and footer of this website.",
  },
  {
    question: "How does the movement support grassroots accountability across Goa's 40 constituencies?",
    answer:
      "Having started as a Comba booth president himself, Girish Chodankar prioritizes empowering local booth and block committees, transparent candidate selection, and regular public listening sabhas across both North and South Goa.",
  },
];
