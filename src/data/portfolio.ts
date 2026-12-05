
export const portfolioData = {
  personal: {
    name: "Rajesh Jadhav",
    role: "Software Engineer · Java backend",
    description: "Backend engineer building event-driven systems with Java, Spring Boot, Kafka and PostgreSQL.",
    location: "Pune, Maharashtra, India",
    email: "jadhavrz423@gmail.com",
    phone: "+91-9322850587",
    linkedin: "https://www.linkedin.com/in/rajeshjadhav057",
    github: "https://github.com/Rajjadhav423",
    medium: "https://medium.com/@jadhavrz423",
  },
  
  experiences: [
    {
      company: "Koshine Tech Labs",
      role: "Software Engineer",
      duration: "Nov 2025 – Present",
      location: "Pune, India",
      type: "Full-time",
      description: "Architecting scalable enterprise solutions on the Java backend ecosystem, driving product innovation for B2B SaaS platforms.",
      highlights: [
        {
          text: "Engineered 'Replydock', a multi-tenant customer communication platform integrating Slack & WhatsApp APIs, reducing response time by 60% across 500+ active users",
          metric: "60% faster response",
          icon: "rocket",
        },
        {
          text: "Architected event-driven microservices using Java, Spring Boot, Apache Kafka, and PostgreSQL, achieving 99.9% uptime and handling 10K+ daily message events",
          metric: "10K+ events/day",
          icon: "server",
        },
        {
          text: "Implemented OAuth 2.0 authentication flows and end-to-end encryption, ensuring SOC 2 compliance-ready security architecture",
          metric: "Enterprise-grade security",
          icon: "shield",
        },
      ],
      technologies: ["Java", "Spring Boot", "Spring Security", "Kafka", "PostgreSQL", "Docker"],
      color: "cyan",
    },
    {
      company: "Koshine Tech Labs",
      role: "Software Developer Intern",
      duration: "Feb 2025 – Oct 2025",
      location: "Pune, India",
      type: "Internship",
      description: "Accelerated from learning to shipping production-ready code within 4 weeks, contributing to core product features and platform reliability.",
      highlights: [
        {
          text: "Optimized PostgreSQL queries and implemented connection pooling, reducing database response time by 40% for high-traffic endpoints",
          metric: "40% faster queries",
          icon: "database",
        },
        {
          text: "Established CI/CD pipelines using GitHub Actions, achieving 95% test coverage and zero-downtime deployments",
          metric: "95% test coverage",
          icon: "check",
        },
        {
          text: "Spearheaded development of 'CRUDSpace', a multi-org Salesforce management tool handling metadata operations across 15+ connected orgs",
          metric: "15+ orgs managed",
          icon: "grid",
        },
        {
          text: "Built reusable React component library with TypeScript, adopted across 3 internal projects and reducing frontend dev time by 25%",
          metric: "25% dev time saved",
          icon: "code",
        },
      ],
      technologies: ["PostgreSQL", "GitHub Actions", "Prisma", "TypeScript", "React", "jsforce"],
      color: "blue",
    },
    {
      company: "BITS Pilani Goa Campus",
      role: "Research Intern",
      duration: "Jan 2025 – May 2025",
      location: "Goa, India",
      type: "Research",
      description: "Pioneered AI-driven research at India's premier technical institute, bridging machine learning with sustainable chemistry applications.",
      highlights: [
        {
          text: "Developed 'Predictive Lignin Dissolution Model' using fine-tuned LLMs, achieving 92% prediction accuracy for sustainable biomass processing",
          metric: "92% accuracy",
          icon: "brain",
        },
        {
          text: "Designed conversational AI chatbot for thermodynamic property prediction, processing 1000+ scientific queries with real-time analysis",
          metric: "1000+ queries processed",
          icon: "message",
        },
        {
          text: "Published research findings contributing to 2 ongoing academic papers on AI applications in green chemistry",
          metric: "2 academic papers",
          icon: "book",
        },
        {
          text: "Built data pipelines processing 50K+ experimental data points using Python, TensorFlow, and scikit-learn for interdisciplinary research",
          metric: "50K+ data points",
          icon: "chart",
        },
      ],
      technologies: ["Python", "TensorFlow", "scikit-learn", "LLMs", "Pandas", "NumPy"],
      color: "purple",
    },
  ],

  education: {
    degree: "Bachelor of Technology in Information Technology",
    university: "SGGS Institute of Engineering and Technology, Nanded",
    year: "2021 – 2025",
    cgpa: "CGPA: 7.94/10",
    certifications: [
      {
        title: "Java Application Development",
        issuer: "Innovative Products Workshop",
        year: "2023",
        color: "orange",
      },
      {
        title: "Salesforce Certified Administrator",
        issuer: "Salesforce",
        year: "2025",
        color: "cyan",
      },
      {
        title: "Salesforce AI Associate",
        issuer: "Salesforce",
        year: "2025",
        color: "purple",
      },
      {
        title: "Salesforce Agentforce",
        issuer: "Salesforce",
        year: "2025",
        color: "pink",
      },
      {
        title: "Full Stack Web Development (MERN)",
        issuer: "Certification Course",
        year: "2024",
        color: "blue",
      },
      {
        title: "Introduction to Programming Using Python",
        issuer: "Certification",
        year: "Completed",
        color: "green",
      },
    ],
    coursework: [
      "Data Structures & Algorithms",
      "Database Management",
      "Software Engineering",
      "Computer Networks",
      "Machine Learning",
      "Object Oriented Programming",
    ]
  },

  // Java first. "Currently learning" holds course topics not yet used in a project;
  // move an item up into a real group once you've built something with it.
  skills: [
    {
      title: "Java & Spring",
      skills: ["Java 21", "Spring Boot", "Spring Security (OAuth2 resource server)", "Spring Data JPA / Hibernate", "Flyway", "Gradle", "JUnit"],
    },
    {
      title: "Databases",
      skills: ["PostgreSQL", "MySQL", "MongoDB", "SQL"],
    },
    {
      title: "Backend & messaging",
      skills: ["REST API design", "Apache Kafka", "Microservices", "OAuth 2.0", "JWT"],
    },
    {
      title: "Cloud & DevOps",
      skills: ["Docker", "GitHub Actions", "Azure App Service", "AWS", "Vercel", "Git"],
    },
    {
      title: "Also shipped with",
      skills: ["Node.js", "Express", "TypeScript", "Prisma", "React", "Next.js", "Python"],
    },
    {
      title: "Currently learning",
      skills: [
        "Spring Cloud (Eureka, Config, Gateway)",
        "Resilience4J",
        "Kafka Streams",
        "Redis caching and distributed locks",
        "CQRS, Saga and Outbox with Debezium",
        "Testcontainers and Mockito",
        "Observability (Micrometer, Prometheus, OpenTelemetry)",
      ],
    },
    {
      title: "Salesforce",
      skills: ["Apex", "LWC", "SOQL/SOSL", "jsforce", "Salesforce Admin"],
    },
  ],

  // Descriptions follow each project's own README; keep them in sync when the projects change.
  projects: [
    {
      title: "Replydock",
      status: "Production",
      date: "Nov 2025 – now",
      description: "A multi-tenant customer communication platform built at Koshine Tech Labs that brings Slack and WhatsApp conversations into one place, so support teams answer faster from a single inbox.",
      details: [
        "Event-driven Spring Boot microservices communicating over Apache Kafka, with PostgreSQL for storage",
        "Integrations with the Slack and WhatsApp APIs for two-way messaging",
        "OAuth 2.0 authentication with Spring Security",
      ],
      tech: ["Java", "Spring Boot", "Spring Security", "Kafka", "PostgreSQL", "Docker"],
    },
    {
      title: "CareerPilot",
      status: "In progress",
      date: "Oct 2026 – now",
      description: "A personal job-search assistant: discover open tech roles from public company job boards (Greenhouse, Lever, Ashby), track applications on a board, send reviewed application emails from your own Gmail, and generate resume PDFs that can be saved to Google Drive. Nothing is sent without explicit approval, and it never invents experience.",
      details: [
        "API built in Java 21 and Spring Boot: Spring Security as an OAuth2 resource server (Clerk tokens), JPA with PostgreSQL and Flyway migrations, and a resume PDF engine on OpenHTMLtoPDF; deployed to Azure App Service through GitHub Actions",
        "Later ported the API to Node.js and Express (TypeScript, Prisma) to cut hosting costs; that version runs today",
        "Web app: Next.js (App Router), TypeScript, Tailwind CSS, Clerk sign-in",
        "MCP server: exposes the API to AI clients such as Claude and Cursor over Streamable HTTP with Clerk OAuth, forwarding only the user's own token; sending email is a two-step prepare-then-confirm flow",
      ],
      tech: ["Java 21", "Spring Boot", "Spring Security", "PostgreSQL", "Flyway", "Next.js", "Node.js", "MCP"],
      links: [
        { label: "Java API", href: "https://github.com/Rajjadhav423/CareerPilot/tree/main/server" },
        { label: "App", href: "https://github.com/Rajjadhav423/CareerPilot/tree/main/client" },
        { label: "Node.js API", href: "https://github.com/Rajjadhav423/careerpilotbackend" },
        { label: "MCP server", href: "https://github.com/Rajjadhav423/CareerPilot-MCP" },
      ],
    },
    {
      title: "PocketCloud",
      status: "In progress",
      date: "Nov 2026 – now",
      description: "A self-hosted mini PaaS, a tiny Vercel/Heroku, built to learn how deployment platforms work end to end. The target host is a spare ARM64 Android phone running Termux.",
      details: [
        "Control-plane REST API for projects and deployments, with RFC 9457 problem+json errors",
        "Build worker that claims queued deployments with SELECT … FOR UPDATE SKIP LOCKED, clones the repo, detects the framework (static site or Node.js), runs the build and stores the log",
        "Next: a runtime supervisor, a router with zero-downtime switching, then deploying on the phone",
      ],
      tech: ["Java 21", "Spring Boot", "PostgreSQL", "Flyway", "JPA", "Next.js"],
      links: [{ label: "Code", href: "https://github.com/Rajjadhav423/pocketcloud" }],
    },
    {
      title: "Cloud Force CRM Manager (CFCRM)",
      date: "May 2025",
      description: "AI-powered Salesforce CRM platform with Sales Cloud & Service Cloud support, natural language query assistant, schema visualization, multi-org management, and secure OAuth authentication.",
      tech: ["Next.js", "jsforce", "Salesforce API", "AI Integration", "Tailwind CSS"],
    },
  ] as Project[],
};

type Project = {
  title: string;
  status?: string;
  date: string;
  description: string;
  details?: string[];
  tech: string[];
  links?: { label: string; href: string }[];
};
