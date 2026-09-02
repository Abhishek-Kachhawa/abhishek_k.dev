export const personalDetails = {
  name: "Abhishek Kachhawa",
  role: "Sr. Flutter Developer & Full-Stack Engineer",
  tagline: "Building scalable Android, iOS & Web applications with 15+ live apps delivered on Google Play Store.",
  location: "Indore / Ujjain (M.P), India",
  email: "abhishekkachhawa1205@gmail.com",
  phone: "+91 9644782290",
  github: "https://github.com/",
  linkedin: "https://linkedin.com/in/",
  portfolio: "https://abhishekkachhawa.dev",
  resumeUrl: "/Abhishek Kachhawa Resume o.pdf",
  profileImage: "/profile-image.jpeg",
  summary: `Dedicated Flutter Developer with hands-on experience in building and deploying scalable Android and iOS applications. Proficient in Flutter, Dart, Provider, Firebase, Socket.IO, with experience delivering 15+ live applications on the Google Play Store. Experienced in developing responsive UI, REST API integrations, real-time communication, push notifications, local storage, payment gateways, and third-party integrations. Also proficient in MERN stack development (React.js, Node.js, Express.js, Tailwind CSS).`,
  stats: [
    { label: "Live Play Store Apps", value: "15+", icon: "Smartphone" },
    { label: "Years Experience", value: "2+", icon: "Briefcase" },
    { label: "Production Projects", value: "12+", icon: "Layers" },
    { label: "Platforms Supported", value: "iOS, Android, Web", icon: "Globe" },
  ]
};

export const skillCategories = [
  {
    title: "Mobile Development & Flutter",
    icon: "Smartphone",
    skills: [
      { name: "Flutter", level: 95, highlight: true },
      { name: "Dart", level: 95, highlight: true },
      { name: "Push Notifications (FCM)", level: 90 },
      { name: "Socket.IO & Realtime Chat", level: 90 },
      { name: "Google Maps Integration", level: 88 },
      { name: "Razorpay Payment Gateway", level: 85 },
      { name: "Hive & SQLite Local DB", level: 85 },
      { name: "REST APIs Integration", level: 95 },
    ]
  },
  {
    title: "State Management",
    icon: "Cpu",
    skills: [
      { name: "Provider", level: 95, highlight: true },
      { name: "GetX", level: 90 },
      { name: "BLoC", level: 85 },
      { name: "Riverpod", level: 85 },
    ]
  },
  {
    title: "Web & Backend Engineering",
    icon: "Code",
    skills: [
      { name: "React.js", level: 88, highlight: true },
      { name: "Node.js & Express.js", level: 85, highlight: true },
      { name: "Adonis.js", level: 80 },
      { name: "Tailwind CSS", level: 90 },
      { name: "JavaScript / TypeScript", level: 88 },
      { name: "HTML5 / CSS3", level: 90 },
    ]
  },
  {
    title: "Databases & Cloud Tools",
    icon: "Database",
    skills: [
      { name: "MongoDB", level: 85 },
      { name: "MySQL", level: 85 },
      { name: "Firebase (Auth, FCM, Firestore)", level: 90, highlight: true },
      { name: "Git & GitHub", level: 92 },
      { name: "Postman", level: 90 },
      { name: "Android Studio & Xcode", level: 90 },
    ]
  },
  {
    title: "Programming Languages & Core",
    icon: "Terminal",
    skills: [
      { name: "Dart", level: 95 },
      { name: "Java", level: 85 },
      { name: "Kotlin (Android)", level: 82 },
      { name: "Swift (iOS)", level: 78 },
      { name: "JavaScript / TypeScript", level: 88 },
      { name: "OOPs & Data Structures", level: 90 },
    ]
  }
];

export const experiences = [
  {
    id: "acore",
    role: "Sr. Flutter Developer",
    company: "Acore IT Hub Pvt Ltd",
    location: "Indore (M.P), India",
    period: "July 2025 – Present",
    current: true,
    description: "Leading mobile app development lifecycle across cross-platform Flutter applications for high-traffic super apps, real estate platforms, and creator collaboration ecosystems.",
    keyAchievements: [
      "Engineered full-stack real-time tracking, booking, and parcel delivery flows in Tryde multi-service super app.",
      "Developed web counterpart for TickVia recharge super app using React.js and Tailwind CSS.",
      "Integrated Google Maps SDK, Razorpay payment gateway, and Socket.IO real-time features across multiple live apps.",
      "Delivered production-grade Android & iOS builds to Google Play Store and Apple App Store."
    ],
    projectsHighlighted: ["Tryde", "TickVia", "Gharzo Reality", "Brand2Creator", "MOYO INTERNATIONAL", "NearProp", "Aass Pass"]
  },
  {
    id: "yug",
    role: "Jr. Software Engineer",
    company: "Yug TechnoSoft",
    location: "Indore (M.P), India",
    period: "Jan 2025 – Jun 2025",
    current: false,
    description: "Developed business networking, inventory, and POS billing applications tailored for SMEs and professional organizations.",
    keyAchievements: [
      "Built secure backend REST APIs and interactive UI for Sahi Click business networking platform.",
      "Designed multilingual POS billing & GST invoicing workflows in AppVyapar and BillBook.",
      "Implemented real-time database synchronizations and ledger tracking."
    ],
    projectsHighlighted: ["Sahi Click", "AppVyapar", "BillBook"]
  },
  {
    id: "fxbyes",
    role: "MERN Stack Intern",
    company: "FxByes Technologies Pvt Ltd",
    location: "Indore (M.P), India",
    period: "Mar 2024 – Aug 2024",
    current: false,
    description: "Assisted in building dynamic web and mobile applications using MERN stack and real-time database integrations.",
    keyAchievements: [
      "Developed Cricksage live cricket scoring and match-tracking application.",
      "Implemented comment discussions, real-time match stats, and user profile management."
    ],
    projectsHighlighted: ["Cricksage"]
  }
];

export const projects = [
  {
    id: "tryde",
    title: "Tryde - Multi-Service Super App",
    category: "Mobile Apps",
    type: "Android, iOS & Web Super App",
    company: "Acore IT Hub Pvt Ltd",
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
    id: "gharzo-reality",
    title: "Gharzo Reality",
    category: "Mobile Apps",
    type: "Real Estate & Property Discovery",
    company: "Acore IT Hub Pvt Ltd",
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
    id: "cricksage",
    title: "Cricksage",
    category: "Mobile Apps",
    type: "Live Cricket Match Tracking",
    company: "FxByes Technologies Pvt Ltd",
    description: "Cricket scoring and match-tracking app where users can follow live matches, score updates, match statistics, and participate in community comments.",
    highlights: [
      "Real-time ball-by-ball updates using WebSockets.",
      "Interactive commentary and live fan discussion forum."
    ],
    tags: ["React.js", "Node.js", "MongoDB", "Socket.IO", "Express.js"],
    gradient: "from-cyan-500 via-blue-600 to-indigo-600",
    featured: false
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
    location: "Ujjain (M.P), India",
    period: "2021 – 2025",
    score: "7.0 CGPA",
    icon: "GraduationCap"
  },
  {
    degree: "Class XII (Senior Secondary)",
    field: "MP Board Science Stream",
    institution: "Kolping Convent Hr. Sec. School",
    location: "Kanasiya, Ujjain (M.P), India",
    period: "2021",
    score: "84.4%",
    icon: "Award"
  },
  {
    degree: "Class X (Secondary)",
    field: "MP Board",
    institution: "Kolping Convent Hr. Sec. School",
    location: "Kanasiya, Ujjain (M.P), India",
    period: "2019",
    score: "84.0%",
    icon: "BookOpen"
  }
];
