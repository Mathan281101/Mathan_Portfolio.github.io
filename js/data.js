/**
 * Single source of truth for Mathan M's Portfolio.
 * Pure ES6+ module.
 */

export const PROFILE = {
  name: "Mathan M",
  role: "Frontend Developer",
  email: "Mathan281101@gmail.com",
  phone: "+91 96261 32321",
  linkedin: "https://linkedin.com/in/mathan-m-658513220",
  github: "https://github.com/Mathan281101",
  resumePath: "./Mathan_M_Frontend_Developer.pdf"
};

export const SKILL_CARDS = [
  {
    title: "React.js & State",
    subtitle: "Redux Toolkit, Context API, TanStack Query, MUI, Tailwind",
    level: 0.95,
    percent: "95%",
    accent: "yellow",
    icon: "react"
  },
  {
    title: "Angular & Enterprise UI",
    subtitle: "Angular, TypeScript, DevExtreme, RxJS, Modular Architecture",
    level: 0.9,
    percent: "90%",
    accent: "purple",
    icon: "angular"
  },
  {
    title: "React Native & Ionic",
    subtitle: "Cross-Platform Android/iOS, Google Play Production Releases",
    level: 0.9,
    percent: "90%",
    accent: "yellow",
    icon: "mobile"
  },
  {
    title: "Node, Express & Supabase",
    subtitle: "REST APIs, PostgreSQL, Row-Level Security, Auth & Export",
    level: 0.8,
    percent: "80%",
    accent: "purple",
    icon: "backend"
  }
];

export const TOOLS_AND_LANGUAGES = [
  "TypeScript",
  "JavaScript (ES6+)",
  "HTML5",
  "CSS3",
  "MUI",
  "Tailwind CSS",
  "Bootstrap",
  "PostgreSQL",
  "SQL",
  "REST APIs",
  "Axios",
  "Git",
  "GitHub",
  "Vercel",
  "Render",
  "Postman",
  "JIRA",
  "Android Studio"
];

export const PERSONAL_PROJECTS = [
  {
    id: "valam-web",
    title: "Valam — Expense Tracker (Web App)",
    category: "Web",
    image: "./image/valam_image/web_home.png",
    summary:
      "Full-stack personal finance web app hosted on Vercel with Express.js REST APIs, Supabase (PostgreSQL), analytics charts, budget limits, and CSV/PDF export.",
    stack: ["React", "Tailwind CSS", "Express.js", "Supabase (PostgreSQL)"],
    actions: [
      {
        label: "Live Demo",
        url: "https://valam-client.vercel.app/",
        download: false,
        variant: "yellow"
      }
    ]
  },
  {
    id: "valam-mobile",
    title: "Valam — Expense Tracker (Mobile App)",
    category: "Mobile",
    image: "./image/valam_image/mobile_home.png",
    summary:
      "Angular + Ionic mobile app connected directly to Supabase with strict user-wise data separation, recurring transactions, and date-range reports.",
    stack: ["Angular", "Ionic", "Supabase (PostgreSQL)"],
    actions: [
      {
        label: "Download APK",
        url: "https://github.com/Mathan281101/Mathan_Portfolio.github.io/releases/download/v1.0/app-debug.apk",
        download: true,
        variant: "purple"
      }
    ]
  }
];

export const OFFICE_PROJECTS = [
  {
    id: "ess-web",
    title: "ESS Enterprise Web Portals",
    company: "BotRecruits",
    category: "Enterprise Web",
    stack: ["Angular", "TypeScript", "DevExtreme", "REST APIs"],
    highlights: [
      "Enhanced ESS Core & ESS Client enterprise web portals using Angular, TypeScript, and DevExtreme data grids.",
      "Built reusable components and resolved UI and functional defects across employee self-service workflows."
    ],
    links: [
      { label: "Visit Portal", url: "https://emp.staffinggo.in/#/login" }
    ]
  },
  {
    id: "ess-mobile",
    title: "ESS Mobile Application",
    company: "BotRecruits",
    category: "Mobile App",
    stack: ["Ionic", "Angular", "TypeScript", "REST APIs"],
    highlights: [
      "Improved UI/UX, mobile responsiveness, and component reliability for the cross-platform ESS Mobile App.",
      "Integrated REST APIs for seamless employee self-service features, live on Google Play."
    ],
    links: [
      { label: "Google Play", url: "https://play.google.com/store/apps/details?id=app.ess.id&hl=en_IN" }
    ]
  },
  {
    id: "staffingo",
    title: "StaffinGo Website",
    company: "BotRecruits",
    category: "Enterprise Web",
    stack: ["Angular", "TypeScript", "Responsive UI"],
    highlights: [
      "Delivered responsive UI updates and component maintenance across desktop, tablet, and mobile viewports.",
      "Resolved UI regressions and improved frontend rendering performance."
    ],
    links: [
      { label: "Visit Website", url: "https://staffinggo.in/" }
    ]
  },

  {
    id: "connectme",
    title: "ConnectMe Portals",
    company: "Skandavel WebTech",
    category: "Enterprise Web",
    stack: ["React.js", "Material UI (MUI)", "REST APIs"],
    highlights: [
      "Built Customer and Admin portals featuring modal-based steppers and conditional multi-step forms.",
      "Designed a reusable MUI component architecture with centralized REST API integration."
    ],
    links: []
  },
  {
    id: "neet-mcq",
    title: "NEET MCQ Exam App",
    company: "Skandavel WebTech",
    category: "Mobile App",
    stack: ["React Native", "REST APIs"],
    highlights: [
      "Developed cross-platform NEET exam preparation flows with real-time question delivery and result APIs.",
      "Built smooth mobile exam UI with responsive navigation and server synchronization."
    ],
    links: []
  },
  {
    id: "skewb-skandavel",
    title: "Skewb Works & Skandavel Digital",
    company: "Skandavel WebTech",
    category: "Web & Mobile",
    stack: ["React.js", "React Native", "MUI"],
    highlights: [
      "Resolved cross-platform UI bugs and improved mobile usability across React Native screens.",
      "Delivered pixel-accurate corporate web interfaces and REST API integrations."
    ],
    links: [
      { label: "Visit Website", url: "https://www.skandavelwebtech.com/" }
    ]
  }

];

export const EXPERIENCE = [
  {
    company: "BotRecruits",
    url: "http://www.botrecruits.com/",
    role: "Angular Developer, Level 1",
    period: "Mar 2026 – Present",
    location: "Bengaluru (On-site)"
  },
  {
    company: "Skandavel WebTech",
    url: "https://www.skandavelwebtech.com/",
    role: "Frontend & Mobile App Developer",
    period: "Dec 2023 – Feb 2026",
    location: "Tuticorin (Remote)"
  }
];


export const EDUCATION = {
  degree: "B.E. Computer Science",
  institution: "Sethu Institute of Technology",
  period: "2019 – 2023",
  cgpa: "8.031"
};
