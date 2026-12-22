export const profile = {
  name: "Sugiono",
  title: "Fullstack Developer",
  photo: "/images/sugiono-hero.webp",
  photoAbout: "/images/sugiono-pose-1.webp",
  photoContact: "/images/sugiono-pose-3.webp",
  photoCta: "/images/sugiono-pose-4.webp",
  location: "Jakarta, Indonesia",
  email: "soegiono1998@gmail.com",
  github: "https://github.com/sugionow",
  linkedin: "https://linkedin.com/in/sugiono-gio-b92b2617b",
  resume: "/sugiono-cv.pdf",
  intro:
    "I build enterprise web systems end to end: database design and REST APIs with Laravel, through to responsive React dashboards that real operational teams use every day.",
  about: [
    "I am a full-stack web developer with 4 years of experience building business applications, from Laravel REST APIs and SQL databases to React and Bootstrap interfaces.",
    "I have replaced paper, email and Excel work with online systems for recruitment, returns, promo claims and sales reporting, and I work end to end, from requirements to deployment.",
  ],
};

export const stats = [
  { value: "4+", label: "Years of experience" },
  { value: "14+", label: "Systems delivered" },
  { value: "5", label: "Companies worked with" },
];

export const companies = [
  "PT Gloria Origita Cosmetics",
  "Magnum Ink Tattoo Studio",
  "Speedlab Indonesia",
  "Maeum K-Food",
  "CAN Creative",
];

// Devicon SVGs (MIT), self-hosted in public/icons.
const devicon = (path: string) =>
  `/icons/${path.split("/")[0]}.svg`;

export const techStack = [
  { name: "Laravel", icon: devicon("laravel/laravel-original.svg"), note: "Backend framework" },
  { name: "PHP", icon: devicon("php/php-original.svg"), note: "Server-side language" },
  { name: "React", icon: devicon("react/react-original.svg"), note: "UI library" },
  { name: "TypeScript", icon: devicon("typescript/typescript-original.svg"), note: "Typed JavaScript" },
  { name: "JavaScript", icon: devicon("javascript/javascript-original.svg"), note: "Web language" },
  { name: "Tailwind CSS", icon: devicon("tailwindcss/tailwindcss-original.svg"), note: "Utility-first CSS" },
  { name: "MySQL", icon: devicon("mysql/mysql-original.svg"), note: "Relational database" },
  { name: "SQL Server", icon: devicon("microsoftsqlserver/microsoftsqlserver-original.svg"), note: "Enterprise database" },
  { name: "Git", icon: devicon("git/git-original.svg"), note: "Version control" },
  { name: "Linux", icon: devicon("linux/linux-original.svg"), note: "Server environment" },
  { name: "Nginx", icon: devicon("nginx/nginx-original.svg"), note: "Web server" },
  { name: "Bootstrap", icon: devicon("bootstrap/bootstrap-original.svg"), note: "CSS framework" },
  { name: "Vite", icon: devicon("vitejs/vitejs-original.svg"), note: "Build tool" },
  { name: "Postman", icon: devicon("postman/postman-original.svg"), note: "API testing" },
];

// Skill chips floating around the hero photo (left: frontend & data, right: backend)
export const heroSkills = [
  { name: "React", icon: "/icons/react.svg", side: "left" },
  { name: "TypeScript", icon: "/icons/typescript.svg", side: "left" },
  { name: "Tailwind CSS", icon: "/icons/tailwindcss.svg", side: "left" },
  { name: "MySQL", icon: "/icons/mysql.svg", side: "left" },
  { name: "Laravel", icon: "/icons/laravel.svg", side: "right" },
  { name: "PHP", icon: "/icons/php.svg", side: "right" },
  { name: "REST API", icon: null, side: "right" },
  { name: "SQL Server", icon: "/icons/microsoftsqlserver.svg", side: "right" },
] as const;

export const services = [
  {
    key: "frontend",
    title: "Frontend Development",
    description:
      "Responsive interfaces, dashboards, forms, and reporting views that make complex business data easy to work with.",
    tools: ["React", "TypeScript", "JavaScript", "Tailwind CSS", "Bootstrap", "Alpine.js", "Axios"],
  },
  {
    key: "backend",
    title: "Backend & API",
    description:
      "Maintainable Laravel backends, secure REST APIs, authentication, real-time events, and integrations between internal systems.",
    tools: ["Laravel", "PHP", "REST API", "FilamentPHP", "Laravel Sanctum", "Pusher", "Composer"],
  },
  {
    key: "data",
    title: "Database & Deployment",
    description:
      "Relational schema design, reporting queries, and getting applications running reliably on Linux servers.",
    tools: ["MySQL", "SQL Server", "Git", "Linux", "Nginx", "Vite", "Postman"],
  },
];

export type Project = {
  title: string;
  category: string;
  image: string | null;
  /** "solo": built end to end by me. "team": collaboration, with my role. "maintained": an existing system I maintain and extend. */
  ownership: "solo" | "team" | "maintained";
  role?: string;
  tags: string[];
  description: string;
  /** Public live site, shown as a "Live site" link on the card. */
  url?: string;
  placeholder?: boolean;
};

export const projects: Project[] = [
  {
    title: "GOC Career Portal",
    ownership: "solo",
    category: "Recruitment Platform",
    image: "/career-portal.png",
    tags: ["Laravel", "React", "React Router", "PHP", "MySQL"],
    description:
      "Online applications, a hiring pipeline HR can monitor in one place, and psychometric tests with automatic scoring and candidate snapshots, replacing manual candidate screening.",
    url: "https://career.goc.co.id/",
  },
  {
    title: "Magnum Ink Tattoo Studio",
    ownership: "solo",
    category: "Freelance · Australian Client",
    image: "/magnumink-preview.png",
    tags: ["Laravel", "Filament", "PHP", "Tailwind CSS"],
    description:
      "A freelance website for a custom tattoo studio on the Central Coast, NSW: portfolio gallery, artist profiles, tattoo styles, pricing, an enquiry flow and FAQs, managed from a staff admin panel.",
    url: "https://magnumink.com.au/",
  },
  {
    title: "Nerman Brand Website",
    ownership: "solo",
    category: "Brand Website",
    image: "/nerman-preview.png",
    tags: ["WordPress", "Elementor", "PHP", "MySQL", "Swiper"],
    description:
      "The official site for Nerman, a men's personal care brand: product pages, articles and tips, and store information.",
    url: "https://nerman.id/",
  },
  {
    title: "SAP Integration Hub",
    ownership: "solo",
    category: "Integration Monitoring",
    image: "/sap-hub-preview.png",
    tags: ["Laravel", "Filament", "Livewire", "Tailwind CSS", "Pusher", "SAP"],
    description:
      "A REST API layer over SAP functions for work orders and shipping preparations, with a dashboard that logs every request by client, endpoint, SAP function and HTTP status, plus CSV export.",
  },
  {
    title: "E-Retur Management System",
    ownership: "solo",
    category: "Return Workflow Platform",
    image: "/eretur-preview.png",
    tags: ["Laravel", "Filament", "Livewire", "Tailwind CSS", "Pusher", "MySQL"],
    description:
      "Replaces paper and email with 8 tracked approval stages, handling 490+ returns from 50+ distributor branches.",
  },
  {
    title: "GOECLAIM Claim Management",
    ownership: "team",
    role: "Fullstack Web Developer",
    category: "Claim Submission System",
    image: "/claim-preview.png",
    tags: ["Laravel", "PHP", "MySQL", "Bootstrap", "jQuery"],
    description:
      "Online promo claims with document checks and tracking for 200+ listed distributor branches, replacing paper and email claims.",
    url: "https://promo.goc.co.id/",
  },
  {
    title: "GOC Sales Info",
    ownership: "team",
    role: "Fullstack Web Developer",
    category: "Sales Force Portal",
    image: "/gsi-preview.png",
    tags: ["Laravel", "PHP", "Bootstrap", "jQuery", "Select2"],
    description:
      "A sales portal where around 400 beauty advisors record attendance with location checks, alongside approvals, promotions and transactions.",
  },
  {
    title: "Sales Monitoring Dashboard",
    ownership: "solo",
    category: "Sales Reporting Platform",
    image: "/monitoring-system.png",
    tags: ["Laravel", "SQL Server", "Reporting"],
    description:
      "Sales reporting across sales, outlet, product and region data in seconds, instead of hours in Excel.",
  },
  {
    title: "IT Asset Management System",
    ownership: "solo",
    category: "Internal Operations",
    image: "/images/asset-management.svg",
    tags: ["Laravel", "Bootstrap", "MySQL", "jQuery"],
    description:
      "Asset registration, monitoring, tracking and reporting in 4 modules for internal IT operations at Speedlab Indonesia.",
  },
  {
    title: "GoBIP Budgeting System",
    ownership: "maintained",
    category: "Budgeting Information System",
    image: "/gobip-preview.png",
    tags: ["Laravel", "PHP", "Bootstrap", "jQuery", "D3.js"],
    description:
      "GOC's budgeting information system (Go-BIP v3.0) for planning and tracking budgets. I maintain it and add new features.",
  },
  {
    title: "STM Uploader",
    ownership: "maintained",
    category: "SAP Data Integration",
    image: "/stm-preview.png",
    tags: ["PHP", "Bootstrap", "jQuery", "Chart.js", "SAP"],
    description:
      "Pulls data from SAP and generates SAP cubes, with master data, settings and transaction modules. I maintain it and add new features.",
  },
  {
    title: "DDP Weekly Reporting",
    ownership: "maintained",
    category: "Sales Reporting",
    image: "/ddp-preview.png",
    tags: ["PHP", "Bootstrap", "jQuery", "Chart.js", "Moment.js"],
    description:
      "Weekly DDP input and targets per salesperson and focus product, with search, filters, print and Excel export. I maintain it and add new features.",
  },
  {
    title: "Outlet Apps",
    ownership: "maintained",
    category: "Outlet CRM",
    image: "/outlet-preview.png",
    tags: ["Laravel", "PHP", "Bootstrap", "jQuery", "Select2"],
    description:
      "An outlet CRM with master data for regions, distributors, areas, cities, outlets and outlet groups. I maintain it and add new features.",
  },
  {
    title: "Incentive Management System",
    ownership: "maintained",
    category: "Sales Incentives",
    image: "/incentive-preview.png",
    tags: ["Laravel", "PHP", "Bootstrap", "jQuery", "Chart.js"],
    description:
      "GOIS: monthly incentives per salesperson by position and business line, with processing and locking, monitoring, forms and reports. I maintain it and add new features.",
  },
  {
    title: "Deposit Slip Management System",
    ownership: "maintained",
    category: "Finance Operations",
    image: "/eslip-preview.png",
    tags: ["Laravel", "PHP", "Bootstrap", "jQuery", "D3.js"],
    description:
      "e-Slip: bank deposit and transfer slips for BCA, Panin and Mandiri, with monthly recaps, receivers and usage charts. I maintain it and add new features.",
  },
  // ---- [isi] Slot project baru: ganti isinya dengan project asli, lalu hapus "placeholder: true" ----
  {
    title: "[isi] Nama project solo",
    category: "[isi] Kategori",
    image: null,
    ownership: "solo",
    tags: ["[isi]", "[isi]"],
    description: "[isi] Satu atau dua kalimat: masalah yang diselesaikan dan untuk siapa.",
    placeholder: true,
  },
  {
    title: "[isi] Nama project kolaborasi",
    category: "[isi] Kategori",
    image: null,
    ownership: "team",
    role: "[isi] Peran Anda di tim",
    tags: ["[isi]", "[isi]"],
    description: "[isi] Satu atau dua kalimat: masalah yang diselesaikan dan untuk siapa.",
    placeholder: true,
  },
];

export const experiences = [
  {
    position: "IT Programmer",
    company: "PT Gloria Origita Cosmetics",
    period: "Aug 2023 - Present",
    location: "Jakarta, Indonesia",
    description:
      "Built 6 internal applications and maintained 6 more, supporting HR, sales, finance and distributor operations at a company with 990+ employees.",
    points: [
      "GOC Career Portal: online applications, a hiring pipeline HR monitors in one place, and psychometric tests with automatic scoring, queue jobs and candidate snapshots",
      "Sales Monitoring Dashboard: sales reporting cut from hours in Excel to seconds",
      "E-Retur: 8 tracked approval stages for 490+ returns from 50+ distributor branches",
      "Co-developed GOECLAIM for 200+ distributor branches and GOC Sales Info for around 400 beauty advisors",
      "SAP Integration Hub: a Laravel REST API for SAP work orders and shipping with request logs",
    ],
    tech: ["Laravel", "React", "Filament", "Livewire", "MySQL", "SQL Server"],
  },
  {
    position: "Full-Stack Developer (Freelance)",
    company: "Magnum Ink Tattoo Studio",
    period: "Dec 2026 - Present",
    location: "Australia",
    description:
      "Building a website for an Australian client, with a portfolio gallery, artist profiles, an enquiry flow and a staff admin panel.",
    points: [] as string[],
    tech: ["Laravel", "Filament", "Tailwind CSS"],
  },
  {
    position: "IT Staff (Contract)",
    company: "Speedlab Indonesia",
    period: "Dec 2022 - Jun 2023",
    location: "Jakarta, Indonesia",
    description:
      "Built and supported an IT Asset Management System covering asset registration, monitoring, tracking and reporting in 4 modules.",
    points: [] as string[],
    tech: ["Laravel", "Bootstrap", "MySQL"],
  },
  {
    position: "Full-Stack Developer (Freelance)",
    company: "Maeum K-Food",
    period: "Oct 2021 - Dec 2021",
    location: "Tegal, Indonesia",
    description:
      "Developed a restaurant system where diners scan a table QR code, order from the menu and check out, and waiters serve to the table.",
    points: ["Registered as a copyrighted program (No. EC00202240341, 2022)"],
    tech: [] as string[],
  },
  {
    position: "Backend Developer (Intern)",
    company: "CAN Creative",
    period: "Aug 2020 - Oct 2020",
    location: "Semarang, Indonesia",
    description: "Developed a Laravel and MySQL application to digitize the routing of company letters.",
    points: [] as string[],
    tech: ["Laravel", "MySQL"],
  },
];

// From the LinkedIn profile and the CV (copyright registration and certificates).
export const certificates: {
  title: string;
  kind: "Certificate" | "Copyright";
  issuer?: string;
  year?: string;
  url: string | null;
  placeholder?: boolean;
}[] = [
  { title: "Sistem Manajemen Restoran dengan Menu Kode QR pada Ma-eum K-Food", kind: "Copyright", issuer: "No. EC00202240341", year: "2022", url: null },
  { title: "Belajar Penerapan Data Science dengan Microsoft Fabric dan Membangun Aplikasi Gen AI dengan Microsoft Azure", kind: "Certificate", issuer: "Microsoft Elevate", year: "Oct 2026", url: null },
  { title: "Membangun Aplikasi Gen AI dengan Microsoft Azure", kind: "Certificate", issuer: "Dicoding Indonesia", year: "Sep 2026", url: "https://www.dicoding.com/certificates/L4PQWQ894PO1" },
  { title: "Belajar Penerapan Data Science dengan Microsoft Fabric", kind: "Certificate", issuer: "Dicoding Indonesia", year: "Sep 2026", url: "https://www.dicoding.com/certificates/07Z6Q8Q5RZQR" },
  { title: "Belajar Machine Learning untuk Pemula", kind: "Certificate", issuer: "Dicoding Indonesia", year: "Sep 2026", url: "https://www.dicoding.com/certificates/6RPNOWQN5X2M" },
  { title: "Belajar Dasar Cloud dan Gen AI di AWS", kind: "Certificate", issuer: "Dicoding Indonesia", year: "Sep 2026", url: "https://www.dicoding.com/certificates/81P2KGM4QXOY" },
  { title: "Memulai Pemrograman dengan Python", kind: "Certificate", issuer: "Dicoding Indonesia", year: "Sep 2026", url: "https://www.dicoding.com/certificates/ERZR702KNZYV" },
  { title: "IELTS Introduction", kind: "Certificate", issuer: "MySkill", year: "Sep 2026", url: null },
  { title: "Spec-Driven Development dengan Kiro", kind: "Certificate", issuer: "Dicoding Indonesia", year: "Aug 2026", url: "https://www.dicoding.com/certificates/JLX1KG2K5P72" },
];

// What I'm learning now, following on from the 2026 certificates.
export const learning: {
  topic: string;
  note: string;
  status: "Learning" | "Exploring" | "Building";
  placeholder?: boolean;
}[] = [
  {
    topic: "Generative AI in business apps",
    note: "Taking the Azure and AWS Gen AI courses further: where LLM features such as search, summaries and assistants fit inside internal Laravel and React systems.",
    status: "Learning",
  },
  {
    topic: "Data science and machine learning",
    note: "Microsoft Fabric and ML fundamentals, aimed at smarter reporting on the sales and operational data I already work with.",
    status: "Exploring",
  },
  {
    topic: "Spec-driven development",
    note: "Writing the spec before the code with Kiro, so AI-assisted features stay planned, reviewable and easy to maintain.",
    status: "Learning",
  },
];


// Absolute hash links so the menu also works from /blog pages
export const navLinks = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Portfolio", href: "/#portfolio" },
  { label: "Experience", href: "/#experience" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/#contact" },
];
