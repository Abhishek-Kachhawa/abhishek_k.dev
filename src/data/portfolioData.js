import immortalLogo from '../assets/company_logo/immortal-techinnovation.png';
import acoreLogo from '../assets/company_logo/acore-it-hub-logo.webp';
import yugLogo from '../assets/company_logo/yug-techno-logo.png';
import trydeLogo from '../assets/project-logo/tryde-logo.webp';
import tickviaLogo from '../assets/project-logo/tickvia.webp';
import gyanGangaLogo from '../assets/project-logo/gyan-ganga-logo.jpg';
import gharzoLogo from '../assets/project-logo/gharzo-reality-logo.jpeg';
import b2cLogo from '../assets/project-logo/b2c-logo.jpeg';
import moyoLogo from '../assets/project-logo/moyo-logo.svg';
import sahiClickLogo from '../assets/project-logo/sahi-clik.png';
import appVyaparLogo from '../assets/project-logo/app-vyappar-logo.png';
import billbookLogo from '../assets/project-logo/billbook.png';
import sparrowLogo from '../assets/project-logo/sparrow_app_logo.png';
import nearpropLogo from '../assets/project-logo/nearprop.webp';
import aaspassLogo from '../assets/project-logo/aaspass-logo.jpeg';

export const personalDetails = {
  name: "Abhishek Kachhawa",
  role: "Software Engineer & Full-Stack Developer",
  tagline: "Engineering scalable Android, iOS, Web, Windows Desktop & AI-powered applications with 15+ live apps delivered.",
  location: "Indore / Ujjain (M.P), India",
  email: "abhishekkachhawa1205@gmail.com",
  phone: "+91 9644782290",
  github: "https://github.com/",
  linkedin: "https://linkedin.com/in/",
  portfolio: "https://abhishekkachhawa.dev",
  resumeUrl: "/Abhishek Kachhawa Resume o.pdf",
  profileImage: "/profile-image-1.jpeg",
  summary: `Results-driven Software Engineer experienced in designing, building, and deploying scalable applications across mobile, web, desktop, and cloud platforms. Proficient in Flutter (Android, iOS, Web, Windows & Desktop), Android (Kotlin), Java, React.js, Node.js, Express.js, and Adonis.js, backed by PostgreSQL, MySQL, MongoDB, and Firebase. Also experienced in Generative AI (Gen AI), Model Context Protocol (MCP), Docker, Kubernetes, and GitHub workflows—with 15+ live production applications delivered.`,
  stats: [
    { label: "Live Production Apps", value: "15+", icon: "Smartphone" },
    { label: "Years Experience", value: "3+", icon: "Briefcase" },
    { label: "Production Projects", value: "12+", icon: "Layers" },
    { label: "Platforms Covered", value: "Android, iOS, Web, Desktop", icon: "Globe" },
  ]
};

export const skillCategories = [
  {
    title: "Full-Stack & Backend",
    icon: "Code",
    skills: [
      { name: "Node.js & Express.js", level: 90, highlight: true },
      { name: "Adonis.js", level: 85, highlight: true },
      { name: "React.js", level: 88, highlight: true },
      { name: "Java", level: 85 },
      { name: "JavaScript / TypeScript", level: 88 },
      { name: "Tailwind CSS", level: 90 },
      { name: "REST APIs Integration", level: 95 },
      { name: "Socket.IO & Realtime Chat", level: 90 },
      { name: "HTML5 / CSS3", level: 90 },
    ]
  },
  {
    title: "Mobile & Desktop (All Platforms)",
    icon: "Smartphone",
    skills: [
      { name: "Flutter (Android, iOS, Web, Windows & Desktop)", level: 95, highlight: true },
      { name: "Android (Kotlin)", level: 85, highlight: true },
      { name: "Dart", level: 95 },
      { name: "Swift (iOS)", level: 78 },
      { name: "Push Notifications (FCM)", level: 90 },
      { name: "Google Maps Integration", level: 88 },
      { name: "Razorpay Payment Gateway", level: 85 },
    ]
  },
  {
    title: "Gen AI, MCP & Automation",
    icon: "Sparkles",
    skills: [
      { name: "Generative AI (Gen AI)", level: 86, highlight: true },
      { name: "MCP (Model Context Protocol)", level: 85, highlight: true },
      { name: "AI & LLM Integrations", level: 85, highlight: true },
      { name: "Prompt & Agent Workflows", level: 82 },
    ]
  },
  {
    title: "Databases & Cloud DevOps",
    icon: "Database",
    skills: [
      { name: "PostgreSQL", level: 88, highlight: true },
      { name: "MySQL", level: 86 },
      { name: "MongoDB", level: 86 },
      { name: "Docker", level: 85, highlight: true },
      { name: "Kubernetes", level: 80, highlight: true },
      { name: "Git & GitHub", level: 92 },
      { name: "Firebase (Auth, FCM, Firestore)", level: 90 },
      { name: "Hive & SQLite Local DB", level: 85 },
    ]
  },
  {
    title: "State Management & Core CS",
    icon: "Terminal",
    skills: [
      { name: "Provider", level: 95, highlight: true },
      { name: "GetX", level: 90 },
      { name: "BLoC", level: 85 },
      { name: "Riverpod", level: 85 },
      { name: "OOPs & Data Structures", level: 90 },
      { name: "Postman", level: 90 },
      { name: "Android Studio & Xcode", level: 90 },
    ]
  }
];

export const experiences = [
  {
    id: "immortal",
    role: "Software Engineer",
    company: "Immortal Technovation Private Limited",
    companyUrl: "https://immortaltechnovation.com/",
    companyLogo: immortalLogo,
    logoDarkBg: false,
    location: "Indore (M.P), India",
    period: "Oct 2026 – Present",
    current: true,
    description: "Developing scalable mobile, smart kiosk, and full-stack software solutions with a focus on clean architecture, hardware integrations, and production reliability.",
    keyAchievements: [
      "Engineered Catchy salon discovery & appointment booking mobile app (live on Google Play Store).",
      "Built Flutter-powered Athena Smart Utility Kiosk & SKP Mobile supporting document upload/printing, palm/Kundli astrology, emergency SOS, local service numbers, temperature & blood oxygen (SpO2) measurement, and DigiLocker.",
      "Developed Sales Visit Pro for distance-wise employee tracking, field visits, and sales lead management."
    ],
    projectsHighlighted: ["Catchy", "Athena (SKP)", "Sales Visit Pro"]
  },
  {
    id: "acore",
    role: "Sr. Flutter Developer",
    company: "Acore IT Hub Pvt Ltd",
    companyUrl: "https://acoreithub.com/",
    companyLogo: acoreLogo,
    logoDarkBg: true,
    location: "Indore (M.P), India",
    period: "July 2025 – Oct 17, 2026",
    current: false,
    description: "Leading mobile app development lifecycle across cross-platform Flutter applications for high-traffic super apps, real estate platforms, and creator collaboration ecosystems.",
    keyAchievements: [
      "Engineered full-stack real-time tracking, booking, and parcel delivery flows in Tryde multi-service super app.",
      "Developed web counterpart for TickVia recharge super app using React.js and Tailwind CSS.",
      "Integrated Google Maps SDK, Razorpay payment gateway, and Socket.IO real-time features across multiple live apps.",
      "Delivered production-grade Android & iOS builds to Google Play Store and Apple App Store."
    ],
    projectsHighlighted: ["Tryde", "TickVia", "Gyan Ganga", "Gharzo Reality", "Brand2Creator", "MOYO INTERNATIONAL", "NearProp", "Aass Pass"]
  },
  {
    id: "yug",
    role: "Jr. Software Engineer",
    company: "Yug TechnoSoft",
    companyUrl: "https://www.yugtechno.com/",
    companyLogo: yugLogo,
    logoDarkBg: false,
    location: "Indore (M.P), India",
    period: "Mar 2024 – Jun 2025",
    current: false,
    description: "Developed business networking, inventory, and POS billing applications tailored for SMEs and professional organizations.",
    keyAchievements: [
      "Built secure backend REST APIs and interactive UI for Sahi Click business networking platform.",
      "Designed multilingual POS billing & GST invoicing workflows in AppVyapar and BillBook.",
      "Implemented real-time database synchronizations and ledger tracking."
    ],
    projectsHighlighted: ["Sahi Click", "AppVyapar", "BillBook"]
  }
];

export const projects = [
  {
    id: "catchy",
    title: "Catchy - Salon Service Booking App",
    category: "Mobile Apps",
    type: "Salon Discovery & Booking App",
    company: "Immortal Technovation Private Limited",
    liveUrl: "https://play.google.com/store/apps/details?id=com.imt.catchy&hl=en_IN",
    links: [
      { label: "Play Store", url: "https://play.google.com/store/apps/details?id=com.imt.catchy&hl=en_IN" }
    ],
    description: "Salon service discovery and booking application enabling users to find nearby salons, browse grooming services, and schedule appointments seamlessly.",
    highlights: [
      "Location-based nearby salon search and real-time service slot booking.",
      "Service catalog browsing, salon ratings, and appointment management.",
      "Production Android build deployed live on Google Play Store."
    ],
    tags: ["Flutter", "Dart", "Google Maps", "REST APIs", "Play Store"],
    gradient: "from-cyan-500 via-blue-600 to-indigo-600",
    featured: true
  },
  {
    id: "athena-skp",
    title: "Athena (SKP) - Smart Utility Kiosk & Mobile",
    category: "Mobile Apps",
    type: "Flutter Kiosk Machine & Android App",
    company: "Immortal Technovation Private Limited",
    liveUrl: "https://athena.immortaltechnovation.com/",
    links: [
      { label: "Live Portal", url: "https://athena.immortaltechnovation.com/" },
      { label: "Play Store (SKP Mobile)", url: "https://play.google.com/store/apps/details?id=com.imt.skp_mobile&hl=en_IN" }
    ],
    description: "Multi-utility Smart Kiosk machine running a Flutter application alongside SKP Mobile—allowing users to upload & print documents, check palm & Kundli astrology, measure temperature & blood oxygen (SpO2), access DigiLocker, emergency SOS, and local service contacts (plumber, electrician, etc.).",
    highlights: [
      "Flutter application running on Athena kiosk machine hardware with document upload & instant printing.",
      "Health & utility integrations including temperature measurement, blood oxygen (SpO2) measurement, and DigiLocker access.",
      "Palm reading & Kundli astrology, local service phone directory (plumber, electrician), and one-tap emergency SOS."
    ],
    tags: ["Flutter", "Hardware / Kiosk", "Health Sensors", "Printing SDK", "DigiLocker"],
    gradient: "from-cyan-500 via-blue-600 to-indigo-600",
    featured: true
  },
  {
    id: "sales-visit-pro",
    title: "Sales Visit Pro - Employee & Lead Tracking",
    category: "Mobile Apps",
    type: "Field Force & Distance Tracking App",
    company: "Immortal Technovation Private Limited",
    liveUrl: "https://play.google.com/store/apps/details?id=com.imt.sales_visit_pro&hl=en_IN",
    links: [
      { label: "Play Store", url: "https://play.google.com/store/apps/details?id=com.imt.sales_visit_pro&hl=en_IN" }
    ],
    description: "Enterprise employee and field sales tracking application built to monitor distance-wise employee travel, client visit check-ins, and sales lead management.",
    highlights: [
      "Accurate distance-wise employee tracking and field visit verification.",
      "End-to-end sales lead logging, follow-ups, and visit reporting.",
      "Live on Google Play Store for enterprise field sales teams."
    ],
    tags: ["Flutter", "Location Tracking", "Google Maps", "REST APIs", "Play Store"],
    gradient: "from-cyan-500 via-blue-600 to-indigo-600",
    featured: true
  },
  {
    id: "tryde",
    title: "Tryde - Multi-Service Super App",
    category: "Mobile Apps",
    type: "Android, iOS & Web Super App",
    company: "Acore IT Hub Pvt Ltd",
    logo: trydeLogo,
    logoCover: true,
    description: "Full-stack multi-service super app enabling users to book cab rides, request parcel delivery (like Porter), and order food across mobile and web platforms.",
    highlights: [
      "Full-stack development with Flutter cross-platform mobile apps & Web client.",
      "Real-time GPS ride & parcel tracking with Socket.IO.",
      "Payment gateway integration with Razorpay.",
      "Automated CI/CD deployment pipelines."
    ],
    tags: ["Flutter", "Dart", "Node.js", "Socket.IO", "Razorpay", "Google Maps", "Firebase", "CI/CD"],
    gradient: "from-cyan-500 via-blue-600 to-indigo-600",
    featured: true
  },
  {
    id: "tickvia",
    title: "TickVia - Recharges & Booking Super App",
    category: "Mobile Apps",
    type: "Mobile App & React Web Version",
    company: "Acore IT Hub Pvt Ltd",
    logo: tickviaLogo,
    description: "All-in-one super app for mobile, DTH, electricity, water, gas, & landline recharges, as well as flight, cab, bus, and hotel bookings. Developed both mobile and React.js web platforms.",
    highlights: [
      "Mobile Flutter app + Web version built using React.js and Tailwind CSS.",
      "Instant recharge api pipeline & multi-category booking search engines.",
      "Clean responsive cross-platform user experience."
    ],
    tags: ["Flutter", "React.js", "Tailwind CSS", "REST APIs", "Provider", "Payment Gateway"],
    gradient: "from-cyan-500 via-blue-600 to-indigo-600",
    featured: true
  },
  {
    id: "gyan-ganga",
    title: "Gyan Ganga - OTT Streaming Platform",
    category: "Mobile Apps",
    type: "Android OTT, Web App & Landing Portal",
    company: "Acore IT Hub Pvt Ltd",
    logo: gyanGangaLogo,
    liveUrl: "https://gyanganga.live/",
    links: [
      { label: "Landing Page", url: "https://gyanganga.live/" },
      { label: "Play Store", url: "https://play.google.com/store/apps/details?id=com.acore.gyanganga.app&hl=en_IN" },
      { label: "Web App", url: "https://main.gyanganga.live/login" }
    ],
    description: "Devotional & spiritual OTT streaming application for live streaming and on-demand Katha, Bhajan, Aarti albums, TV Shows, and dedicated Kathavachak / speaker channels across Android and Web.",
    highlights: [
      "Live streaming & on-demand OTT catalog for Bhajan, Aarti, Katha, TV Shows, and curated Aarti albums.",
      "Speaker & Kathavachak channels with structured categories across mobile app, web portal, and landing site.",
      "Full-stack engineering with Flutter (Play Store), React.js web & landing pages, Express.js APIs, and PostgreSQL."
    ],
    tags: ["Flutter", "React.js", "Express.js", "PostgreSQL", "OTT Streaming"],
    gradient: "from-cyan-500 via-blue-600 to-indigo-600",
    featured: true
  },
  {
    id: "gharzo-reality",
    title: "Gharzo Reality",
    category: "Mobile Apps",
    type: "Real Estate & Property Discovery",
    company: "Acore IT Hub Pvt Ltd",
    logo: gharzoLogo,
    description: "Comprehensive real estate and property platform for buying, selling, renting homes, plots, offices, PGs, hostels, hotels, and banquet spaces.",
    highlights: [
      "Location-based property discovery using Google Maps SDK.",
      "Map filter algorithms & property listing submission workflows.",
      "Direct chat & inquiry mechanism between property owners & clients."
    ],
    tags: ["Flutter", "Provider", "Google Maps SDK", "Firebase", "REST APIs"],
    gradient: "from-cyan-500 via-blue-600 to-indigo-600",
    featured: true
  },
  {
    id: "brand2creator",
    title: "Brand2Creator",
    category: "Mobile Apps",
    type: "Creator Marketplace Platform",
    company: "Acore IT Hub Pvt Ltd",
    logo: b2cLogo,
    description: "Brand–creator collaboration platform connecting brands with content creators for partnerships, marketing campaigns, and commercial deals.",
    highlights: [
      "Creator & brand profile management, deal discovery & campaign tracking.",
      "In-app real-time communication between brands and influencers.",
      "Deal status milestones and proposal management."
    ],
    tags: ["Flutter", "GetX", "Socket.IO", "Node.js", "REST APIs"],
    gradient: "from-cyan-500 via-blue-600 to-indigo-600",
    featured: true
  },
  {
    id: "moyo-international",
    title: "MOYO INTERNATIONAL",
    category: "Mobile Apps",
    type: "On-Demand Home Services",
    company: "Acore IT Hub Pvt Ltd",
    logo: moyoLogo,
    logoDarkBg: true,
    description: "Multi-service booking platform for on-demand home services including babysitting, plumbing, electrical work, house cleaning, and domestic help.",
    highlights: [
      "Service provider discovery & real-time booking scheduler.",
      "Location-based service provider matching.",
      "In-app user reviews and rating mechanisms."
    ],
    tags: ["Flutter", "BLoC", "Firebase", "Google Maps", "REST APIs"],
    gradient: "from-cyan-500 via-blue-600 to-indigo-600",
    featured: false
  },
  {
    id: "nearprop",
    title: "NearProp",
    category: "Mobile Apps",
    type: "Property & Hotel Booking Platform",
    company: "Acore IT Hub Pvt Ltd",
    logo: nearpropLogo,
    logoCover: true,
    description: "Property discovery & rental app connecting landlords, tenants, and property buyers/sellers, featuring hotel & banquet bookings and map-based search.",
    highlights: [
      "Property listings for plots, shops, gardens, and room rentals.",
      "Interactive map search with radius filtering.",
      "Booking workflow for events & hotel rooms."
    ],
    tags: ["Flutter", "Dart", "Google Maps", "Firebase FCM", "Hive"],
    gradient: "from-cyan-500 via-blue-600 to-indigo-600",
    featured: false
  },
  {
    id: "aass-pass",
    title: "Aass Pass",
    category: "Mobile Apps",
    type: "Business Discovery & Listings",
    company: "Acore IT Hub Pvt Ltd",
    logo: aaspassLogo,
    description: "Business listing and discovery platform enabling local businesses to showcase services and products online to reach potential customers.",
    highlights: [
      "Business profiles, offer showcases, and service cataloging.",
      "Location-based visibility and local search algorithm."
    ],
    tags: ["Flutter", "Provider", "REST APIs", "Shared Preferences"],
    gradient: "from-cyan-500 via-blue-600 to-indigo-600",
    featured: false
  },
  {
    id: "sahi-click",
    title: "Sahi Click",
    category: "Mobile Apps",
    type: "Business Networking Platform",
    company: "Yug TechnoSoft",
    logo: sahiClickLogo,
    description: "Professional business networking & growth platform built on the 'Give & Grow' principle to help professionals and organizations connect.",
    highlights: [
      "Secure backend APIs & real-time interaction feeds.",
      "Community referral tracking and professional profile sharing."
    ],
    tags: ["Flutter", "Node.js", "Express.js", "MongoDB", "REST APIs"],
    gradient: "from-cyan-500 via-blue-600 to-indigo-600",
    featured: false
  },
  {
    id: "appvyapar",
    title: "AppVyapar",
    category: "Full Stack & Web",
    type: "SME POS & Business Management",
    company: "Yug TechnoSoft",
    logo: appVyaparLogo,
    logoCover: true,
    description: "Complete business management system offering POS billing, stock management, invoicing, ledgers, purchase tracking, and multi-wallet features.",
    highlights: [
      "User-friendly mobile & web interface with multilingual support.",
      "Real-time inventory database updates & POS billing."
    ],
    tags: ["React.js", "Flutter", "Node.js", "MySQL", "Tailwind CSS"],
    gradient: "from-cyan-500 via-blue-600 to-indigo-600",
    featured: false
  },
  {
    id: "billbook",
    title: "BillBook",
    category: "Full Stack & Web",
    type: "Smart GST Billing & Inventory",
    company: "Yug TechnoSoft",
    logo: billbookLogo,
    logoCover: true,
    description: "Smart billing and inventory management app enabling GST invoicing, offer management, real-time reports, and cash/ledger tracking for small businesses.",
    highlights: [
      "GST invoice generator with customizable templates.",
      "Ledger cash flow tracking & analytics dashboard."
    ],
    tags: ["React.js", "Express.js", "MongoDB", "Tailwind CSS"],
    gradient: "from-cyan-500 via-blue-600 to-indigo-600",
    featured: false
  },
  {
    id: "sparrow",
    title: "Sparrow - Developer SMS Gateway",
    category: "Systems & Backend",
    type: "Developer SMS Gateway Platform",
    company: "Independent Project",
    logo: sparrowLogo,
    liveUrl: "https://sparrow-frontend-gamma.vercel.app/",
    description: "Developer-first SMS gateway platform—similar to using Gmail SMTP for emails—that lets developers turn their own mobile phone into an SMS sender and integrate it directly with their backend.",
    highlights: [
      "Built a native Android (Kotlin) companion app for automated SMS shooting directly from the developer's phone.",
      "Backend powered by Express.js and PostgreSQL (SQL) to manage API keys, device pairing, and SMS delivery logs.",
      "React.js web dashboard enabling Gmail SMTP-style SMS integration for any backend application."
    ],
    tags: ["React.js", "Express.js", "PostgreSQL", "Android (Kotlin)", "REST APIs"],
    gradient: "from-cyan-500 via-blue-600 to-indigo-600",
    featured: true
  },
  {
    id: "cloud-ide",
    title: "Cloud IDE",
    category: "Systems & Backend",
    type: "Personal Engineering Project",
    company: "Independent Project",
    description: "Cloud-based browser IDE built with Node.js enabling real-time code editing, compilation, and code execution directly in the browser.",
    highlights: [
      "Containerized code compilation & isolated execution engine.",
      "Browser editor integration with real-time output terminal."
    ],
    tags: ["Node.js", "Express.js", "JavaScript", "Docker / Sandbox", "WebSockets"],
    gradient: "from-cyan-500 via-blue-600 to-indigo-600",
    featured: true
  },
  {
    id: "dns-server",
    title: "Custom DNS Server",
    category: "Systems & Backend",
    type: "Networking Engine",
    company: "Independent Project",
    description: "Developed a custom DNS server using Node.js and Express.js to resolve domain names and efficiently map them to IP addresses.",
    highlights: [
      "Custom DNS resolution protocol handler.",
      "IP lookup caching & low-latency query handling."
    ],
    tags: ["Node.js", "Express.js", "UDP/Networking", "JavaScript"],
    gradient: "from-cyan-500 via-blue-600 to-indigo-600",
    featured: false
  },
  {
    id: "carrental-portal",
    title: "CarRental Portal",
    category: "Full Stack & Web",
    type: "Full Stack Web Platform",
    company: "Independent Project",
    description: "Full-stack Car Rental platform built using React.js, Node.js, Adonis.js, and SQL to manage vehicle listings, customer bookings, and authentication.",
    highlights: [
      "Vehicle availability scheduling & booking engine.",
      "Secure JWT authentication & SQL relational data model."
    ],
    tags: ["React.js", "Node.js", "Adonis.js", "SQL", "Tailwind CSS"],
    gradient: "from-cyan-500 via-blue-600 to-indigo-600",
    featured: false
  }
];

export const certifications = [
  {
    title: "OCI – Oracle Certified Foundations Associate",
    issuer: "Oracle Cloud Infrastructure 2025",
    type: "AI Foundations Associate",
    date: "2025",
    verified: true,
    badge: "Oracle Certified AI Associate",
    gradient: "from-cyan-500 via-blue-600 to-indigo-600"
  },
  {
    title: "MERN Stack Certification",
    issuer: "VOLCANUS Academy",
    type: "Full Stack Web Development",
    date: "2024",
    verified: true,
    badge: "MERN Developer",
    gradient: "from-cyan-500 via-blue-600 to-indigo-600"
  },
  {
    title: "Java & SQL Certifications",
    issuer: "Mindcluster",
    type: "Backend & Database Fundamentals",
    date: "2024",
    verified: true,
    badge: "Java & SQL Certified",
    gradient: "from-cyan-500 via-blue-600 to-indigo-600"
  },
  {
    title: "NCC A, B, & C Certificates",
    issuer: "National Cadet Corps (NCC)",
    type: "Leadership, Discipline & Service",
    date: "Completed",
    verified: true,
    badge: "NCC Cadet C-Certificate",
    gradient: "from-cyan-500 via-blue-600 to-indigo-600"
  }
];

export const education = [
  {
    degree: "Bachelors of Technology (B.Tech)",
    field: "Computer Science and Engineering",
    institution: "Mahakal Institute of Technology and Management",
    institutionUrl: "https://mitujjain.ac.in/MITM/index",
    location: "Ujjain (M.P), India",
    period: "2021 – 2025",
    score: "7.0 CGPA",
    icon: "GraduationCap"
  },
  {
    degree: "Class XII (Senior Secondary)",
    field: "MP Board Science Stream",
    institution: "Kolping Convent Hr. Sec. School",
    institutionUrl: "https://kolpingconventkanasiya.in/",
    location: "Kanasiya, Ujjain (M.P), India",
    period: "2021",
    score: "84.4%",
    icon: "Award"
  },
  {
    degree: "Class X (Secondary)",
    field: "MP Board",
    institution: "Kolping Convent Hr. Sec. School",
    institutionUrl: "https://kolpingconventkanasiya.in/",
    location: "Kanasiya, Ujjain (M.P), India",
    period: "2019",
    score: "84.0%",
    icon: "BookOpen"
  }
];
