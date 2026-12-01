/**
 * Portfolio Configuration Data
 * Contains all section content for Biswa Prakash Acharya's portfolio.
 */

export const PortfolioConfig = {
  personal: {
    name: "Biswa Prakash Acharya",
    title: "Windchill PLM Engineer | Business Analyst | Enterprise Systems",
    location: "Pune, India",
    email: "acharyabiswaprakash06@gmail.com",
    phone: "+91-8984291205",
    linkedin: "https://www.linkedin.com/in/biswaprakash-acharya-5b8a5b183",
    resumeUrl: "assets/BISWA_RESUME_2026.pdf"
  },

  hero: {
    name: "BISWA PRAKASH ACHARYA",
    title: "Windchill PLM Engineer | Business Analyst | Enterprise Systems",
    titlePhrases: ["Windchill Engineer", "PLM Systems Developer", "Business Analyst", "Enterprise Tool Builder"],
    skillTags: ["Java", "SQL", "XML", "Windchill", "ACL", "PLM", "Power BI", "Power Automate", "Business Analysis", "System Design"],
    subtitle: "Building enterprise tools, PLM-driven solutions and business analysis for digital transformation",
    statusItems: ["PLM Systems Active", "Enterprise Tools Deployed", "Business Analysis Enabled"],
    backgroundImage: "assets/hero-bg.jpg",
    resumeUrl: "assets/BISWA_RESUME_2026.pdf"
  },

  about: {
    profileImage: "assets/profile.jpg",
    description: "Windchill PLM professional with hands-on experience in customization, lifecycle management, workflows, access control, QuerySpec and Persistence APIs. Builds enterprise tools and automation, and combines this with business analysis using Power BI, Power Automate and SharePoint to turn engineering and supplier data into governance, reporting and decision support.",
    stats: [
      { label: "Tools Built", value: "4" },
      { label: "Technologies", value: "10+" },
      { label: "Domain", value: "PLM & Business Analysis" }
    ]
  },

  experience: [
    {
      company: "ZF Friedrichshafen",
      role: "Engineer Trainee – IT PLM Core (Windchill-Development)",
      period: "Nov 2025 – Present",
      labels: ["ENV: ZF PLM CORE", "STATUS: ACTIVE", "ROLE: ENGINEER TRAINEE"],
      summary: "PLM Engineer with hands-on experience in PTC Windchill customization, lifecycle management, workflows, access control, QuerySpec, Persistence APIs, and enterprise integrations. Experienced in developing Windchill utilities, data migration solutions, workflow enhancements, and automation tools.",
      responsibilities: [
        "Developed and enhanced Windchill Java customizations involving WTDocument, WTPart, QuerySpec, PersistenceHelper, Lifecycle APIs, and Transaction Management",
        "Built bulk-processing utilities for lifecycle reassignment, Excel-driven object updates, and Windchill data migration activities",
        "Investigated and resolved UI, Attribute Layout, ACL, and Access Control issues using Type & Attribute Management, Layout Configuration, and Windchill Administration tools",
        "Performed analysis of Windchill Annotation Processing Framework, generated artifacts (_*.java, .class, .ClassInfo.ser), and build/deployment processes using ANT and custom build configurations",
        "Participated in workflow optimization, lifecycle management, security role analysis, group/user management, and OData interface investigations",
        "Worked on Windchill customization troubleshooting using MethodServer logs, stack trace analysis, cache analysis, and performance investigations",
        "Supported PLM data migration, context/library administration, document management, and enterprise process automation initiatives"
      ],
      techTags: ["WTPart", "WTDocument", "WTChangeOrder2", "QuerySpec", "PersistenceHelper", "Form Processors", "Validators", "Event Listeners", "OData", "ESI", "QML", "ANT", "Lifecycle & Workflow", "ACL"],
      achievementsHeading: "Key Projects",
      achievements: [
        "ACL Automation System: end-to-end ACL monitoring, comparison and governance reporting with zero manual intervention, handling datasets above 1 million records (Node.js, PowerShell, CSV Processing, Task Scheduler)",
        "BIZILOGS: full-stack business intelligence platform with role-based access, organizational hierarchy visualization and an AI assistant (Node.js, Express.js, MongoDB, REST APIs)",
        "PhysicsAI: physics-informed structural intelligence platform combining analytical mechanics, ML and digital twin feedback for real-time failure prediction (Python, Streamlit, FastAPI)"
      ]
    }
  ],
  skills: [
    {
      category: "PLM & Tools",
      skills: [
        { name: "Windchill", proficiency: 90 },
        { name: "Lifecycle Management", proficiency: 85 },
        { name: "ACL Configuration", proficiency: 85 },
        { name: "QML", proficiency: 75 }
      ]
    },
    {
      category: "Programming",
      skills: [
        { name: "Java", proficiency: 85 },
        { name: "SQL", proficiency: 80 },
        { name: "XML", proficiency: 80 },
        { name: "PowerShell", proficiency: 70 }
      ]
    },
    {
      category: "Concepts",
      skills: [
        { name: "PLM Customization", proficiency: 90 },
        { name: "Data Analysis", proficiency: 75 },
        { name: "Debugging", proficiency: 85 }
      ]
    },
    {
      category: "Business Intelligence & Automation",
      skills: [
        { name: "Power BI & DAX", proficiency: 75 },
        { name: "Power Query", proficiency: 70 },
        { name: "Power Automate", proficiency: 70 },
        { name: "Microsoft Lists / SharePoint", proficiency: 70 }
      ]
    },
    {
      category: "Other",
      skills: [
        { name: "Azure AI", proficiency: 65 },
        { name: "MATLAB & Simulink", proficiency: 60 },
        { name: "VLSI", proficiency: 55 },
        { name: "Embedded Systems", proficiency: 60 }
      ]
    }
  ],

  toolsBuilt: [
    {
      name: "Supplier Innovation Intelligence Platform",
      flagship: true,
      icon: "network",
      badge: "★ Flagship Project",
      description: "A unified enterprise platform for managing supplier innovation, idea intake, approval workflows, benefits realization, technology scouting, and AI-powered executive decision support.",
      solves: "Supplier innovation is often managed across SharePoint Lists, Excel trackers, Power Automate workflows, Outlook, Teams and Power BI. That causes fragmented visibility, data duplication, governance gaps, manual follow-ups, delayed decisions and limited benefits tracking. This platform consolidates the complete lifecycle into one place.",
      metrics: [
        "✓ Single source of truth",
        "✓ Improved governance and supplier visibility",
        "✓ Faster decision making",
        "✓ Benefits realization monitoring and value leakage identification",
        "✓ Executive reporting capability"
      ],
      highlights: [
        "Status: Active Development",
        "Type: Enterprise Web Application",
        "Role: Business Analyst | Product Designer | Solution Architect | AI Integration Lead",
        "Demonstrates: Business Analysis, Product Thinking, Digital Transformation, Enterprise Process Design, Workflow Automation, Executive Reporting, AI-Driven Decision Support"
      ],
      workflow: "Idea Intake → Innovation Events → Supplier Collaboration → Evaluation → Approval Workflow → Portfolio Management → Benefits Realization → Technology Scouting → Executive Reporting → AI-Powered Insights",
      techStack: ["React", "TypeScript", "Tailwind CSS", "Recharts", "Python", "FastAPI", "SQLite", "Azure OpenAI (planned)"],
      features: [
        "Executive Dashboard: KPI Monitoring, Portfolio Health, Risk Monitoring, Strategic Recommendations",
        "Supplier Innovation Management: Idea Repository, Supplier Scorecards, Supplier Maturity Assessment, Benchmarking",
        "Innovation Event Hub: Innovation Workshops, Supplier Innovation Days, Action Tracking, Follow-up Management",
        "Approval Workflow Engine: Business Review, Technical Review, Innovation Board Review, Governance Controls",
        "Benefits Realization: Expected vs Actual Value, Value Leakage Analysis, Financial Validation, Portfolio ROI Tracking",
        "Technology Scouting: Emerging Technology Tracking, Trend Analysis, Technology Benchmarking",
        "Knowledge Repository: Lessons Learned, Best Practices, Innovation Success Stories",
        "AI Innovation Copilot: Executive Insights, Portfolio Analysis, Supplier Recommendations, Trend Discovery",
        "Architecture: Supplier → SharePoint / Excel / Events → Innovation Intake Layer → Workflow Engine → Portfolio & Benefits Management → Knowledge Repository → AI Copilot → Executive Dashboard",
        "Conceptual integrations: SharePoint, Power Automate, Microsoft Teams, Outlook, Excel, Power BI",
        "Achievements: End-to-End Business Process Design, Enterprise UX Design, Digital Transformation Thinking, Supplier Innovation Lifecycle Management, Portfolio Management, Benefits Realization Framework, Governance & Workflow Design, AI-Augmented Decision Support",
        "Approach: Mapped the end-to-end lifecycle, defined governance gates and KPIs, then designed one platform around the process rather than individual tools",
        "Lessons learned: Start from the process and governance model, not the tooling. Agree KPI definitions early and keep the data model simple enough for business owners to trust",
        "Roadmap: Live SharePoint and Power Automate connectors, Azure OpenAI powered copilot, role-based access with audit trail, predictive scoring of ideas"
      ],
      aiHighlight: "A next-generation Supplier Innovation Management Platform inspired by real-world processes involving SharePoint, Power Automate, Excel and Power BI, consolidated into a unified enterprise solution. Benefits listed are design goals; the platform is still in active development."
    },
    {
      name: "ACL Automation System",
      description: "End-to-end automation system that detects, analyzes, and reports ACL changes across Windchill environments with zero manual intervention.",
      techStack: ["Node.js", "Automation", "CSV Processing", "PowerShell", "Email Integration", "Task Scheduler"],
      icon: "lock",
      badge: "Zero-Touch Automation",
      liveUrl: "https://comparatoracl.netlify.app",
      githubUrl: "https://github.com/biswaprakash-acharya",
      solves: "Eliminates manual ACL audits and ensures consistent monitoring of access changes across systems.",
      metrics: [
        "✔ Handles ~1M+ rows efficiently",
        "✔ Fully automated (zero manual steps)",
        "✔ End-to-end report delivery"
      ],
      highlights: [
        "✔ Backend automation pipeline (Node.js)",
        "✔ UI-based reporting and visualization",
        "✔ Zero-touch execution (Scheduler + Email)"
      ],
      workflow: "Export → Detect → Compare → Report → Email",
      features: [
        "Auto-detection of latest CSV exports",
        "Composite key-based comparison logic",
        "Large-scale data handling (~1M rows)",
        "Automated report generation (CSV + ZIP)",
        "Email delivery via Outlook integration",
        "Scheduled execution (Task Scheduler)",
        "UI-based project visualization",
        "Clean reporting structure display"
      ],
      aiHighlight: "Fully automated pipeline: Windchill exports ACL data → System detects new files → Compares using composite keys → Generates categorized reports (Added/Removed/Changed) → ZIPs and emails to stakeholders — all with zero manual effort."
    },
    {
      name: "BIZILOGS – Business Intelligence Platform",
      description: "A full-stack business intelligence platform that manages companies, contacts, organizational hierarchy, and business requirements with real-time collaboration, role-based access, and AI-powered insights.",
      techStack: ["Node.js", "Express", "MongoDB", "REST API", "Netlify", "Render", "AI Assistant"],
      icon: "network",
      badge: "Real-Time Collaboration System",
      highlights: [
        "✔ Company & Contact Management",
        "✔ Organizational Hierarchy Visualization",
        "✔ Role-Based Access (Admin/User)",
        "✔ AI Assistant (BISWA for smart queries)",
        "✔ Persistent Cloud Storage (MongoDB)"
      ],
      workflow: "Login → Manage Companies → Build Org Chart → Track Requirements → Query via BISWA AI → Data Persists in MongoDB",
      features: [
        "Real-time data persistence using MongoDB Atlas",
        "Dynamic org chart rendering with hierarchy rebuild",
        "AI-assisted filtering and search (BISWA)",
        "Multi-entity management (companies, contacts, requirements)",
        "API-based architecture for scalability",
        "Responsive and modern UI"
      ],
      aiHighlight: "Business Intelligence Flow: Users create structured company data → contacts form hierarchical relationships → requirements connect business needs → BISWA enables intelligent querying → data persists across sessions using MongoDB → enabling real-world business decision support."
    },
    {
      name: "PhysicsAI – Structural Intelligence Platform",
      description: "A real-time engineering intelligence platform that combines analytical mechanics, machine learning, fatigue analysis, optimization, and digital twin feedback to predict structural failures and improve designs without full FEA simulations.",
      techStack: ["Python", "Streamlit", "FastAPI", "Machine Learning", "Digital Twin", "REST API", "Git"],
      icon: "gear",
      badge: "Physics-Informed Digital Twin",
      liveUrl: "#",
      githubUrl: "https://github.com/biswaprakash-acharya",
      solves: "Replaces time-intensive FEA simulations with real-time physics-informed AI predictions for structural analysis and design optimization.",
      metrics: [
        "✔ Real-time structural predictions",
        "✔ Physics + ML hybrid intelligence",
        "✔ Continuous learning via digital twin"
      ],
      highlights: [
        "✔ Combined loading analysis (axial + bending)",
        "✔ Fatigue life prediction engine",
        "✔ Physics-informed AI decision system",
        "✔ Digital twin feedback loop",
        "✔ PLM workflow integration ready"
      ],
      workflow: "Design Input → Physics Engine → AI Assessment → Optimization → Digital Twin Feedback → Continuous Learning",
      features: [
        "Combined loading analysis (axial + bending)",
        "Fatigue life prediction with S-N curves",
        "Threaded hole and structural geometry support",
        "Physics-informed AI decision engine",
        "Digital twin feedback loop for continuous learning",
        "Risk classification and explainability",
        "Automated design optimization",
        "PLM workflow integration readiness"
      ],
      aiHighlight: "Engineering Intelligence Pipeline: Design parameters feed into analytical physics engine → ML model assesses structural risk → optimization suggests improvements → digital twin validates predictions → system learns from each iteration — creating an ever-improving structural intelligence platform."
    }
  ],


  projects: [
    {
      title: "Oscillatory Transient Mitigation and Voltage Stability Enhancement",
      description: "Advanced control strategy for improving voltage stability in renewable-integrated microgrids.",
      detailedDescription: "Focuses on mitigating oscillatory transients and improving voltage stability using DVR controlled via snake optimization technique. Published in Springer (Control Applications in Modern Power Systems). Nominated for Best Presenter at NIT Jamshedpur.",
      type: "PUBLICATION",
      link: "#",
      tags: ["MATLAB", "Power Systems", "Optimization", "Springer"]
    },
    {
      title: "Systematic Representation, Design, Analysis, and Construction of an R-C Plane",
      description: "Mathematical and electrical modeling of R-C plane structures.",
      detailedDescription: "Explores systematic modeling, analysis, and design principles of R-C plane systems. Presented at NIT Rourkela Innovision and SOA Symposium.",
      type: "PROJECT",
      tags: ["Electronics", "Aerodynamics", "Modeling"]
    },
    {
      title: "Over and Under Voltage Protection using Op-Amps and Arduino",
      description: "Hardware implementation of voltage protection system.",
      detailedDescription: "Developed a real-time voltage protection system using operational amplifiers and Arduino for circuit safety. Presented at SOA Proxima.",
      type: "PROJECT",
      tags: ["Arduino", "Op-Amps", "Circuit Design"]
    }
  ],

  education: [
    {
      institution: "ITER, SOA University",
      degree: "B.Tech – Electrical & Electronics Engineering",
      period: "2020–2024",
      score: "CGPA: 8.8"
    },
    {
      institution: "L.R DAV Public School, Cuttack",
      degree: "Secondary & Senior Secondary Education (CBSE)",
      period: "2007–2020",
      score: "10th: 93.8% (2018) | 12th: 87.8% (2020)"
    }
  ],

  certifications: [
    { name: "Azure AI Fundamentals", issuer: "Microsoft Certified" },
    { name: "SQL", issuer: "NASBA Certified" },
    { name: "PowerShell", issuer: "NASBA Certified" },
    { name: "Windchill Fundamentals", issuer: "PTC / ZF" },
    { name: "Electrical Power Distribution", issuer: "L&T" },
    { name: "Core Java", issuer: "LIT" },
    { name: "Model-Based Design", issuer: "KPIT NOVA" },
    { name: "XML", issuer: "LinkedIn" },
    { name: "VLSI", issuer: "CTTC" },
    { name: "Embedded with C", issuer: "Pantech AI" }
  ],

  projectExperience: [
    {
      organization: "Supplier Innovation & Value Management",
      role: "Power BI, Microsoft Lists & Power Automate Solution",
      period: "Project",
      details: [
        "Built a Supplier Innovation & Value Management solution using Microsoft Lists, Power BI, SharePoint concepts, and Power Automate",
        "Created the SupplierInnovation_LargeDataset list with custom columns, innovation stage tracking, list views, permissions and version history",
        "Power BI: Power Query, data cleaning and transformation, data modeling, relationships, date table, DAX measures, KPI cards, conditional formatting, drillthrough, tooltips, slicers, RLS and Power BI Service publishing",
        "DAX used: SUM, COUNTROWS, CALCULATE, DIVIDE, IF, SWITCH, DISTINCTCOUNT, CALENDAR, TODAY, DATEDIFF",
        "Dashboards: Executive Summary, Savings Analytics, Cost Avoidance Analytics, Supplier Performance, Owner Performance, Risk & Escalation, Project Tracker",
        "Power Automate: Delayed Project Email Alert, Innovation Approval Workflow, Approval / Rejection Notifications, Automated Governance Process",
        "Applied supplier innovation lifecycle, innovation governance, KPI reporting, supplier scorecards, benefits realization, value leakage, savings, cost avoidance, ROI and executive reporting"
      ],
      tags: ["Power BI", "DAX", "Power Query", "Microsoft Lists", "SharePoint", "Power Automate", "RLS", "Executive Reporting"]
    },
    {
      organization: "Society of Automotive Engineers – ITER",
      role: "Department Head",
      period: "Nov 2021 – May 2023",
      details: [
        "Worked on MAHINDRA E-BAJA 2021-22 project",
        "Completed two phases successfully",
        "Focused on simulation, execution, and reporting",
        "Managed budgeting, cost optimization, scheduling"
      ],
      tags: ["Simulation", "Budgeting", "E-BAJA", "Reporting"]
    },
    {
      organization: "High Radius Corporation",
      role: "Consulting Intern",
      period: "May 2023 – June 2023",
      details: [
        "Worked in Highway to High-Radius program",
        "Prepared reports, estimations, presentations",
        "Strong problem-solving exposure"
      ],
      tags: ["Consulting", "Reporting", "Problem Solving"]
    },
    {
      organization: "Central Tool Room and Centre",
      role: "VLSI Intern/Trainee",
      period: "Nov 2024 – Feb 2025",
      details: [
        "Worked on Layout Design",
        "Used VHDL, Verilog",
        "Configured PLDs, FPGA, Microcontrollers"
      ],
      tags: ["VHDL", "Verilog", "FPGA", "Microcontroller"]
    }
  ],

  contact: {
    location: "Pune, India",
    email: "acharyabiswaprakash06@gmail.com",
    linkedin: "https://www.linkedin.com/in/biswaprakash-acharya-5b8a5b183"
  }
};
