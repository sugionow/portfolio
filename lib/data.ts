export const profile = {
  name: "Sugiono",
  title: "Backend Web Developer",
  photo: "/images/sugiono-photo.jpg",
  location: "Jakarta, Indonesia",
  email: "soegiono1998@gmail.com",
  github: "https://github.com/sugionow",
  linkedin: "https://linkedin.com/in/sugiono-gio-b92b2617b",
  resume: "/sugiono-cv.docx",
  intro:
    "Backend-first developer building enterprise systems, internal dashboards, REST APIs, and modern operational workflows with Laravel, PHP, and React.",
  about: [
    "I am a backend web developer with 3+ years of experience delivering enterprise applications using Laravel, PHP, React, MySQL, SQL Server, and REST APIs.",
    "My work covers recruitment, budgeting, incentive, claim, return management, sales monitoring, and asset management systems. I enjoy turning business requirements into stable systems that are structured, maintainable, and usable by real operational teams.",
  ],
};

export const stats = [
  { value: "3+", label: "Years of experience" },
  { value: "7+", label: "Enterprise systems delivered" },
  { value: "3", label: "Companies worked with" },
];

export const companies = [
  "PT Gloria Origita Cosmetics",
  "PT Speedlab Indonesia",
  "Can Creative Semarang",
];

const devicon = (path: string) =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${path}`;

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

export const services = [
  {
    title: "Backend Systems",
    description:
      "Designing maintainable Laravel backends, relational database structures, secure APIs, and internal systems that support real operational workflows.",
    tools: ["Laravel", "PHP", "REST API", "MySQL", "SQL Server", "FilamentPHP", "Laravel Sanctum", "Pusher", "Composer"],
  },
  {
    title: "Full-Stack Delivery",
    description:
      "Connecting backend logic to responsive user interfaces, dashboards, forms, and reporting views using modern frontend tooling.",
    tools: ["React", "TypeScript", "JavaScript", "Tailwind CSS", "Bootstrap", "Axios", "Alpine.js", "Git", "Linux"],
  },
];

export const projects = [
  {
    title: "GOC Career Portal",
    category: "Recruitment Platform",
    image: "/career-preview.png",
    tags: ["Laravel", "MySQL", "REST API", "Tailwind CSS"],
    description:
      "A recruitment portal to manage vacancies, candidate pipelines, and hiring workflows in a more structured way.",
  },
  {
    title: "E-Retur Management System",
    category: "Return Workflow Platform",
    image: "/eretur-preview.png",
    tags: ["Laravel", "MySQL", "JavaScript"],
    description:
      "A distributor return platform covering submission, tracking, and return history in one operational flow.",
  },
  {
    title: "GOECLAIM Claim Management",
    category: "Claim Submission System",
    image: "/claim-preview.png",
    tags: ["Laravel", "PHP", "MySQL"],
    description:
      "A promo claim portal for distributors with document requirements, validation flow, and claim checking process.",
  },
  {
    title: "Sales Monitoring Dashboard",
    category: "Sales Reporting Platform",
    image: "/monitoring-system.png",
    tags: ["Laravel", "SQL Server", "Reporting"],
    description:
      "A sales monitoring dashboard for tracking performance, reviewing operational sales data, and supporting faster reporting decisions.",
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

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];
