export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: 'web' | 'mobile' | 'fullstack';
  summary: string;
  description: string;
  technologies: string[];
  features: string[];
  color: string;
  demoType: 'none' | 'lms' | 'chat';
  liveUrl?: string;
  repoUrl?: string;
}

export interface SkillCategory {
  title: string;
  icon: string;
  skills: { name: string; level: number; color: string; description: string }[];
}

export const portfolioData = {
  personal: {
    name: "Arjun Prasad Chaudhary",
    location: "Nepal 🇳🇵",
    age: 21,
    email: "arjunpsd2020@gmail.com",
    role: "Full-Stack Web & Mobile Developer",
    tagline: "Architecting interactive web applications, graph-based hierarchies, and real-time mobile apps.",
    bio: "Namaste! I'm a 21-year-old passionate software developer based in Nepal. I specialize in building highly scalable web and mobile applications using modern frameworks like Next.js, React, and Flutter. I love solving complex engineering challenges, whether it's modeling organizational trees with Neo4j & React Flow or securing APIs with advanced tokens like PASETO and JWT.",
    defaultAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80"
  },
  skillsCategories: [
    {
      title: "Frontend Development",
      icon: "Layout",
      skills: [
        { name: "Next.js", level: 95, color: "bg-[#e8edf3] text-[#294d73] border-[#cbd3dd]", description: "App router, SSR/SSG, server actions, API routes optimization" },
        { name: "React", level: 92, color: "bg-[#e8edf3] text-[#294d73] border-[#cbd3dd]", description: "Hooks, custom state management, component lifecycle, virtual DOM" },
        { name: "React Flow", level: 88, color: "bg-[#e8edf3] text-[#294d73] border-[#cbd3dd]", description: "Custom nodes, edge routing, interactive graph hierarchy visualizations" },
        { name: "Tailwind CSS", level: 95, color: "bg-[#e8edf3] text-[#294d73] border-[#cbd3dd]", description: "Responsive layouts, utility-first design, animations, dark mode" },
        { name: "HTML & CSS", level: 98, color: "bg-[#f1ebe3] text-[#8a6238] border-[#ded3c5]", description: "Semantic markup, CSS grid & flexbox, accessibility standards" },
        { name: "JavaScript", level: 92, color: "bg-[#f1ebe3] text-[#8a6238] border-[#ded3c5]", description: "ES6+, async/await, closures, prototypes, DOM manipulation" }
      ]
    },
    {
      title: "Backend & Databases",
      icon: "Database",
      skills: [
        { name: "Next.js API", level: 90, color: "bg-[#e7e9ed] text-[#4d5968] border-[#cbd3dd]", description: "RESTful endpoints, middleware, serverless functions, rate limiting" },
        { name: "MongoDB", level: 88, color: "bg-[#edf1eb] text-[#52765d] border-[#d0dbcc]", description: "Mongoose ODM, schemas, indexing, aggregation pipelines" },
        { name: "Neo4j", level: 85, color: "bg-[#e8edf3] text-[#294d73] border-[#cbd3dd]", description: "Cypher query language, graph data modeling, nodes & relationships" },
      ]
    },
    {
      title: "Mobile Development",
      icon: "Smartphone",
      skills: [
        { name: "Flutter", level: 85, color: "bg-[#e8edf3] text-[#294d73] border-[#cbd3dd]", description: "Cross-platform mobile apps, Dart, beautiful custom widgets, Provider/Bloc" },
        { name: "Java (Android)", level: 88, color: "bg-[#edf1eb] text-[#52765d] border-[#d0dbcc]", description: "Native Android development, background services, broadcast receivers" }
      ]
    },
    {
      title: "Security & Architecture",
      icon: "ShieldCheck",
      skills: [
        { name: "JWT", level: 94, color: "bg-[#e8edf3] text-[#294d73] border-[#cbd3dd]", description: "JSON Web Tokens for secure stateless API authentication & claims" },
        { name: "PASETO", level: 88, color: "bg-[#f1ebe3] text-[#8a6238] border-[#ded3c5]", description: "Platform-Agnostic Security Tokens for tamper-proof cryptography" },
        { name: "RBAC", level: 92, color: "bg-[#edf1eb] text-[#52765d] border-[#d0dbcc]", description: "Role-Based Access Control architecture for granular permissions" }
      ]
    }
  ],
  projects: [
    {
      id: "family-tree-visualizer",
      title: "Family Tree Visualizer",
      subtitle: "Interactive Family History & Relationship Mapping",
      category: "fullstack",
      summary: "A full-stack family-tree platform for building, exploring, and exporting rich family relationship diagrams.",
      description: "Family Tree Visualizer turns family relationships into an interactive, navigable graph. Members are represented as connected nodes, making parent-child relationships and multiple generations easy to explore. The application combines a Next.js interface with React Flow for the visual editor, Neo4j for graph relationships, and PostgreSQL with Drizzle for application data. It also includes account access and Google authentication, plus export workflows for sharing family diagrams.",
      technologies: ["Next.js", "React", "React Flow", "Neo4j", "PostgreSQL", "Drizzle ORM", "Better Auth", "TypeScript"],
      features: [
        "Create and explore multi-generation family trees with connected member nodes",
        "Visualize parent-child relationships in an interactive graph canvas",
        "Store and query connected family relationships with Neo4j",
        "Account authentication with Google sign-in",
        "Export family diagrams to PNG, SVG, PDF, or JSON"
      ],
      color: "from-[#294d73] to-[#42698f]",
      demoType: "none",
      liveUrl: "https://family-tree-visualizer.arjunprasad.com.np",
      repoUrl: "https://github.com/arjunpsdchaudhary/family-tree-visualizer"
    },
    {
      id: "canvas-kit",
      title: "Canvas Kit",
      subtitle: "Extensible Canva-Style Design Editor",
      category: "fullstack",
      summary: "A modular canvas editor with a framework-independent TypeScript engine, interactive Konva renderer, and optional AI-assisted editing.",
      description: "Canvas Kit is a Canva-style editor starter built around a pure TypeScript document engine. The engine owns the canonical design state, commands, validation, history, and editing operations; React and Konva act as adapters rather than owning the document model. The playground brings these capabilities together with drawing tools, layers, selection, snapping, import/export, autosave, and optional AI providers.",
      technologies: ["TypeScript", "React", "Next.js", "Vite", "Konva", "PostgreSQL", "Drizzle ORM", "Ollama", "Gemini", "OpenAI"],
      features: [
        "Framework-independent document engine with validated commands and undo/redo history",
        "Canvas tools for shapes, text, images, freehand drawing, and erasing",
        "Selection, transforms, snapping, layers, alignment, and responsive controls",
        "Versioned JSON import/export, local autosave, and 2× PNG export",
        "Optional local and hosted AI editing providers behind a provider-independent interface"
      ],
      color: "from-[#294d73] to-[#42698f]",
      demoType: "none",
      liveUrl: "https://canvas-kit-se65-chi.vercel.app",
      repoUrl: "https://github.com/arjunpsdchaudhary/canvas-kit"
    },
    {
      id: "lms",
      title: "LearnHub LMS",
      subtitle: "Role-Based Learning Management System",
      category: "web",
      summary: "Full-featured LMS portal with dedicated Teacher and Student workflows secured via JWT tokens.",
      description: "A robust online educational platform engineered with role-based access control (RBAC). Teachers are empowered with intuitive course creation dashboards to upload curriculum, set prerequisites, and track enrollment. Students enjoy a seamless browsing and one-click enrollment experience. Built on Next.js with MongoDB and secured with industry-standard JWT authentication.",
      technologies: ["Next.js", "MongoDB", "JWT Auth", "Next.js API Routes", "Tailwind CSS"],
      features: [
        "Granular Role-Based Access Control (RBAC) for Teachers and Students",
        "Secure stateless authentication using encrypted JWT tokens",
        "Instructor dashboard for course creation, lesson modules, and student management",
        "Student portal for course browsing, one-click enrollment, and progress tracking",
        "Responsive, lightning-fast UI optimized with Next.js App Router"
      ],
      color: "from-[#294d73] to-[#42698f]",
      demoType: "lms"
    },
    {
      id: "chatapp",
      title: "Real-Time Java Chat App",
      subtitle: "Instant Messaging with Live Notifications",
      category: "mobile",
      summary: "Feature-rich Java mobile chat application with reliable real-time push notifications and socket messaging.",
      description: "A highly responsive mobile messaging application built natively in Java. Designed for seamless real-time communication, it features socket-based message delivery, user presence indicators, and background notification alerts that keep users connected even when the application is minimized or inactive.",
      technologies: ["Java App Development", "Background Services", "Android Notifications"],
      features: [
        "Instantaneous two-way messaging with low latency",
        "Reliable background notification delivery system",
        "Secure user authentication and message persistence",
        "Clean, intuitive material-design mobile user interface"
      ],
      color: "from-[#294d73] to-[#42698f]",
      demoType: "chat"
    }
  ] as Project[],
  stats: [
    { label: "Age", value: "21", suffix: " yrs", icon: "User" },
    { label: "Country", value: "Nepal", suffix: " 🇳🇵", icon: "MapPin" },
    { label: "Projects Completed", value: "15", suffix: "+", icon: "FolderCheck" },
    { label: "Core Technologies", value: "12", suffix: "+", icon: "Cpu" }
  ],
  milestones: [
    { year: "2024 - Present", title: "Advanced Full-Stack Architectures", description: "Built TreeOrg with Neo4j & React Flow, mastered Next.js App Router, and implemented secure PASETO & JWT auth flows." },
    { year: "2023", title: "LMS & Enterprise Portals", description: "Developed full-fledged Learning Management Systems with robust Role-Based Access Control (RBAC) using MongoDB." },
    { year: "2022", title: "Mobile App Mastery", description: "Built native Java and Flutter applications including real-time chat platforms with push notifications." },
    { year: "2020 - 2021", title: "Coding Journey Begins in Nepal", description: "Fell in love with coding at a young age. Started with HTML, CSS, JavaScript, and Java fundamentals." }
  ]
};
