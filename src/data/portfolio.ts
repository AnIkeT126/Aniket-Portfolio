import bnpLogo from "@/assets/logos/bnp-paribas.png.asset.json";
import deshawLogo from "@/assets/logos/deshaw.svg.asset.json";
import devrevLogo from "@/assets/logos/devrev.png.asset.json";
import iitdLogo from "@/assets/logos/iitd.png.asset.json";
import moodysLogo from "@/assets/logos/moodys.png.asset.json";

export const profile = {
  name: "Aniket Mishra",
  headline: "Software & Applied AI Engineer",
  subheadline:
    "Building high-reliability distributed backend systems and production LLM/RAG workflows at scale.",
  focus: ["Backend Engineering", "Forward Deployed Engineering", "Applied AI"],
  status: "Open to Opportunities • Immediate Joiner",
  email: "mishraaniket522@gmail.com",
  phone: "+91-7355707594",
  resume: "https://drive.google.com/file/d/1sDjgyfZxkKLUSQPEikQbZpp_p5g8U0zy/view?usp=drive_link",
  // Direct file link: downloads the PDF instead of opening Drive's viewer, which refuses to load inside frames.
  resumeDownload:
    "https://drive.usercontent.google.com/download?id=1sDjgyfZxkKLUSQPEikQbZpp_p5g8U0zy&export=download",
  github: "https://github.com/AnIkeT126",
  linkedin: "https://www.linkedin.com/in/aniket-mishra-125ab421b/",
  leetcode: "https://leetcode.com/u/AnIkeT126/",
} as const;

// Each number carries the work behind it and where it happened.
export const proof = [
  {
    value: "20T+",
    label: "Records audited",
    detail: "Architected a distributed Python, SQL and UNIX reconciliation pipeline spanning 6+ upstream systems to audit exchange data for quant readiness.",
    source: "D. E. Shaw",
  },
  {
    value: "75%",
    label: "Faster market-data turnaround",
    detail: "Compressed validation and delivery of quant-ready market data from 8 days to 2 without compromising accuracy.",
    source: "D. E. Shaw",
  },
  {
    value: "25+",
    label: "Zero-downtime migrations",
    detail: "Owned multi-source ingestion, automated parity checks and production rollout for exchange data migrations across Java 17, Kafka and Python services.",
    source: "D. E. Shaw",
  },
  {
    value: "400+",
    label: "Production environments automated",
    detail: "Built a self-verifying release and anomaly-detection framework that eliminated 92% of manual checks and saved 10+ engineering hours a week.",
    source: "D. E. Shaw",
  },
  {
    value: "80+",
    label: "LLM workflows in production",
    detail: "Shipped LangChain analytics pipelines with deterministic guardrails, cutting reporting turnaround by 65% at 99%+ accuracy.",
    source: "DevRev",
  },
  {
    value: "25%",
    label: "Client workflow efficiency gain",
    detail: "Built forward-deployed TypeScript and Go integrations connecting external client marketplaces to the core platform.",
    source: "DevRev",
  },
  {
    value: "9.68",
    label: "CGPA, Gold Medalist",
    detail: "Rank 1 in 7 of 8 semesters, B.Tech CSE (Cyber Security).",
    source: "Amrita",
  },
  {
    value: "3",
    label: "IEEE publications",
    detail: "Peer-reviewed papers in OCR (ICCCNT), botnet detection (InCACCT) and signal processing (NPSC).",
    source: "IEEE",
  },
] as const;

type Logo = { src: string; plate: "light" | "dark"; inset?: boolean };

const logos = {
  deshaw: { src: deshawLogo.url, plate: "dark" },
  devrev: { src: devrevLogo.url, plate: "light" },
  bnp: { src: bnpLogo.url, plate: "light" },
  moodys: { src: moodysLogo.url, plate: "light" },
  iitd: { src: iitdLogo.url, plate: "light", inset: true },
} satisfies Record<string, Logo>;

export type Role = {
  company: string;
  logo: Logo;
  role: string;
  kind: "Full-time" | "Internship";
  dates: string;
  location?: string;
  metrics: { value: string; label: string }[];
  bullets: string[];
  tags: string[];
};

const bnpBullets = [
  "Spearheaded enterprise Java 17 application engineering and SmartGWT workflow enhancements, optimizing performance to boost UI and API responsiveness by **30%**.",
  "Automated backend CLI execution pipelines inside the web GUI using Spring Boot and REST APIs, streamlining operational workflows and accelerating deployment cycles.",
];

const bnpTags = [
  "Java 17",
  "Spring Boot",
  "Spring Framework",
  "REST APIs",
  "Microservices",
  "Oracle SQL",
  "SmartGWT",
  "Enterprise Systems",
  "AWS",
  "Docker",
  "Linux/UNIX",
  "Git/GitHub",
  "CI/CD",
  "Claude",
  "Cursor AI",
];

// Bullets use **double asterisks** around the figures that should stand out.
export const experience: Role[] = [
  {
    company: "D. E. Shaw & Co.",
    logo: logos.deshaw,
    role: "Member Technical",
    kind: "Full-time",
    dates: "Aug 2025 – Dec 2026",
    location: "Hyderabad, India",
    metrics: [
      { value: "20T+", label: "exchange records audited" },
      { value: "75%", label: "faster turnaround" },
      { value: "92%", label: "less manual verification" },
      { value: "400+", label: "production environments" },
    ],
    bullets: [
      "Architected a distributed Python, SQL, and UNIX market data reconciliation pipeline across 6+ upstream systems, auditing **20T+ exchange records** for quant readiness and cutting end-to-end turnaround by **75% (8 days to 2)**.",
      "Owned multi-source data ingestion and quality verification for **25+ zero-downtime Exchange Data Migrations** across Java 17, Python, and Perl, delivering clean market feeds with strict reliability and parity checks, backed by automated regression and unit testing.",
      "Engineered an automated anomaly-detection and release observability framework across **400+ production environments**, reducing manual verification overhead by **92%** and recovering **10+ engineering hours weekly**.",
    ],
    tags: [
      "Python",
      "Java 17",
      "Spring Boot",
      "SQL",
      "Perl",
      "Shell Scripting",
      "UNIX",
      "Kafka",
      "Microservices",
      "Distributed Systems",
      "Data Reconciliation",
      "Observability",
      "Release Automation",
      "PyTest",
      "AWS",
      "Docker",
      "Kubernetes",
      "CI/CD",
      "Automation Testing",
      "Regression Testing",
      "Unit Testing",
      "Pandas",
      "NumPy",
      "Claude",
      "Cursor AI",
    ],
  },
  {
    company: "DevRev",
    logo: logos.devrev,
    role: "Applied AI Engineer",
    kind: "Full-time",
    dates: "Nov 2024 – Aug 2025",
    location: "Chennai, India",
    metrics: [
      { value: "80+", label: "LLM workflows in production" },
      { value: "65%", label: "faster reporting turnaround" },
      { value: "99%+", label: "forecasting accuracy held" },
      { value: "25%", label: "workflow efficiency gain" },
    ],
    bullets: [
      "Architected and shipped scalable **TypeScript and Go backend integrations** connecting external client marketplaces to the core platform — forward-deployed work that expanded platform capabilities and improved user workflow efficiency by **25%**.",
      "Designed applied AI data pipelines in TypeScript and Python, integrating marketplace signals with core APIs via **LLM workflows, and RAG**.",
      "Built **80+ production LLM-assisted data and analytics workflows and dashboards** using LangChain, cutting reporting turnaround by **65%** while holding **99%+ accuracy** across key forecasting metrics.",
      "Focused heavily on production reliability — diagnosing retrieval gaps, prompt drift, and validation edge cases with deterministic guardrails.",
    ],
    tags: [
      "Python",
      "TypeScript",
      "Go",
      "REST APIs",
      "LLMs",
      "RAG",
      "LangChain",
      "AI Workflows",
      "Prompt Engineering",
      "Claude",
      "Cursor AI",
      "Pandas",
      "CI/CD",
    ],
  },
  {
    company: "BNP Paribas",
    logo: logos.bnp,
    role: "Associate Software Engineer",
    kind: "Full-time",
    dates: "Jun 2024 – Oct 2024",
    location: "Chennai, India",
    metrics: [{ value: "30%", label: "UI & API responsiveness gain" }],
    bullets: bnpBullets,
    tags: bnpTags,
  },
  {
    company: "BNP Paribas",
    logo: logos.bnp,
    role: "Software Engineering Intern",
    kind: "Internship",
    dates: "Jan 2024 – Jun 2024",
    location: "Chennai, India",
    metrics: [
      { value: "PPO", label: "converted to full-time" },
      { value: "30%", label: "UI & API responsiveness gain" },
    ],
    bullets: [
      ...bnpBullets,
      "Converted the 6-month internship into a **full-time role (PPO)** on performance.",
    ],
    tags: bnpTags,
  },
  {
    company: "Moody’s Analytics",
    logo: logos.moodys,
    role: "Software Engineering Intern",
    kind: "Internship",
    dates: "Jun 2023 – Aug 2023",
    metrics: [
      { value: "70%", label: "better cash flow smoothing" },
      { value: "40+", label: "APIs optimized" },
    ],
    bullets: [
      "Selected for a competitive 2-month summer software engineering internship.",
      "Revitalized API infrastructure in Python, achieving a **70% enhancement in cash flow smoothing processes** by optimizing **40+ APIs**.",
      "Conducted extensive unit testing and debugging, ensuring seamless software deployment **ahead of schedule**.",
    ],
    tags: ["Python", "REST APIs", "Unit Testing", "Quality Assurance", "Product Development", "Business Requirements"],
  },
  {
    company: "IIT Delhi",
    logo: logos.iitd,
    role: "Research Intern",
    kind: "Internship",
    dates: "Jun 2022 – Aug 2022",
    location: "New Delhi, India",
    metrics: [
      { value: "88%", label: "power system efficiency gain" },
      { value: "4", label: "dynamic algorithms built" },
      { value: "Top 150", label: "undergraduates nationwide" },
      { value: "1", label: "IEEE paper published" },
    ],
    bullets: [
      "Selected among the **top 150 undergraduates nationwide** for a 2-month summer research program.",
      "Designed and implemented **four dynamic algorithms** to enhance power system efficiency by **88%** using Machine Learning and Deep Learning models.",
      "Integrated modal decomposition techniques layered with linearising methods like **ERA and Matrix Pencil** to estimate a dynamic non-linear system.",
      "Optimized computational efficiency by restructuring and enhancing the employed model, resulting in a **published research paper** at NPSC (IEEE), 2022.",
    ],
    tags: [
      "Quantitative Analytics",
      "Machine Learning",
      "Deep Learning",
      "Python",
      "C++",
      "Signal Processing",
      "Modal Decomposition",
      "ERA",
      "Matrix Pencil",
      "Research Methodology",
      "Literature Review",
      "Technical Writing",
      "Paper Publishing",
    ],
  },
];

export const projectFilters = ["All", "AI & LLM", "Backend", "Full-Stack", "Security"] as const;
export type ProjectFilter = (typeof projectFilters)[number];

export type Project = {
  name: string;
  tagline: string;
  description: string;
  highlights: string[];
  pipeline: string[];
  stack: string[];
  image?: string; // file in public/, e.g. "/projects/tracelens.png"
  categories: Exclude<ProjectFilter, "All">[];
  links: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    name: "Perp Desk",
    tagline: "Multi-agent perp DEX trading desk",
    description:
      "A paper-first perpetuals research desk: parallel analyst agents produce a typed order intent that must clear a deterministic risk gate and human approval before anything executes, with an append-only audit trail and an operator dashboard.",
    highlights: [
      "Three analysts run in parallel; bull/bear and crowding scores are **computed in code**, with model output schema-validated and given one repair attempt.",
      "Risk gate checks size, exposure, leverage, price band, freshness and kill switch, and **re-runs on approval**.",
      "Opt-in Hyperliquid testnet adapter limited to IOC orders under a **hard $15 cap**; mainnet is unconditionally locked.",
    ],
    pipeline: ["Analysts", "Judge", "Order intent", "Risk gate", "Operator approval", "Audit trail"],
    stack: ["Python", "FastAPI", "SQLAlchemy", "PostgreSQL", "Next.js", "TypeScript", "Ollama / OpenAI", "Docker Compose"],
    categories: ["AI & LLM", "Backend", "Full-Stack"],
    links: [{ label: "GitHub", href: "https://github.com/AnIkeT126/PERP-DESK" }],
  },
  {
    name: "TraceLens",
    tagline: "Change-impact engine for codebases",
    description:
      "Hybrid RAG plus static code analysis that answers “what breaks if I change X?” for Python, Java and Markdown repositories. Every claim carries a file path, line range and a citation that resolves to indexed source. Runs fully locally with no paid API key.",
    highlights: [
      "Extracts symbols and dependency edges with Python `ast` and tree-sitter-java; ambiguous references are stored as **unresolved, never guessed**.",
      "Hybrid retrieval fuses PostgreSQL full-text search and pgvector cosine search with **Reciprocal Rank Fusion**.",
      "Optional LLM gets five read-only tools and a hard tool-call budget, with **verified citations** and a deterministic fallback.",
    ],
    pipeline: ["Snapshot index", "Symbol graph", "Hybrid retrieval", "Impact traversal", "Cited report"],
    stack: ["Python", "FastAPI", "Pydantic v2", "PostgreSQL 16", "pgvector", "Sentence Transformers", "tree-sitter", "Typer", "pytest"],
    categories: ["AI & LLM", "Backend"],
    links: [{ label: "GitHub", href: "https://github.com/AnIkeT126/traceLens" }],
  },
  {
    name: "AmritaSpace",
    tagline: "CMS Enterprise with a Neural Engine OCR pipeline",
    description:
      "An in-house enterprise content management system for Amrita, boosting academic efficiency by **80%**. It centralises exam papers, answer keys, lab records and research papers across separate teacher and student verticals, with a Neural Engine OCR pipeline digitizing handwritten documents at **92% accuracy**.",
    highlights: [
      "Two-vertical CMS for teachers and students over one authorised content repository.",
      "OCR pipeline evaluated on **bidirectional LSTM** models, then layered over Cloud Vision API for multi-page PDFs.",
      "Semantic search across digitized documents.",
    ],
    pipeline: ["Upload", "OCR engine", "Digitized text", "Semantic search", "Teacher / student portals"],
    stack: ["TypeScript", "JavaScript", "Python", "BiLSTM", "Cloud Vision API", "OCR"],
    categories: ["AI & LLM", "Backend", "Full-Stack"],
    links: [
      { label: "GitHub", href: "https://github.com/AnIkeT126/AmritaSpace" },
      { label: "Front-end", href: "https://github.com/AnIkeT126/AmritaSpaceFront" },
      { label: "Back-end", href: "https://github.com/AnIkeT126/AmritaSpaceBack" },
      { label: "OCR engine", href: "https://github.com/AnIkeT126/OCR-Engine" },
    ],
  },
  {
    name: "Email Forensics Analysis",
    tagline: "Header forensics and spam classification",
    description:
      "A web application for email header metadata extraction, hop tracing, spam classification and forensic analysis. Paste raw headers and get the delivery path, per-hop delays and the origin country of each public relay.",
    highlights: [
      "Parses `Received` chains into an ordered hop trace with per-hop delay charts.",
      "Resolves public relay IPs to countries with GeoIP2.",
      "Companion spam classifier for message content.",
    ],
    pipeline: ["Raw headers", "Header parser", "Hop trace", "GeoIP lookup", "Spam classifier", "Report"],
    stack: ["Python", "Flask", "GeoIP2", "pygal", "HTML / CSS", "JavaScript"],
    categories: ["Security", "Backend", "Full-Stack"],
    links: [
      { label: "GitHub", href: "https://github.com/AnIkeT126/Email-Forensics" },
      { label: "Spam classifier", href: "https://github.com/AnIkeT126/EmailForensics2" },
    ],
  },
];

export const publications = [
  {
    title: "Deep Learning-Based Optical Character Recognition for Robust Real-World Conditions",
    venue: "ICCCNT",
    year: "2024",
    url: "https://ieeexplore.ieee.org/document/10726007",
    abstract:
      "This paper offers a comprehensive comparative analysis of Optical Character Recognition (OCR) techniques, spanning from traditional methods to advanced deep learning models such as Transformers, BERT, and Bi-LSTM. OCR serves as a pivotal tool for converting printed or handwritten text into digital formats, facilitating applications in document digitization and text analysis. Our analysis provides valuable insights into the strengths and weaknesses of each approach, thereby elucidating their practicality in real-world scenarios. In the domain of information retrieval, a novel approach entails leveraging bidirectional LSTM for semantic search, harnessing deep neural networks to comprehend textual content nuances beyond mere keyword matching. This study serves as an indispensable resource for researchers, practitioners, and developers interested in OCR technology, furnishing a comprehensive overview of OCR techniques and their applicability across various domains. Furthermore, we delve into the adaptation of Transformer models, including BERT, to the OCR domain, assessing their efficacy in handling diverse text types and discussing their potential to enhance OCR accuracy and robustness. We also explore ensemble techniques that amalgamate multiple OCR approaches to exploit their complementary strengths, thereby augmenting overall performance. Moreover, our exploration extends to emerging trends and future directions in OCR research, encompassing the integration of multimodal information and the exploration of self-supervised learning paradigms for OCR model training. These advancements hold significant promise for further elevating the accuracy, efficiency, and versatility of OCR systems across diverse domains.",
  },
  {
    title: "Data-Driven Approach to Identify a Flow-Based Botnet Host Using Deep Learning",
    venue: "InCACCT",
    year: "2023",
    url: "https://ieeexplore.ieee.org/document/10141698",
    abstract:
      "The internet’s technological advancements exposed the globe to its weaknesses as well. The risk of exploitation has also increased as a result of larger network cores cooperating to combat cyber threats, which continue to be a severe problem for the entire world. Recurrent Neural Networks (RNN)-based deep learning techniques have recently advanced to new levels in a variety of fields and applications. The risk of forged accounts is greater than ever thanks to increased network use and traffic. The challenge to identify a malicious host on the internet has always been a challenge from the development perspective. The job of binary classification to label a host as a botnet has not made any significant progress and thus still, the internet faces the issue of botnets taking over many active and important connections exploiting the network, controlling compromised hosts to spam other hosts on the network, launch DDoS attacks and more. This paper attempts to provide a novel approach for evolving the comprehensive framework for controlling botnet host prediction and uses them to handle real time cases. To attain greater recognition accuracy, we use Gated Recurrent Unit (GRU) as a hybrid Recurrent Neural Network (RNN) model. We take an evolving time series input from a network station for several days which depicts data flow i.e., count of connections from different devices recognized by their IPs, and these features are used from the IP flow to provide capability to recognize the host on a network as a potential threat. Threat detection of such botnets is important not only from the perspective of stopping them but also to find significant insights about the targeted attack to understand future trends and make the networks persistent against them.",
  },
  {
    title:
      "Adaptive Basis Technique Applied to Mode Extraction of Non-Stationary Low-Frequency Oscillations",
    venue: "NPSC",
    year: "2022",
    url: "https://ieeexplore.ieee.org/document/10069983",
    abstract:
      "Extraction and visualization of the temporal pattern of modal oscillations have been quite informative to the operators in the prediction, estimation, and model reduction of dynamical power systems patterns and parameters. This manuscript advocates several signal-processing techniques which rely on the adaptive basis for mode extraction of Low-Frequency Oscillations (LFOs) pertaining to the non-stationary frequency deviation signals. The paper provides a comparative assessment of the Variational Mode Decomposition (VMD), as the non-stationary signal processing technique, to Empirical Mode Decomposition (EMD) and Frequency partition-based Mode Extraction (FPBME) algorithms. Hilbert Spectral Analysis (HSA) is applied to the modal oscillations obtained from the above non-stationary techniques to visualize and characterize Instantaneous Energy (IE) and Instantaneous Frequency (IF) vs. Time plots. VMD the technique discussed in the paper has been applied to both conventional Kundur two-area system and mixed generation of Wind energy incorporated into Kundur two-area system with signals obtained from the PSSE environment.",
  },
] satisfies { title: string; venue: string; year: string; abstract: string; url: string }[];

export const skills = [
  {
    group: "Programming",
    items: ["C++", "Python", "Java 17", "Perl", "Shell Scripting", "TypeScript", "JavaScript", "PyTest", "React.js", "HTML", "CSS"],
  },
  {
    group: "Backend",
    items: ["Spring Boot", "REST APIs", "Microservices", "Oracle", "MySQL", "MongoDB", "NoSQL", "Node.js", "JUnit", "Mockito", "Jest", "Postman"],
  },
  {
    group: "Cloud & DevOps",
    items: ["AWS", "Docker", "Kubernetes (K8s)", "Kafka", "Linux/UNIX", "Git/GitHub", "CI/CD", "Automation Testing"],
  },
  {
    group: "AI & Data",
    items: ["LangChain", "LLMs", "AI Workflows/Skills", "Prompt Engineering", "Machine Learning", "Pandas", "NumPy", "Claude", "Cursor AI"],
  },
] as const;


export const education = {
  school: "Amrita Vishwa Vidyapeetham",
  degree: "B.Tech in Computer Science & Engineering (Cyber Security)",
  dates: "Oct 2020 – Jul 2024",
  stats: [
    { label: "CGPA", value: "9.68", note: "Highest SGPA 9.91" },
    {label: "Awarded", value: "Gold Medalist", note: "for top academic standing across the graduating batch"}
  ],
  earlier: [
    {
      school: "Central Board of Secondary Education\n(CBSE)",
      degree: "Intermediate (Class XII)",
      dates: "May 2019",
      stats: [
        { label: "Percentage", value: "94%", note: "95/100 in Physics, Chemistry & Mathematics" },
        { label: "Rank", value: "2nd", note: "Department Rank 2 among the graduating science class" },
      ],
    },
    {
      school: "Indian Certificate of Secondary Education\n(ICSE)",
      degree: "High School (Class X)",
      dates: "May 2017",
      stats: [
        { label: "Percentage", value: "92%", note: "" },
        { label: "Honor", value: "Top 2%", note: "Ranked in the top 2%ile of students" },
        
      ],
    },
  ],
} as const;

export const highlights = [
  { title: "Gold Medalist", detail: "Awarded the Undergraduate Gold Medal for securing top academic standing across the entire graduating batch (9.68 CGPA, Rank 1 in 7 of 8 semesters)." },
  { title: "Microsoft Cybersecurity Engage Mentee", detail: "Selected as a mentee in Microsoft’s flagship Cybersecurity Engage mentorship program." },
  { title: "Global Rank 7 (Top 0.07%)", detail: "Ranked among the top open-source contributors worldwide in GirlScript Summer of Code (2022)." },
  { title: "Hackathon Winner", detail: "Secured 1st place in the Ingenium ’23 Hackathon amongst 30+ teams." },
  { title: "Ideathon Winner", detail: "Secured 1st place in the Ingenium ’23 Ideathon amongst 80+ participants." },
  {title: "Runner Up",detail: "Secured 2nd place in the Congnizance Hackathon organized by Amrita Vishwa Vidyapeetham, being a solo member of the team."},
  {title: "Hack the North 2021 Mentor", detail: "Mentored a cohort of 12+ students in Hack the North 2021 organized by University of Waterloo, Canada."},
  { title: "IIT Delhi Research Intern", detail: "Selected among the top 150 undergraduates nationwide for a competitive 2-month summer research fellowship (2022)." },
  { title: "BNP Paribas PPO", detail: "Converted a 6-month Software Engineering internship into a full-time Associate Software Engineer offer based on performance." },
  
] as const;

