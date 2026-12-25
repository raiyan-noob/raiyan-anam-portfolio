import {
  FaReact,
  FaNodeJs,
  FaPython,
  FaGitAlt,
  FaDocker,
  FaFigma,
  FaHtml5,
  FaCss3Alt,
  FaDatabase,
  FaTerminal,
  FaTrophy,
  FaAward,
  FaChalkboardTeacher,
  FaLaptopCode,
  FaMobileAlt,
  FaServer,
  FaBug,
  FaRocket,
  FaGamepad,
  FaBook,
  FaNewspaper,
  FaDumbbell,
  FaShoppingCart,
  FaCertificate,
} from "react-icons/fa";
import {
  SiNextdotjs,
  SiTailwindcss,
  SiMongodb,
  SiExpress,
  SiTypescript,
  SiJavascript,
  SiFirebase,
  SiPostgresql,
  SiRedux,
  SiFramer,
  SiVercel,
  SiGithub,
  SiCplusplus,
  SiLeetcode,
  SiCodeforces,
  SiPrisma,
  SiDart,
} from "react-icons/si";

export const personalInfo = {
  name: "Raiyan Anam",
  handle: "anamraiyan",
  githubHandle: "raiyan-noob",
  designation: "Full Stack Developer & Competitive Programmer",
  tagline: "Engineering Scalable Web Apps & Solving Algorithmic Puzzles",
  heroDescription:
    "Passionate about building software that solves real-world problems. Computer Science & Engineering student at AUST with deep interest in Competitive Programming, Full-Stack Development, and AI/ML.",
  email: "anamraiyan@gmail.com",
  phone: "+880 1770-372491",
  whatsapp: "+880 1770-372491",
  location: "Dhaka, Bangladesh",
  resumeLink: "/Resume.pdf",
  profileImage: "/profile.jpeg",
  socialLinks: {
    github: "https://github.com/raiyan-noob",
    linkedin: "https://www.linkedin.com/in/anamraiyan/",
    codeforces: "https://codeforces.com/profile/anamraiyan",
    leetcode: "https://leetcode.com/anamraiyan",
    facebook: "https://www.facebook.com/profile.php?id=61570802732912",
  },
  cpStats: {
    handle: "anamraiyan",
    rating: 1315,
    maxRating: 1375,
    rank: "Pupil",
    problemsSolved: "600+",
  },
};

export const aboutMe = {
  description: [
    "Hey there! I'm Raiyan Anam. I'm a passionate Full Stack Software Developer and Competitive Programmer studying Computer Science & Engineering (CSE) at Ahsanullah University of Science and Technology (AUST) in Dhaka, Bangladesh.",
    "I love building applications that solve real-world problems. My primary web development stack revolves around Next.js, React 19, TypeScript, and the MERN stack (MongoDB, Express.js, React, Node.js), complemented by modern styling with Tailwind CSS and state management.",
    "On the algorithmic side, I am an active competitive programmer on Codeforces (Max Rating: 1375) and LeetCode. I solve problems primarily using C++, mastering Data Structure & Algorithms under contest time pressure.",
    "Beyond software engineering, I am an active sports enthusiast who has proudly represented my school, college, and university teams in cricket and football. I harbor a deep passion for Artificial Intelligence & Machine Learning (AI/ML), enjoy crafting creative visuals with Adobe Photoshop and Canva.",
  ],
  stats: [
    { label: "Problems Solved", value: "600+" },
    { label: "Projects Completed", value: "10+" },
    { label: "Codeforces Rating", value: "1375 Max" },
    { label: "Github Contributions", value: "300+" },
  ],
};

export const skills = {
  frontend: [
    {
      name: "React.js",
      proficiency: "Core Stack",
      icon: "FaReact",
      highlight: "Hooks, Context, Zustand, Server Actions",
    },
    {
      name: "Next.js",
      proficiency: "Core Stack",
      icon: "SiNextdotjs",
      highlight: "App Router, SSR/SSG, Turbopack, SEO",
    },
    {
      name: "JavaScript",
      proficiency: "Advanced",
      icon: "SiJavascript",
      highlight: "ES2024+, Async/Await, Closures, DOM",
    },
    {
      name: "TypeScript",
      proficiency: "Advanced",
      icon: "SiTypescript",
      highlight: "Strict Typing, Generics, Interfaces",
    },
    {
      name: "Tailwind CSS",
      proficiency: "Core Stack",
      icon: "SiTailwindcss",
      highlight: "Responsive Design, Tailwind v4, DaisyUI",
    },
    {
      name: "Dart",
      proficiency: "Proficient",
      icon: "SiDart",
      highlight: "Flutter & Mobile Apps, OOP, Asynchronous Code",
    },
    {
      name: "Flutter",
      proficiency: "Proficient",
      icon: "SiFlutter",
      highlight: "Cross-Platform Mobile Apps, Dart, State Management, Custom UI",
    },
    {
      name: "HTML5 & CSS3",
      proficiency: "Expert",
      icon: "FaHtml5",
      highlight: "Semantic Markup, Modern CSS, Flex/Grid",
    },
  ],
  backend: [
    {
      name: "Node.js",
      proficiency: "Core Stack",
      icon: "FaNodeJs",
      highlight: "Event-driven runtime, Streams, REST Architecture",
    },
    {
      name: "Express.js",
      proficiency: "Core Stack",
      icon: "SiExpress",
      highlight: "Middleware, Routing, JWT Auth, Security",
    },
    {
      name: "MongoDB",
      proficiency: "Advanced",
      icon: "SiMongodb",
      highlight: "Aggregation Pipelines, Mongoose, Indexing",
    },
    {
  name: "PostgreSQL",
  proficiency: "Intermediate",
  icon: "SiPostgresql",
  highlight: "SQL Queries, Joins, Indexing",
},
    {
      name: "Firebase",
      proficiency: "Proficient",
      icon: "SiFirebase",
      highlight: "Firestore, Realtime DB, Auth, Hosting",
    },
    {
      name: "Better Auth",
      proficiency: "Advanced",
      icon: "FaShieldAlt",
      highlight: "TypeScript-first Auth, Session Management, OAuth, Security",
    },
  ],
  problemSolving: [
    {
      name: "C++ (Competitive)",
      proficiency: "Competitive",
      icon: "SiCplusplus",
      highlight: "STL, Fast I/O, Memory Management",
    },
    {
      name: "C",
      proficiency: "Advanced",
      icon: "SiC",
      highlight: "Pointers, Memory Allocation, Structures, Systems Logic",
    },
    {
      name: "Java",
      proficiency: "Proficient",
      icon: "FaJava",
      highlight: "OOP Architecture, Multithreading, DSA, Collections",
    },
    {
      name: "Data Structures",
      proficiency: "Competitive",
      icon: "FaTerminal",
      highlight: "Trees, Graphs, Disjoint Sets, Heaps",
    },
    {
      name: "Algorithms & Math",
      proficiency: "Competitive",
      icon: "FaTrophy",
      highlight: "Dynamic Programming, Number Theory, Greedy, Combinatorics",
    },
  ],
  tools: [
    {
      name: "Git & GitHub",
      proficiency: "Advanced",
      icon: "FaGitAlt",
      highlight: "Branching workflows, Pull Requests, CI/CD",
    },
    {
      name: "Vercel & Netlify",
      proficiency: "Advanced",
      icon: "SiVercel",
      highlight: "Edge Deployments, Serverless Functions",
    },
    {
      name: "Figma",
      proficiency: "Proficient",
      icon: "FaFigma",
      highlight: "UI/UX Wireframing, Interactive Prototypes",
    },
    {
      name: "Adobe Photoshop",
      proficiency: "Proficient",
      icon: "TbBrandAdobePhotoshop",
      highlight: "Photo Editing, Banners, Digital Visuals, Mockups",
    },
    {
      name: "Canva",
      proficiency: "Expert",
      icon: "FaPalette",
      highlight: "Social Media Graphics, Presentations, UI Wireframes, Branding",
    },
  ],
};

export const education = [
  {
    degree: "Bachelor of Science in Computer Science & Engineering",
    institution: "Ahsanullah University of Science and Technology (AUST)",
    year: "2024 - Present",
    description:
      "Pursuing BSc in CSE with strong foundations in algorithms, data structures, software engineering, operating systems, and database management. Active in competitive programming and university projects.",
    gpa: "3.22 / 4.00",
  },
  {
    degree: "Higher Secondary Certificate (HSC)",
    institution: "Government Laboratory High School",
    year: "2021 - 2023",
    description:
      "Completed HSC in Science group. Developed advanced foundation in mathematics, ICT, and physics.",
    gpa: "5.00 / 5.00",
  },
  {
    degree: "Secondary School Certificate (SSC)",
    institution: "Government Laboratory High School",
    year: "2013 - 2021",
    description:
      "Completed SSC in Science group with distinction. Participated in national competitions.",
    gpa: "5.00 / 5.00",
  },
];

export const experience = [
 
  
  {
    role: "AI Trainer",
    company: "Outlier",
    duration: "Dec 2025 - June 2026",
    description: [
  "Evaluated and refined AI-generated responses to improve accuracy, relevance, and overall quality.",
  "Applied critical thinking and domain-specific knowledge to identify errors, inconsistencies, and reasoning gaps in AI outputs.",
  "Provided structured feedback to support model training, instruction following, and continuous AI performance improvement.",
],
  },
];

export const achievements = [
  {
    title: "Codeforces Pupil & Competitive Problem Solver",
    subheading: "Codeforces • Competitive Programming | Verified Rank: Pupil (Max Rating: 1375)",
    badge: "Official Rank",
    category: "Competitive Programming",
    icon: "SiCodeforces",
    description:
      "Active competitive programmer on Codeforces with official Pupil rank. Regularly competing in Div. 2 and Div. 3 contests, with over 600 problems solved in C++.",
    credentialsUrl: "https://codeforces.com/profile/anamraiyan",
  },
  {
    title: "Intra AUST Programming Contest (IAPC)",
    subheading: "AUST CSE Department • Competitive Programming",
    badge: "Contest",
    category: "Competitive Programming",
    icon: "SiCodeforces",
    description: (
  <>
    2x Champion (Junior Category)
    <br />
    1x 2nd Runners Up (Senior Category)
  </>
),
    credentialsUrl: "https://drive.google.com/drive/folders/1mESet140KVLgZt8fPPFC5BvUHYeXdla3?usp=sharing",
  },
  {
    title: "YCPC by Phitron",
    subheading: "Phitron • Competitive Programming",
    badge: "Contest",
    category: "Competitive Programming",
    icon: "SiCodeforces",
    description: "Ranked 10th nationally in the YCPC Grand Finale contest.",
    credentialsUrl: "https://drive.google.com/file/d/1S8ge8NOlW-yeYQdVUxBv_4zbenA8du-W/view?usp=sharing",
  },
  {
    title: "C# & Responsive Web Design Certificate",
    subheading: "FreeCodeCamp | Microsoft",
    badge: "Certified",
    category: "Development",
    icon: "FaAward",
    description:
      "Completed rigorous certification in C#, .NET object-oriented architecture, and Responsive Web Design from FreeCodeCamp & Microsoft.",
    credentialsUrl: "https://www.linkedin.com/in/anamraiyan/details/certifications/",
  },
 {
    title: "DUET National Project Showcasing",
    subheading: "DUET | Project Showcasing",
    badge: "Certified",
    category: "Project Showcasing",
    icon: "FaAward",
    description:
      "Participated in the final round of the DUET CSE Carnival project showcasing competition. Was selected among the top 26 teams out of 65 teams.",
    credentialsUrl: "https://drive.google.com/file/d/10PLVQs-fqXVDooAs5tSlGYmggU34-OmE/view?usp=sharing",
  },
];

export const services = [
  {
    title: "Full-Stack Web Development",
    icon: "FaLaptopCode",
    description:
      "End-to-end web applications built with Next.js, React 19, Node.js, and MongoDB. Fast, secure, and production-ready.",
    features: ["Custom Web Applications", "MERN Stack Solutions", "Next.js App Router & SSR", "API Integrations & Auth"],
  },
  {
    title: "Frontend Engineering & UI/UX",
    icon: "FaReact",
    description:
      "Pixel-perfect, fluidly responsive interfaces crafted using modern Tailwind CSS v4, DaisyUI, and Framer Motion interactive animations.",
    features: ["Responsive Mobile-First UI", "Modern Glassmorphism Design", "Micro-Interactions & Motion", "Cross-Browser Compatibility"],
  },
  {
    title: "Backend & Database Architecture",
    icon: "FaServer",
    description:
      "Robust RESTful microservices, scalable schema designs with Prisma, indexing, authentication, and secure data handling.",
    features: ["REST & GraphQL Endpoints", "MongoDB Aggregations", "BetterAuth Safe Authentication", "JWT & OAuth Security"],
  },
  {
    title: "AI / ML Integration & Intelligent Systems",
    icon: "FaRocket",
    description:
      "Integrating machine learning models and intelligent data processing to add smart automation and predictive features to modern web applications.",
    features: ["AI API Integrations", "Python Data Processing", "Intelligent Automations", "Data Modeling & Logic"],
  },
  {
    title: "Performance & SEO Optimization",
    icon: "FaRocket",
    description:
      "Auditing and upgrading slow web apps with code splitting, dynamic caching, asset compression, and lighthouse performance optimization.",
    features: ["Core Web Vitals Boost", "SEO Metadata Structuring", "Bundle Size Reduction", "Fast First Contentful Paint"],
  },
  {
    title: "Bug Fixing & Code Refactoring",
    icon: "FaBug",
    description:
      "Debugging complex full-stack issues, refactoring messy codebases into clean architecture, and modernizing legacy apps.",
    features: ["Troubleshooting & Fixes", "TypeScript Migration", "Codebase Cleanups", "CI/CD & Deployment Help"],
  },
];

export const projects = [
  {
  id: "meterline",
  title: "MeterLine - LLM Cost Optimizer",
  shortDescription:
    "An LLM cost optimizer that analyzes AI workloads, compares model pricing, and recommends strategies to reduce API expenses without compromising efficiency.",
  image: "/projects/Meterline.png",
  techStack: ["Next.js", "React.js", "TypeScript", "Node.js", "Express.js", "Supabase", "Tailwind CSS"],
  description:
    "MeterLine is an LLM cost optimizer designed to help developers and businesses understand, analyze, and reduce their AI API expenses. Users can import OpenAI and Anthropic usage data through CSV files or describe their workloads in plain English with customizable usage inputs. The platform provides detailed cost breakdowns, compares different LLM providers and models against the currently used model, and identifies potential savings opportunities. It also recommends optimization strategies such as intelligent model routing, prompt caching, and batch processing. Additionally, users can generate estimated savings reports and share their cost analysis through shareable links.",
  githubLink: "https://github.com/raiyan-noob/Meterline",
  challenges: [
    "Designing a flexible workload analysis system that supports both CSV imports and natural-language workload descriptions.",
    "Building an accurate cost estimation engine that accounts for model pricing, token usage, and different provider pricing structures.",
    "Implementing model-to-model comparisons to identify more cost-effective alternatives while considering workload requirements.",
    "Developing an optimization recommendation system covering model selection, intelligent routing, prompt caching, and batch processing.",
    "Presenting complex cost breakdowns and estimated savings in an intuitive and actionable interface.",
  ],
  improvements: [
    "Integrate directly with OpenAI, Anthropic, and other LLM providers to retrieve real-time usage and billing data.",
    "Introduce automated model routing based on cost, latency, and response quality.",
    "Add historical usage tracking and analytics to monitor spending trends and optimization performance.",
    "Implement configurable budget limits and alerts to help users prevent unexpected API expenses.",
    "Expand optimization recommendations with benchmarking and response-quality evaluations.",
  ],
},
  {
id: "hireme",
title: "HireMe - Job Hiring & Talent Discovery Platform",
shortDescription:
"A full-stack recruitment platform that connects job seekers, employers, and administrators through an integrated job discovery, application, and recruitment management system.",
image: "/projects/HireMe.png",
techStack: ["Next.js", "React.js", "Express.js", "MongoDB", "Better Auth", "Stripe", "Tailwind CSS"],
description:
"HireMe is a comprehensive recruitment platform designed to streamline the hiring process by connecting job seekers with employers. Job seekers can explore and filter job listings, save opportunities, submit applications, upload resumes, and track their application statuses. Employers can create and manage job postings, review applications, prioritize candidates, and update recruitment statuses. The platform also features an administrative dashboard for managing users, companies, job postings, subscriptions, and platform activities. It includes secure authentication with email/password and Google sign-in, role-based access control, and Stripe-powered Pro/Premium subscription plans.",
githubLink: "https://github.com/raiyan-noob/HireMe",
challenges: [
"Designing a multi-role recruitment system with distinct dashboards, permissions, and workflows for job seekers, employers, and administrators.",
"Implementing secure role-based authorization to ensure users can only access and manage resources permitted by their roles.",
"Building a comprehensive application management workflow that handles candidate submissions, employer reviews, and application status tracking.",
"Integrating Stripe subscriptions while managing premium features and subscription-related access.",
],
improvements: [
"Integrate AI-powered resume analysis and job recommendations to improve candidate-job matching.",
"Introduce real-time notifications and messaging to streamline communication between employers and applicants.",
"Add advanced recruitment analytics and reporting tools to help employers evaluate hiring performance.",
"Implement interview scheduling and calendar integration to simplify the recruitment process.",
],
},
{
  id: "caresync",
  title: "CareSync - AI-Powered Telehealth & Specialist Booking Platform",
  shortDescription:
    "An AI-powered healthcare platform that connects patients with verified medical specialists through intelligent symptom analysis, doctor discovery, appointment booking, and digital healthcare management.",
  image: "/projects/CareSync.png",
  techStack: ["Next.js", "React.js", "JavaScript", "Stripe", "Node.js", "Express.js", "MongoDB", "Better Auth", "JWT", "Google Gemini API", "Tailwind CSS"],
  description:
    "CareSync is an AI-powered telehealth platform designed to simplify healthcare access by connecting patients with verified medical specialists. Patients can search and filter doctors by specialization, explore available appointment slots, book consultations, and make payments through Stripe. The platform integrates Google Gemini AI to analyze patient symptoms, recommend relevant medical departments, and suggest suitable specialists. It features separate dashboards for patients, doctors, and administrators, supporting appointment management, prescription handling, doctor verification, and revenue analytics. The system also implements secure authentication, role-based access control, and a centralized healthcare management workflow.",
  githubLink: "https://github.com/raiyan-noob/CareSync-Client",
  challenges: [
    "Designing a multi-role healthcare platform with separate dashboards and workflows for patients, doctors, and administrators.",
    "Integrating Google Gemini API to analyze user-provided symptoms and generate relevant department and specialist recommendations.",
    "Implementing an appointment booking system with doctor availability and scheduling management.",
    "Integrating Stripe payment processing into the appointment booking workflow.",
    "Building secure authentication and role-based authorization to protect sensitive healthcare operations.",
    "Developing MongoDB aggregation pipelines to generate meaningful administrative analytics and revenue reports.",
  ],
  improvements: [
    "Introduce real-time video consultations to enable remote doctor-patient appointments.",
    "Implement real-time notifications and reminders for upcoming appointments and prescription updates.",
    "Enhance AI-powered symptom analysis with more contextual medical guidance and improved specialist matching.",
    "Add electronic medical records to maintain patients' medical history and consultation records.",
    "Introduce follow-up appointment recommendations and automated healthcare reminders.",
  ],
},
  {
  id: "altru",
  title: "Altru - A Community-Driven Social Development Platform",
  shortDescription:
    "A Next.js-based platform that connects citizens, volunteers, and humanitarian organizers to discover, organize, and participate in local social development events across Bangladesh.",
  image: "/projects/Altru.png",
  techStack: ["Next.js", "Express.js", "MongoDB", "Better Auth"],
  description:
    "Altru is a community-driven platform designed to make social development initiatives more accessible by connecting people with local volunteering opportunities. Users can explore events such as winter clothing distributions, community cleanups, tree planting, food relief programs, and free medical camps. The platform allows volunteers to join events and track their participation, while organizers can create, edit, and manage events. It also includes secure authentication with email/password and Google sign-in, user profiles, responsive navigation, and a light/dark themed interface.",
  githubLink: "https://github.com/raiyan-noob/Altru",
  challenges: [
    "Designing an intuitive platform that makes it easy for users to discover relevant social development and volunteering opportunities.",
    "Implementing a reliable volunteer RSVP system with duplicate prevention and real-time participant tracking.",
    "Building secure event management features with ownership-based authorization to ensure organizers can only manage their own events.",
  ],
  improvements: [
    "Introduce an admin verification system to improve trust and authenticity among event organizers.",
    "Add location-based event discovery and map integration to help volunteers find nearby initiatives.",
    "Implement volunteer contribution tracking, participation history, and achievement badges to encourage continued community engagement.",
  ],
},
  {
    id: "HarborCFO",
    title: "HarborCFO - SME Finance Copilot",
    shortDescription:
      "HarborCFO is an autonomous, deterministic, and fiduciary-grade SME finance copilot.",
    image: "/projects/harbor.png",
    techStack: ["Next.js", "React", "TypeScript", "Python", "MongoDB", "Better Auth", "Tailwind CSS"],
    description:
      "HarborCFO is an autonomous, deterministic, and fiduciary-grade SME finance copilot. It combines 91-day deterministic cash flow forecasting, multi-factor financing remedy matching, role-based access control (RBAC), and an AI copilot with real-time tool execution telemetry.",
    liveLink: "https://harborcfo.vercel.app/",
    githubLink: "https://github.com/azmaeenmahtab/Shenzen-Fintechathon",
    challenges: [
  "Ensuring accurate financial transaction categorization and validation across diverse accounting data sources.",
  "Maintaining consistency between bank transactions, accounts receivable, and accounts payable records.",
  "Implementing reliable financial audit trails and evidence-based validation for transparent financial operations.",
],
improvements: [
  "Integrate more banking APIs to enable automated transaction synchronization and real-time financial monitoring.",
  "Enhance AI-powered financial insights with cash flow forecasting, anomaly detection, and expense analysis.",
  "Expand reporting capabilities with customizable financial dashboards, automated reconciliation, and downloadable audit reports.",
],
  },
  {
    id: "mindease",
    title: "MindEase - A Flutter-based mental wellness app",
    shortDescription:
      "A Flutter-based mental wellness app designed to help users manage stress and emotions through personalized calming activities, breathing exercises, and curated content.",
    image: "/projects/Mindease.jpg",
    techStack: ["Flutter", "Dart", "Firebase"],
    description:
      "MindEase is a mobile application that lets users select how they are feeling and explore suitable calming content. Users can choose a mood such as sad, anxious, stressed, or calm, then select a preferred healing method such as entertainment, spiritual/religious content, poetry, or stories. The app also includes authentication, cloud-backed data storage, a breathing exercise, and a clean light/dark themed interface.",
    githubLink: "https://github.com/raiyan-noob/MindEase",
    challenges: [
  "Designing an intuitive and calming user interface to support users experiencing different emotional states.",
  "Organizing mood-based healing content across entertainment, spirituality, poetry, and stories.",
  "Implementing interactive breathing exercises and smooth navigation between emotional wellness features.",
],
improvements: [
  "Add anonymous community posts and comments to encourage emotional support and shared experiences.",
  "Expand the library of mood-based healing resources, including guided breathing exercises and mindfulness activities.",
  "Implement user profiles and personalized wellness progress tracking to support consistent emotional self-care.",
],
  },
  {
id: "pizzahub",
title: "PizzaHub - An Online Pizza Ordering Platform",
shortDescription:
"A full-stack food ordering platform that enables customers to explore pizza menus, place orders, and manage their purchases through a streamlined online ordering experience.",
image: "/projects/PizzaHub.png",
techStack: ["Next.js", "React.js", "Express.js", "Node.js", "MongoDB", "Better Auth", "JWT", "Stripe", "Tailwind CSS"],
description:
"PizzaHub is a full-stack online pizza ordering platform designed to simplify the food ordering experience. It provides customers with an intuitive interface to explore available pizzas, discover menu options, and place orders. The platform combines a responsive Next.js frontend with an Express.js backend and MongoDB database to handle application data and server-side operations. It also incorporates authentication and authorization mechanisms using Better Auth and JWT, alongside Stripe integration for payment processing.",
githubLink: "https://github.com/raiyan-noob/pizzahub-client",
challenges: [
"Designing a smooth and responsive food ordering experience that makes menu browsing and order placement intuitive.",
"Integrating the frontend with backend REST APIs to ensure reliable communication and consistent data handling.",
"Implementing authentication and JWT-based authorization to secure user access and protected operations.",
"Integrating Stripe payment processing while maintaining a reliable checkout workflow.",
],
improvements: [
"Introduce real-time order tracking with live updates on preparation and delivery statuses.",
"Implement an admin dashboard for managing menu items, pricing, orders, and customer information.",
"Add customer reviews, ratings, and personalized recommendations to improve the ordering experience.",
"Introduce promotional campaigns, discount coupons, and loyalty rewards to encourage customer retention.",
],
},
  {
    id: "castle-design",
    title: "Castle Design - A React-based portfolio website",
    shortDescription:
      "Castle Design is a responsive interior design website for showcasing residential and commercial spaces.",
    image: "/projects/castle.png",
    techStack: ["React","JavaScript", "Tailwind CSS", "LocalStorage"],
    description:
      "Castle Design is a responsive interior design website for showcasing residential and commercial spaces. The site presents the brand's design philosophy, services, portfolio, and contact options in a warm editorial interface inspired by the company's slogan.",
    liveLink: "https://castledesign.vercel.app/",
    githubLink: "https://github.com/raiyan-noob/Castle-design",
    challenges: [
  "Creating a visually appealing and responsive portfolio layout that showcases design projects across different screen sizes.",
  "Optimizing image-heavy project galleries for faster loading and a smooth browsing experience.",
  "Maintaining consistent branding, typography, and visual hierarchy across all website sections.",
],
improvements: [
  "Add a content management system to simplify portfolio updates and project management.",
  "Integrate a contact form with email notifications to streamline client inquiries.",
  "Enhance project galleries with interactive animations, category filters, and detailed case studies.",
],
  },
  {
    id: "dispatch-bd",
    title: "Dispatch BD - News & Media Portal",
    shortDescription:
      "A modern news and media web application built with Next.js delivering categorized journalism, breaking news tickers, and rich editorial layouts.",
    image: "/projects/dispatch.png",
    techStack: ["Next.js", "JavaScript", "Tailwind CSS", "BetterAuth"],
    description:
      "Dispatch BD is a dynamic journalism portal designed for fast reading on mobile and desktop. It features breaking news banners, article categorization (Tech, National, International, Sports), clean typography, and server-side rendering for optimal SEO and social media sharing.",
    liveLink: "https://dispatch-bd.vercel.app/",
    githubLink: "https://github.com/raiyan-noob/Dispatch-BD",
    challenges: [
      "Achieving sub-second First Contentful Paint times for breaking news readers.",
      "Implementing structured metadata for social card unfurling across Twitter/Facebook.",
    ],
    improvements: [
      "Add audio narration for articles using text-to-speech.",
      "Implement a bookmarking system for offline reading.",
    ],
  },
  {
    id: "debugging-aust",
    title: "Debugging AUST - 2D Platformer Game",
    shortDescription:
      "A 2D platformer game developed in C++ using the iGraphics library featuring custom collision detection, sprite physics, and university-themed challenges.",
    image: "/projects/debugging.png",
    techStack: ["C++", "iGraphics Library", "Game Physics", "Data Structures"],
    description:
      "Debugging AUST is a creative 2D platformer game built as a key university project. Players navigate character sprites through obstacle courses, dodging bugs and collecting academic tokens, powered by custom collision math and C++ memory management.",
    githubLink: "https://github.com/raiyan-noob/2D-Platformer-Game",
    challenges: [
      "Implementing custom pixel-perfect bounding box collision detection and gravity physics without an external game engine.",
      "Maintaining smooth 60 FPS frame rates using the low-level iGraphics rendering cycle.",
    ],
    improvements: [
      "Port the game to modern SDL2 or WebAssembly for in-browser gameplay.",
      "Add custom level editor with player-generated stages.",
    ],
  },
];

export const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Education", href: "#education" },
  { name: "Projects", href: "#projects" },
  { name: "Achievements", href: "#achievements" },
  { name: "Services", href: "#services" },
  { name: "Experience", href: "#experience" },
  { name: "Contact", href: "#contact" },
];
