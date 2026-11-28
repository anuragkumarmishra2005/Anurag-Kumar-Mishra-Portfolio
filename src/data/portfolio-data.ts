export interface StatItem {
  value: number;
  suffix: string;
  label: string;
  sublabel: string;
}

export interface DisciplineItem {
  id: "build" | "learn" | "solve";
  label: string;
  tag: string;
  headline: string;
  description: string;
  highlights: string[];
}

export interface ProjectItem {
  id: string;
  number: string;
  category: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  tech: string[];
  githubUrl?: string;
  liveUrl?: string;
  image?: string;
  accentLabel: string;
  metrics?: { label: string; value: string }[];
}

export interface MoreProjectItem {
  number: string;
  category: string;
  title: string;
  description: string;
  tech: string[];
  githubUrl?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  type: string;
  summary: string;
  bullets: string[];
  highlights: string[];
}

export interface ProcessStep {
  id: string;
  step: string;
  eyebrow: string;
  title: string;
  summary: string;
  details: string[];
  deliverables: string[];
}

export interface SkillGroup {
  category: string;
  description: string;
  items: string[];
}

export interface AchievementItem {
  title: string;
  issuer: string;
  date: string;
  type: "certification" | "hackathon" | "coding";
  description: string;
}

export interface ProfileCardItem {
  name: string;
  handle: string;
  url: string;
  tagline: string;
  badge: string;
}

export const portfolioData = {
  seo: {
    title: "Anurag Kumar Mishra | Developer, AI/ML Builder & Problem Solver",
    description:
      "Personal portfolio of Anurag Kumar Mishra — BCA student at K.R. Mangalam University, full-stack developer, AI/ML builder, and IoT engineer based in New Delhi, India.",
    siteUrl: "https://anurag-mishra-portfolio.vercel.app",
    ogImageAlt: "Anurag Kumar Mishra — Developer, AI/ML Builder & Problem Solver",
  },
  personal: {
    firstName: "Anurag",
    lastName: "Mishra",
    fullName: "Anurag Kumar Mishra",
    location: "New Delhi, India",
    email: "anuragkumarmishra414@gmail.com",
    phone: "+91 7827349893",
    university: "K.R. Mangalam University",
    degree: "Bachelor of Computer Applications (BCA)",
    degreePeriod: "2024 – 2027",
    universityLocation: "Gurugram, Haryana, India",
    sgpaProgression: [
      { sem: "Sem 1", sgpa: "7.75" },
      { sem: "Sem 2", sgpa: "8.39" },
      { sem: "Sem 4", sgpa: "8.67" },
    ],
  },
  socials: {
    github: "https://github.com/anuragkumarmishra2005",
    githubHandle: "anuragkumarmishra2005",
    linkedin: "https://linkedin.com/in/anurag-mishra-7b0b01276",
    leetcode: "https://leetcode.com/u/Anurag_Kumar_Mishra/",
    leetcodeHandle: "Anurag_Kumar_Mishra",
    geeksforgeeks: "https://geeksforgeeks.org/user/anuragkumarm9b5",
    gfgHandle: "anuragkumarm9b5",
  },
  navLinks: [
    { label: "Work", href: "#work" },
    { label: "About", href: "#about" },
    { label: "Experience", href: "#experience" },
    { label: "Skills", href: "#skills" },
  ],
  hero: {
    eyebrow: "DEVELOPER. PROBLEM SOLVER. BUILDER.",
    locationTag: "BASED IN INDIA",
    kicker: "AN EDITORIAL PERSPECTIVE ON ENGINEERING & AI",
    tagline: "I build full-stack apps, ML tools and smart IoT systems.",
    primaryCta: "Explore my work",
    secondaryCta: "Start a conversation",
    sideNote: ["01 / PRESENCE", "FULL-STACK", "AI & ML", "IOT SYSTEMS"],
    stats: [
      {
        value: 3,
        suffix: "+",
        label: "Projects Shipped",
        sublabel: "Desktop POS, ML pipelines & AI chat apps",
      },
      {
        value: 5,
        suffix: "+",
        label: "Sensor Modules Integrated",
        sublabel: "In an IoT livestock telemetry collar",
      },
      {
        value: 100,
        suffix: "+",
        label: "Animals Monitored Simultaneously",
        sublabel: "Sub-2s latency Bluetooth & GPS tracking",
      },
    ] as StatItem[],
  },
  marqueeItems: [
    "FULL-STACK DEVELOPMENT",
    "MACHINE LEARNING",
    "IOT & ROBOTICS",
    "PYTHON & SQL",
    "REACT & TYPESCRIPT",
    "TAURI V2 & RUST",
    "FLASK & SCIKIT-LEARN",
    "DATA STRUCTURES & ALGORITHMS",
  ],
  about: {
    sectionNumber: "01 / THE PERSON BEHIND THE WORK",
    sectionTag: "A CONNECTED PERSPECTIVE",
    titlePrefix: "Code is the starting point.",
    titleItalic: "Solutions are the point.",
    lead: "AI-focused BCA student turning algorithms, models, and hardware into software people can rely on.",
    paragraphs: [
      "Currently pursuing my Bachelor of Computer Applications at K.R. Mangalam University in Gurugram (2024 – 2027), I focus on building systems that bridge clean engineering with tangible real-world outcomes—with an academic trajectory climbing steadily from 7.75 to 8.67 SGPA.",
      "With a strong foundation in Python, C++, and SQL, I sharpen my algorithmic thinking daily on LeetCode and GeeksforGeeks while shipping full-stack web apps, offline-first desktop platforms, and predictive ML pipelines. Across hands-on internships at Averix Global Tech and Rotors, I have architected backend APIs and engineered IoT robotics hardware from prototype to leadership demos.",
    ],
    identityNotes: [
      "SYSTEMS THINKING.",
      "ALGORITHMIC DISCIPLINE.",
      "BUILDER'S AMBITION.",
    ],
    disciplines: [
      {
        id: "build",
        label: "Build",
        tag: "STRUCTURE",
        headline: "Give an idea structure.",
        description:
          "From offline-first Tauri desktop apps and Flask REST backends to sleek React 19 interfaces—turning ambiguous requirements into responsive, production-ready software.",
        highlights: ["Full-Stack Web & Desktop", "RESTful APIs", "Clean UI Architecture"],
      },
      {
        id: "learn",
        label: "Learn",
        tag: "INTELLIGENCE",
        headline: "Extract signal from data.",
        description:
          "Training, benchmarking, and deploying machine learning models—from Random Forest risk classifiers (0.81 R²) to streaming LLM assistants powered by Groq Llama 3.1.",
        highlights: ["Scikit-learn & Pandas", "LLM Streaming (SSE)", "Feature Importance & EDA"],
      },
      {
        id: "solve",
        label: "Solve",
        tag: "PRECISION",
        headline: "Engineer under real constraints.",
        description:
          "Whether optimizing SQL queries, tackling daily DSA problems on LeetCode, or transmitting 5+ IoT sensor streams under 2-second latency—every constraint sharpens the design.",
        highlights: ["DSA & Competitive Coding", "IoT & Microcontrollers", "Database Optimization"],
      },
    ] as DisciplineItem[],
  },
  work: {
    sectionNumber: "02 / SELECTED WORK",
    sectionTag: "DESIGNED. ENGINEERED. SHIPPED.",
    titlePrefix: "Ideas are a start.",
    titleItalic: "This is the work.",
    subtitle:
      "From offline-first desktop POS platforms and predictive ML dashboards to real-time streaming AI assistants.",
    featured: [
      {
        id: "retailforge",
        number: "01",
        category: "DESKTOP SYSTEM & AI",
        title: "RetailForge",
        subtitle: "Smart Retail POS & Business Management System",
        description:
          "An offline-first desktop Point of Sale application engineered for Indian retail shops—unifying fast billing, inventory management, customer loyalty tracking, and sales analytics with AI-powered stocking recommendations.",
        highlights: [
          "Offline-first architecture built on Tauri v2 (Rust) and React 19",
          "Local SQLite storage for zero-latency transactions and reliable data integrity",
          "AI-powered recommendations supporting smarter stocking and sales decisions",
        ],
        tech: ["Tauri v2", "Rust", "React 19", "TypeScript", "SQLite"],
        githubUrl: "https://github.com/anuragkumarmishra2005",
        accentLabel: "OFFLINE-FIRST POS",
        metrics: [
          { label: "Architecture", value: "Tauri v2 + Rust" },
          { label: "Storage", value: "Local SQLite" },
        ],
      },
      {
        id: "sparkai",
        number: "02",
        category: "MACHINE LEARNING & WEB APP",
        title: "SparkAI",
        subtitle: "Student Performance Prediction System",
        description:
          "A role-based Flask machine learning web application that predicts end-term scores and classifies student academic risk tiers using Random Forest models, complete with interactive analytics, CSV bulk uploads, an academic chatbot, and automated PDF reports.",
        highlights: [
          "Achieved 0.81 R² score prediction and 85.7% risk-tier classification accuracy",
          "Interactive Chart.js analytics dashboards with CSV bulk upload pipelines",
          "Integrated academic chatbot and automated PDF reporting via ReportLab",
        ],
        tech: ["Python", "Flask", "Scikit-learn", "SQLite", "ReportLab", "Chart.js", "Gunicorn"],
        githubUrl: "https://github.com/anuragkumarmishra2005/Student-Performance-Prediction",
        image: "/images/projects/sparkai.png",
        accentLabel: "RANDOM FOREST ML",
        metrics: [
          { label: "R² Score", value: "0.81" },
          { label: "Classification", value: "85.7% Acc" },
        ],
      },
      {
        id: "chat-buddy-ai",
        number: "03",
        category: "GENERATIVE AI & FRONTEND",
        title: "Chat Buddy AI",
        subtitle: "Ultra-Fast Streaming AI Chatbot Application",
        description:
          "A sleek, ChatGPT-style conversational web application powered by Groq API (Llama 3.1) using Server-Sent Events (SSE) for near-instant streaming responses, complete with rich Markdown, syntax-highlighted code blocks, and LaTeX math rendering.",
        highlights: [
          "Real-time SSE streaming inference with Groq API (Llama 3.1)",
          "Zero-backend localStorage persistence for chat history and API keys",
          "Rich formatted AI responses using react-markdown and KaTeX equations",
        ],
        tech: ["React 18", "TypeScript", "Vite", "Groq API", "Tailwind CSS", "Framer Motion", "KaTeX"],
        githubUrl: "https://github.com/anuragkumarmishra2005/Ai-Chatbot",
        image: "/images/projects/chat-buddy-ai.png",
        accentLabel: "SSE STREAMING",
        metrics: [
          { label: "Model", value: "Llama 3.1" },
          { label: "Persistence", value: "localStorage" },
        ],
      },
    ] as ProjectItem[],
    moreProjects: [
      {
        number: "04",
        category: "ML DASHBOARD & EDA",
        title: "Student Performance Prediction App (Streamlit)",
        description:
          "Interactive Streamlit analytics dashboard comparing Logistic Regression, Random Forest, and Decision Tree models with missing-value preprocessing, feature importance visuals, and instant grade prediction.",
        tech: ["Python", "scikit-learn", "pandas", "Streamlit"],
        githubUrl: "https://github.com/anuragkumarmishra2005",
      },
      {
        number: "05",
        category: "FULL-STACK WEB AUDIO",
        title: "Music Streaming App (Spotify-Inspired)",
        description:
          "Responsive music platform featuring sidebar navigation, persistent player bar (play/pause, seek, volume, next/prev), playlist management, Flask REST backend with MySQL, authentication, and artist search.",
        tech: ["Python", "Flask", "MySQL", "JavaScript", "HTML/CSS"],
        githubUrl: "https://github.com/anuragkumarmishra2005",
      },
      {
        number: "06",
        category: "IOT HARDWARE & TELEMETRY (ROTORS)",
        title: "Smart IoT Livestock Collar",
        description:
          "Smart IoT-enabled livestock collar monitoring temperature, heart rate, and GPS location for 100+ animals simultaneously with continuous data logging and under 2-second Bluetooth latency.",
        tech: ["5+ Sensors", "2 Microcontrollers", "Bluetooth", "GPS"],
      },
    ] as MoreProjectItem[],
  },
  experience: {
    sectionNumber: "03 / EXPERIENCE",
    sectionTag: "PRODUCTION & HARDWARE",
    titlePrefix: "From codebases",
    titleItalic: "to field deployments.",
    items: [
      {
        id: "averix",
        role: "Backend Developer Intern",
        company: "Averix Global Tech",
        location: "Aya Nagar, New Delhi",
        period: "June 2026 – July 2026",
        type: "Software Engineering",
        summary:
          "Engineered scalable backend services, RESTful APIs, and database optimizations in collaboration with frontend teams.",
        bullets: [
          "Developed and maintained RESTful APIs and backend services; implemented server-side logic and third-party API integrations.",
          "Managed relational databases, optimized complex queries, and improved overall application performance through systematic debugging.",
          "Collaborated closely with frontend developers to deliver reliable, end-to-end product features.",
        ],
        highlights: ["RESTful APIs", "Database Optimization", "Server-Side Logic", "Debugging"],
      },
      {
        id: "rotors",
        role: "Robotics Engineering Intern",
        company: "Rotors",
        location: "Delhi, India",
        period: "June 2025 – July 2025",
        type: "IoT & Embedded Systems",
        summary:
          "Architected a smart IoT-enabled livestock health collar integrating multi-sensor telemetry and low-latency wireless communication.",
        bullets: [
          "Designed a smart IoT-enabled livestock collar monitoring health metrics (temperature, heart rate) and GPS location for 100+ animals simultaneously with continuous data logging.",
          "Integrated 5+ sensor modules, 2 microcontrollers, and Bluetooth communication systems achieving real-time data transmission with under 2-second latency across field conditions.",
          "Collaborated with a 4-member multidisciplinary team to prototype, field-test, and present the fully functional device to company leadership.",
        ],
        highlights: ["100+ Animals Tracked", "5+ Sensor Modules", "2 Microcontrollers", "<2s Bluetooth Latency"],
      },
    ] as ExperienceItem[],
  },
  process: {
    sectionNumber: "04 / HOW I WORK",
    sectionTag: "DEPTH MEETS CLARITY",
    titlePrefix: "How I work.",
    titleItalic: "From idea to impact.",
    subtitle: "A structured approach to turning complex problems into resilient systems.",
    steps: [
      {
        id: "understand",
        step: "01",
        eyebrow: "DISCOVERY & ARCHITECTURE",
        title: "Understand the need",
        summary:
          "Every strong system starts by isolating the real constraint—whether it is offline reliability for a retail shop, predictive accuracy on messy student data, or sub-2-second sensor telemetry in the field.",
        details: [
          "Decompose user workflows, data schemas, and edge cases before writing production code.",
          "Evaluate trade-offs between model accuracy, query latency, and hardware limitations.",
        ],
        deliverables: ["Data Flow Modeling", "System Constraints", "Algorithm Selection"],
      },
      {
        id: "shape",
        step: "02",
        eyebrow: "EXPERIENCE & DESIGN",
        title: "Shape the experience",
        summary:
          "Complexity should never feel complicated to the end user. I design clean, intuitive interfaces and predictable APIs where insights, controls, and feedback feel immediate.",
        details: [
          "Pair editorial visual hierarchy with responsive layouts and zero-friction navigation.",
          "Ensure data visualizations, markdown/LaTeX streams, and dashboards remain crisp and readable.",
        ],
        deliverables: ["Responsive UI/UX", "Interactive Dashboards", "REST Contract Design"],
      },
      {
        id: "build",
        step: "03",
        eyebrow: "ENGINEERING & DELIVERY",
        title: "Build the product",
        summary:
          "Clean, modular, and testable code built to ship. From Python ML pipelines and Flask/SQLite backends to Tauri desktop binaries and React TypeScript frontends.",
        details: [
          "Benchmark models objectively (R², accuracy, feature importance) and optimize database queries.",
          "Field-test hardware/software integrations and deliver documented, maintainable repositories.",
        ],
        deliverables: ["Production Code", "Model Benchmarking", "End-to-End Testing"],
      },
    ] as ProcessStep[],
  },
  skills: {
    sectionNumber: "05 / TECHNICAL ARSENAL",
    sectionTag: "TOOLS OF THE CRAFT",
    titlePrefix: "Skills &",
    titleItalic: "capabilities.",
    groups: [
      {
        category: "Languages",
        description: "Core programming and querying foundations",
        items: ["Python", "C++", "SQL", "HTML", "CSS"],
      },
      {
        category: "Frameworks & Libraries",
        description: "Web, data processing, and machine learning ecosystems",
        items: ["Flask", "pandas", "NumPy", "scikit-learn", "Streamlit"],
      },
      {
        category: "Tools & Platforms",
        description: "Databases, version control, and development environments",
        items: ["Git", "GitHub", "MySQL", "Jupyter Notebook", "VS Code"],
      },
      {
        category: "Concepts",
        description: "Computer science and engineering fundamentals",
        items: [
          "OOP",
          "DSA Fundamentals",
          "REST APIs",
          "Machine Learning (Beginner)",
          "Web Development",
          "Problem Solving",
        ],
      },
      {
        category: "Soft Skills",
        description: "Collaboration, leadership, and problem-solving mindset",
        items: [
          "Communication",
          "Teamwork",
          "Problem-Solving",
          "Adaptability",
          "Analytical Thinking",
          "Self-Learning",
        ],
      },
    ] as SkillGroup[],
  },
  achievements: {
    sectionNumber: "06 / CREDENTIALS & PROFILES",
    sectionTag: "CONSISTENCY IN PRACTICE",
    titlePrefix: "Verified skills.",
    titleItalic: "Public proof.",
    items: [
      {
        title: "Data Analysis with Python",
        issuer: "IBM · Cognitive Class (IBM Developer Skills Network)",
        date: "Oct 2024",
        type: "certification",
        description: "Data wrangling, exploratory data analysis, and statistical modeling using Python libraries.",
      },
      {
        title: "Data Visualization with Python",
        issuer: "IBM · Cognitive Class (IBM Developer Skills Network)",
        date: "May 2025",
        type: "certification",
        description: "Designing clear, interpretable visual narratives and analytical charts from structured datasets.",
      },
      {
        title: "Smart India Hackathon (SIH) Participant",
        issuer: "National Level Innovation Challenge",
        date: "Team Collaboration",
        type: "hackathon",
        description: "Collaborated in a multidisciplinary team to architect and pitch a technology-driven solution under strict hackathon timelines.",
      },
    ] as AchievementItem[],
    profiles: [
      {
        name: "GitHub",
        handle: "@anuragkumarmishra2005",
        url: "https://github.com/anuragkumarmishra2005",
        tagline: "Open-source repositories, full-stack builds & ML experiments",
        badge: "Code & Builds",
      },
      {
        name: "LeetCode",
        handle: "Anurag_Kumar_Mishra",
        url: "https://leetcode.com/u/Anurag_Kumar_Mishra/",
        tagline: "Daily Data Structures & Algorithms problem-solving practice",
        badge: "Daily DSA",
      },
      {
        name: "GeeksforGeeks",
        handle: "anuragkumarm9b5",
        url: "https://geeksforgeeks.org/user/anuragkumarm9b5",
        tagline: "Algorithmic challenges, core CS concepts & coding practice",
        badge: "Algorithms",
      },
    ] as ProfileCardItem[],
  },
  contact: {
    sectionNumber: "07 / GET IN TOUCH",
    titlePrefix: "Something great",
    titleItalic: "starts with a hello.",
    subtitle:
      "Open to AI/ML Engineer internships, software development roles, and ambitious collaborations. Let's build something meaningful.",
    ctaEmail: "Send an email",
    ctaLinkedIn: "Connect on LinkedIn",
  },
};
