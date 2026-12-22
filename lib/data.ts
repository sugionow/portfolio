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
  resume: "/sugiono-cv.docx",
  intro:
    "I build enterprise web systems end to end: database design and REST APIs with Laravel, through to responsive React dashboards that real operational teams use every day.",
  about: [
    "I am a fullstack web developer with 3+ years of experience delivering enterprise applications using Laravel, PHP, React, MySQL, SQL Server, and REST APIs.",
    "My work covers recruitment, budgeting, incentive, claim, return management, sales monitoring, and asset management systems. I enjoy turning business requirements into stable systems that are structured, maintainable, and usable by real operational teams.",
  ],
};

export const stats = [
  { value: "3+", label: "Years of experience" },
  { value: "14+", label: "Systems delivered" },
  { value: "4", label: "Companies worked with" },
];

export const companies = [
  "PT Gloria Origita Cosmetics",
  "PT Speedlab Indonesia",
  "Maeum K-Food",
  "Can Creative Semarang",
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
      "A recruitment portal to manage vacancies, candidate pipelines, and hiring workflows in a more structured way.",
    url: "https://career.goc.co.id/",
  },
  {
    title: "Magnum Ink Tattoo Studio",
    ownership: "solo",
    category: "Freelance · Australian Client",
    image: "/magnumink-preview.png",
    tags: ["Laravel", "PHP", "Tailwind CSS"],
    description:
      "A freelance website for a custom tattoo studio on the Central Coast, NSW: portfolio gallery, artist profiles, tattoo styles, pricing, an enquiry flow and FAQs, managed from its own admin panel.",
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
      "A distributor return platform covering submission, tracking, and return history in one operational flow.",
  },
  {
    title: "GOECLAIM Claim Management",
    ownership: "team",
    role: "Fullstack Web Developer",
    category: "Claim Submission System",
    image: "/claim-preview.png",
    tags: ["Laravel", "PHP", "MySQL", "Bootstrap", "jQuery"],
    description:
      "A promo claim portal for distributors with document requirements, validation flow, and claim checking process.",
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
      "A sales info portal for field teams: beauty advisor attendance with check-in and check-out location and distance checks, approvals, promotions, transactions and reporting.",
  },
  {
    title: "Sales Monitoring Dashboard",
    ownership: "solo",
    category: "Sales Reporting Platform",
    image: "/monitoring-system.png",
    tags: ["Laravel", "SQL Server", "Reporting"],
    description:
      "A sales monitoring dashboard for tracking performance, reviewing operational sales data, and supporting faster reporting decisions.",
  },
  {
    title: "IT Asset Management System",
    ownership: "solo",
    category: "Internal Operations",
    image: "/images/asset-management.svg",
    tags: ["Laravel", "Bootstrap", "MySQL", "jQuery"],
    description:
      "Asset registration, lifecycle tracking, monitoring, and reporting for internal IT operations at PT Speedlab Indonesia.",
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
    period: "2023 - Present",
    location: "Jakarta, Indonesia",
    description:
      "Designed, developed, and maintained enterprise web applications using Laravel and modern JavaScript technologies while translating business requirements into reliable technical solutions.",
    points: [
      "Built REST APIs and integrated multiple internal systems",
      "Handled requirement analysis, troubleshooting, testing, and deployment support",
      "Delivered platforms for HR, sales, budgeting, claim, and operational workflows",
    ],
    tech: ["Laravel", "REST API", "React", "TypeScript", "MySQL", "SQL Server"],
  },
  {
    position: "IT Programmer",
    company: "PT Speedlab Indonesia",
    period: "2022 - 2023",
    location: "Indonesia",
    description:
      "Built an IT Asset Management System for internal operations, including tracking, monitoring, reporting, and user support.",
    points: [
      "Developed asset registration and lifecycle modules",
      "Designed tracking and reporting flows",
      "Provided operational support for users and management",
    ],
    tech: ["Laravel", "Bootstrap", "MySQL", "jQuery"],
  },
  {
    position: "Fullstack Developer",
    company: "Maeum K-Food",
    period: "2021",
    location: "Tegal, Indonesia",
    description:
      "Built a restaurant management system with QR code menus for Maeum K-Food, later recorded as a patent: Sistem Manajemen Restoran dengan Menu Kode QR pada Ma-eum K-Food.",
    points: [
      "Developed the restaurant management system end to end",
      "Implemented QR code menus for diners",
    ],
    tech: [] as string[],
  },
  {
    position: "Backend Web Developer Intern",
    company: "Can Creative Semarang",
    period: "2020",
    location: "Semarang, Indonesia",
    description:
      "Developed a document disposition management system using Laravel and strengthened core backend development fundamentals.",
    points: [
      "Built workflow-oriented backend features",
      "Implemented data structure for document routing",
    ],
    tech: ["Laravel", "PHP", "MySQL"],
  },
];

// From the LinkedIn profile (Licenses & certifications and Patents).
export const certificates: {
  title: string;
  kind: "Certificate" | "Patent";
  issuer?: string;
  year?: string;
  url: string | null;
  placeholder?: boolean;
}[] = [
  { title: "Sistem Manajemen Restoran dengan Menu Kode QR pada Ma-eum K-Food", kind: "Patent", url: null },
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
