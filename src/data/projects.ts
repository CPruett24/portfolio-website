import type { Project } from "@/types/projects";

export const projects: Project[] = [
  {
    slug: "jarvis",

    title: "JARVIS",

    tagline: "Local-First Personal AI Platform with Voice, Memory, and Evidence-Backed Developer Assistance",

    projectType: "Personal Project",

    role: "Sole Developer",

    status: "Active Development",

    shortDescription:
      "JARVIS is a local-first personal AI operating platform built in Python. It combines local language model inference, interruptible voice interaction, persistent memory, evidence-backed project analysis, and validated capability routing. Its public showcase documents implemented, partial, and planned capabilities separately.",

    problem:
      "Most commercial AI assistants rely heavily on cloud infrastructure, have limited personalization, and provide little control over long-term memory or automation. I wanted to build an assistant that prioritizes privacy, local execution, modular software design, and future expandability while serving as a long-term engineering project.",

    solution:
      "I built a modular Python application around the application layer: durable state, provider integration, cancellation-aware voice interaction, bounded source analysis, capability availability checks, and execution/result validation. SQLite-backed memory distinguishes stored information from model interpretation and tool results. The showcase publishes high-level documentation only; the implementation remains private.",

    timeline: [
      {
        title: "Foundation",
        description:
          "Developed the initial voice assistant with speech recognition, text-to-speech, and a command routing system."
      },
      {
        title: "Persistent Memory",
        description:
          "Implemented SQLite and SQLAlchemy to allow JARVIS to remember information between sessions."
      },
      {
        title: "Local Intelligence",
        description:
          "Integrated configurable Ollama inference, with model-aware controls documented in the public showcase."
      },
      {
        title: "Grounded Engineering Assistance",
        description:
          "Added evidence-backed source explanations, bounded static relationship analysis, and validated capability routing."
      },
      {
        title: "Future Expansion",
        description:
          "Documented partial and planned work separately; broad desktop control, general code execution, and live email/calendar integrations remain future scope."
      }
    ],

    architecture: [
      { title: "Conversation and Context", description: "Coordinates terminal and voice conversation, context, and cancellation-aware responses.", responsibilities: ["Conversation flow", "Context management", "Cancellation"], technologies: ["Python"], why: "Keeps conversational state and provider details behind service boundaries." },
      { title: "Capability Routing", description: "Checks registered capability availability and validates execution and results.", responsibilities: ["Availability checks", "Dispatch", "Result validation"], technologies: ["Python"], why: "Responses reflect supported capabilities and actual outcomes." },
      { title: "Memory and History", description: "Persists and selectively retrieves attributed personal context across sessions.", responsibilities: ["Memory storage", "Retrieval", "Conversation history"], technologies: ["SQLite", "SQLAlchemy"], why: "Separates remembered facts from new recommendations." },
      { title: "Local Model Provider", description: "Connects the assistant to configurable local language models.", responsibilities: ["Inference", "Provider integration", "Model controls"], technologies: ["Ollama"], why: "Supports local-first inference while keeping provider integration replaceable." },
      { title: "Project Analysis", description: "Produces referenced source explanations and bounded static relationships for authorized projects.", responsibilities: ["Source inspection", "Reference reporting", "Static relationship analysis"], technologies: ["Python"], why: "Makes project answers inspectable without presenting static relationships as runtime proof." },
    ],

    features: [
      "Voice and terminal interaction",
      "Persistent memory and conversation context",
      "Evidence-backed source analysis",
      "Validated routing for registered capabilities",
      "Local language model inference with Ollama",
      "2,353 passing automated regression tests; 4 skipped in a recorded guarded offline run"
    ],

    capabilityGroups: {
      implemented: [
        "Local Ollama inference; SQLite-backed memory and conversation history.",
        "Wake-word/session voice interaction with cancellation-aware speech delivery.",
        "Referenced source explanations and bounded static call/import relationships.",
        "Registered time, read-only Git, memory, and unfinished-task capabilities with availability and result validation.",
        "Persistent goal, task, and plan services; external-agent adapter foundation."
      ],
      partial: [
        "Voice responsiveness and model answer quality require live evaluation.",
        "Speech and provider integrations support local options; optional external providers may transmit data to their services."
      ],
      planned: [
        "Reliable reminders and general multi-agent orchestration.",
        "General code modification and test execution; broad desktop/browser control.",
        "Live calendar/email integration, proactive assistance, and secure cross-device access."
      ]
    },

    technologies: [
      "Python",
      "SQLite",
      "SQLAlchemy",
      "Ollama",
      "Faster-Whisper",
      "Streamlit"
    ],

    metrics: [
        {
            label: "Recorded guarded offline verification",
            value: "2,353 passed; 4 skipped",
        },
        {
            label: "Language",
            value: "Python",
        },
        {
            label: "Architecture",
            value: "Modular",
        },
        {
            label: "AI",
            value: "Ollama",
        },
    ],

    engineeringDecisions: [
      {
        title: "Python",
        why:
          "Python provides rapid development, excellent readability, and one of the strongest ecosystems available for AI, automation, and speech processing.",

        tradeoffs: [
          "Lower runtime performance than compiled languages",
          "Excellent developer productivity",
          "Large AI ecosystem"
        ],

        usedFor: [
          "Application orchestration",
          "Voice processing",
          "Command routing"
        ]
      },

      {
        title: "Ollama",

        why:
          "Running language models locally keeps conversations private while allowing experimentation with different models without depending on cloud APIs.",

        tradeoffs: [
          "Requires more local hardware resources",
          "Local inference option",
          "Offline operation"
        ],

        usedFor: [
          "Natural language understanding",
          "Conversation generation",
          "Question answering"
        ]
      },

      {
        title: "SQLite",

        why:
          "SQLite keeps deployment simple for a desktop application while providing persistent storage without requiring a database server.",

        tradeoffs: [
          "Not intended for large concurrent workloads",
          "Extremely lightweight",
          "Simple deployment"
        ],

        usedFor: [
          "Persistent memory",
          "Conversation history",
          "Stored user information"
        ]
      },

      {
        title: "Modular Architecture",

        why:
          "Separating memory, AI services, routing, speech processing, and future integrations minimizes coupling and allows the assistant to evolve without major rewrites.",

        tradeoffs: [
          "Slightly more initial design complexity",
          "Much easier long-term maintenance",
          "Highly extensible"
        ],

        usedFor: [
          "Feature isolation",
          "Future integrations",
          "Maintainability"
        ]
      }
    ],

    challenges: [
      "Improving speech recognition reliability across different environments",
      "Designing scalable command routing",
      "Maintaining long-term conversational memory",
      "Integrating local language models efficiently",
      "Designing modular interfaces that allow new AI capabilities to be added without tightly coupling them to the existing assistant."
    ],

    lessonsLearned: [
      "Modular architecture makes it easier to expand the system without requiring major changes to existing components.",
      "Separating routing, memory, and AI services reduces long-term technical debt.",
      "Local language models require different optimization strategies than cloud APIs.",
      "Iterative development produces cleaner software than attempting to design every feature upfront."
    ],

    futureWork: [
      "Reliable reminders and general multi-agent orchestration.",
      "General code modification and test execution; broad desktop and browser control.",
      "Live calendar and email integrations, proactive assistance, and secure cross-device access."
    ],

    github: "https://github.com/CPruett24/jarvis-showcase",

    image: "/images/projects/jarvis.png",

    featured: true
  },

   {
    slug: "vehicle-ai-diagnostic",

    title: "Vehicle AI Diagnostic",

    tagline: "AI-Powered Vehicle Diagnostics Using Hybrid Semantic Search",

    projectType: "Personal Project",

    role: "Sole Developer",

    status: "Completed",

    shortDescription:
      "Vehicle AI Diagnostic is an intelligent troubleshooting assistant that combines traditional OBD-II diagnostic code lookup with semantic vector search to provide context-aware repair guidance. Rather than relying solely on exact fault codes, the system understands natural language descriptions of vehicle symptoms and retrieves the most relevant failures using AI-powered similarity search.",

    problem:
      "Traditional OBD-II scanners provide generic fault code descriptions but rarely help users understand the underlying cause of a problem. Drivers often describe symptoms that do not directly correspond to a diagnostic code. I wanted to build a system capable of combining structured diagnostic information with semantic reasoning to produce more meaningful troubleshooting recommendations.",

    solution:
      "I designed a hybrid diagnostic platform that combines exact OBD-II code lookup with semantic search powered by Sentence Transformers and FAISS. By embedding thousands of known vehicle faults into vector space, the application can retrieve failures that are semantically similar to a user's symptoms while still supporting precise diagnostic code lookups. The result is a more intelligent diagnostic assistant capable of reasoning beyond simple keyword matching.",

    timeline: [
      {
        title: "Research & Dataset Preparation",
        description:
          "Collected and organized structured OBD-II codes together with thousands of documented vehicle fault records."
      },
      {
        title: "Semantic Search",
        description:
          "Generated vector embeddings using Sentence Transformers and built a FAISS index for high-performance similarity search."
      },
      {
        title: "Hybrid AI Engine",
        description:
          "Combined exact diagnostic code lookup with semantic retrieval to provide more intelligent troubleshooting recommendations."
      },
      {
        title: "Application Delivery",
        description:
          "Developed a complete Streamlit application capable of interactive vehicle diagnostics using both traditional and AI-powered search techniques."
      }
    ],

    architecture: [
        {
            title: "User Input",

            description:
            "Accepts either an OBD-II diagnostic code or a natural language description of vehicle symptoms.",

            responsibilities: [
            "Receive diagnostic codes",
            "Capture symptom descriptions",
            "Validate user input",
            ],

            technologies: [
            "Streamlit",
            ],

            why:
            "Supports both structured and conversational diagnostic workflows.",
        },

        {
            title: "Diagnostic Code Parser",

            description:
            "Determines whether the request contains an exact OBD-II code or requires semantic analysis.",

            responsibilities: [
            "Parse input",
            "Identify lookup strategy",
            "Route requests",
            ],

            technologies: [
            "Python",
            ],

            why:
            "Separates deterministic code lookups from AI-powered searches.",
        },

        {
            title: "Sentence Transformer",

            description:
            "Converts symptom descriptions into dense vector embeddings for semantic comparison.",

            responsibilities: [
            "Generate embeddings",
            "Encode semantics",
            "Prepare vector search",
            ],

            technologies: [
            "Sentence Transformers",
            ],

            why:
            "Allows the system to understand meaning instead of matching keywords.",
        },

        {
            title: "FAISS Vector Search",

            description:
            "Searches the embedded vehicle fault database for the closest semantic matches.",

            responsibilities: [
            "Nearest-neighbor search",
            "Similarity ranking",
            "Fault retrieval",
            ],

            technologies: [
            "FAISS",
            ],

            why:
            "Provides extremely fast semantic retrieval across thousands of records.",
        },

        {
            title: "AI Response Generation",

            description:
            "Combines retrieved diagnostic information into a readable troubleshooting response.",

            responsibilities: [
            "Generate recommendations",
            "Summarize findings",
            "Present repair guidance",
            ],

            technologies: [
            "Python",
            ],

            why:
            "Transforms retrieved information into actionable guidance.",
        },

        {
            title: "Streamlit Dashboard",

            description:
            "Displays diagnostic results through an interactive web interface.",

            responsibilities: [
            "Render interface",
            "Display recommendations",
            "User interaction",
            ],

            technologies: [
            "Streamlit",
            ],

            why:
            "Provides an intuitive interface for interacting with the diagnostic engine.",
        },
    ],

    features: [
      "Exact OBD-II code lookup",
      "Natural language symptom search",
      "Semantic vector similarity search",
      "Large searchable fault database",
      "AI-assisted troubleshooting recommendations",
      "Interactive Streamlit dashboard",
      "Hybrid retrieval architecture"
    ],

    technologies: [
      "Python",
      "Streamlit",
      "Sentence Transformers",
      "FAISS",
      "Pandas"
    ],

    metrics: [
        {
            label: "Dataset",
            value: "15 Diagnostic Scenarios",
        },
        {
            label: "Search",
            value: "Hybrid AI",
        },
        {
            label: "Embeddings",
            value: "Sentence Transformers",
        },
        {
            label: "Vector DB",
            value: "FAISS",
        },
    ],

    engineeringDecisions: [
      {
        title: "Sentence Transformers",

        why:
          "Sentence Transformers convert user symptom descriptions into semantic embeddings, allowing the system to understand meaning rather than relying only on exact keyword matches.",

        tradeoffs: [
          "Requires preprocessing to generate embeddings",
          "Significantly improves semantic understanding",
          "Enables flexible symptom searches"
        ],

        usedFor: [
          "Symptom embeddings",
          "Semantic retrieval",
          "Natural language search"
        ]
      },

      {
        title: "FAISS",

        why:
          "FAISS provides extremely fast nearest-neighbor searches across thousands of embedded vehicle fault vectors, making semantic search practical for interactive applications.",

        tradeoffs: [
          "Requires index generation",
          "Very fast query performance",
          "Scales efficiently"
        ],

        usedFor: [
          "Vector indexing",
          "Similarity search",
          "Fault retrieval"
        ]
      },

      {
        title: "Hybrid Search Architecture",

        why:
          "Combining deterministic OBD-II lookup with semantic AI retrieval produces more reliable diagnostic recommendations than either technique alone.",

        tradeoffs: [
          "More complex application logic",
          "Improved diagnostic accuracy",
          "Supports multiple search strategies"
        ],

        usedFor: [
          "Code lookup",
          "Semantic reasoning",
          "Diagnostic recommendations"
        ]
      },

      {
        title: "Streamlit",

        why:
          "Streamlit allowed rapid development of an interactive interface while keeping the primary engineering effort focused on AI and backend functionality.",

        tradeoffs: [
          "Less customizable than React",
          "Rapid prototyping",
          "Excellent for AI demonstrations"
        ],

        usedFor: [
          "Application interface",
          "User interaction",
          "Diagnostic visualization"
        ]
      }
    ],

    challenges: [
      "Generating embeddings for large datasets",
      "Balancing semantic accuracy with search performance",
      "Designing a hybrid retrieval pipeline",
      "Organizing structured and unstructured vehicle data",
      "Maintaining responsive search performance"
    ],

    lessonsLearned: [
      "Hybrid retrieval systems outperform purely deterministic searches for many AI applications.",
      "Precomputed embeddings dramatically reduce runtime latency.",
      "Separating retrieval from reasoning creates a more maintainable architecture.",
      "Vector databases unlock entirely new user experiences compared to traditional search."
    ],

    futureWork: [
      "Live OBD-II scanner integration",
      "VIN decoding",
      "Predictive maintenance recommendations",
      "Repair cost estimation",
      "Multi-vehicle profiles",
      "Cloud synchronization",
      "Voice-powered diagnostics",
      "Mobile application"
    ],

    github: "https://github.com/CPruett24/vehicle-ai-diagnostic",

    image: "/images/projects/vehicle-ai.png",

    featured: false
  },

    {
    slug: "volunteerhub",

    title: "VolunteerHub",

    tagline: "Backend Infrastructure for a Team-Based Volunteer Management Platform",

    projectType: "Team Project",

    role: "Backend Software Engineer",

    status: "Completed",

    shortDescription:
      "VolunteerHub is a collaborative full-stack volunteer management platform developed by a software engineering team. My primary responsibility was designing and implementing the backend architecture, including database modeling, REST API development, authentication, and role-based authorization to provide a secure and scalable foundation for the application.",

    problem:
      "The project aimed to provide volunteer organizations with a centralized platform for managing volunteers, organizations, events, and user accounts. As the backend developer, my objective was to design a secure, maintainable backend capable of supporting the frontend through well-structured REST APIs while enforcing authentication and authorization across the application.",

    solution:
      "I designed and implemented the backend using Flask, SQLAlchemy, SQLite, and JWT authentication. My work included database schema design, REST API development, user authentication, role-based authorization, and supporting frontend integration through clearly defined API endpoints. Throughout development, I collaborated closely with teammates to ensure seamless communication between the frontend and backend components.",

    timeline: [
      {
        title: "Project Planning",
        description:
          "Collaborated with the team to define project requirements, backend responsibilities, and the overall application architecture."
      },
      {
        title: "Backend Architecture",
        description:
          "Designed the database schema, established model relationships, and implemented the application's REST API structure."
      },
      {
        title: "Security Implementation",
        description:
          "Developed JWT authentication, role-based authorization, and secure API endpoints to protect application resources."
      },
      {
        title: "Frontend Integration",
        description:
          "Worked alongside frontend developers to integrate backend services, validate API functionality, and support application testing."
      }
    ],

    architecture: [
        {
            title: "Client Requests",

            description:
            "Receives requests from the frontend application and routes them to the backend API.",

            responsibilities: [
            "Receive requests",
            "Validate endpoints",
            "Forward API calls",
            ],

            technologies: [
            "HTTP",
            "REST",
            ],

            why:
            "Acts as the communication layer between the frontend and backend.",
        },

        {
            title: "REST API",

            description:
            "Processes incoming requests and routes them to the appropriate backend service.",

            responsibilities: [
            "Route requests",
            "Validate input",
            "Return responses",
            ],

            technologies: [
            "Flask",
            ],

            why:
            "Provides a consistent interface for frontend communication.",
        },

        {
            title: "Authentication",

            description:
            "Verifies user identity before allowing access to protected resources.",

            responsibilities: [
            "Validate credentials",
            "Issue JWT tokens",
            "Protect endpoints",
            ],

            technologies: [
            "JWT",
            ],

            why:
            "Ensures only authenticated users can access secured resources.",
        },

        {
            title: "Authorization",

            description:
            "Determines whether an authenticated user has permission to perform a requested action.",

            responsibilities: [
            "Role validation",
            "Permission checks",
            "Access control",
            ],

            technologies: [
            "JWT",
            "Python",
            ],

            why:
            "Protects sensitive application functionality using role-based access.",
        },

        {
            title: "Business Logic",

            description:
            "Executes application rules for volunteers, organizations, and events.",

            responsibilities: [
            "Process requests",
            "Apply business rules",
            "Coordinate services",
            ],

            technologies: [
            "Python",
            "Flask",
            ],

            why:
            "Separates application logic from routing and persistence.",
        },

        {
            title: "Database Layer",

            description:
            "Persists and retrieves application data using SQLAlchemy models.",

            responsibilities: [
            "CRUD operations",
            "Relationship management",
            "Database queries",
            ],

            technologies: [
            "SQLAlchemy",
            "SQLite",
            ],

            why:
            "Provides reliable, maintainable data persistence.",
        },
    ],

    features: [
      "RESTful API endpoints",
      "JWT authentication",
      "Role-based authorization across volunteer, organization, and administrator roles",
      "Volunteer management",
      "Organization management",
      "Event management",
      "Relational database modeling",
      "Secure backend architecture"
    ],

    technologies: [
      "Python",
      "Flask",
      "SQLAlchemy",
      "SQLite",
      "JWT"
    ],

    metrics: [
        {
            label: "Role",
            value: "Backend",
        },
        {
            label: "Architecture",
            value: "REST API",
        },
        {
            label: "Authentication",
            value: "JWT",
        },
        {
            label: "Project",
            value: "Team",
        },
    ],

    engineeringDecisions: [
      {
        title: "Flask",

        why:
          "Flask provided a lightweight and flexible framework that allowed the backend architecture to remain modular while supporting rapid development throughout the project.",

        tradeoffs: [
          "Requires more manual configuration than larger frameworks",
          "Excellent flexibility",
          "Simple application structure"
        ],

        usedFor: [
          "REST API",
          "Application routing",
          "Backend services"
        ]
      },

      {
        title: "SQLAlchemy",

        why:
          "SQLAlchemy simplified database interactions while allowing the project to maintain clean object-oriented models and well-defined relationships.",

        tradeoffs: [
          "Additional ORM abstraction",
          "Improved maintainability",
          "Database portability"
        ],

        usedFor: [
          "Database models",
          "Relationships",
          "Database queries"
        ]
      },

      {
        title: "JWT Authentication",

        why:
          "JWT authentication enabled secure stateless authentication for API requests while keeping the backend scalable and independent of server-side sessions.",

        tradeoffs: [
          "Requires token management",
          "Highly scalable",
          "Industry-standard authentication"
        ],

        usedFor: [
          "User authentication",
          "API security",
          "Session management"
        ]
      },

      {
        title: "Role-Based Authorization",

        why:
          "Different user roles required different levels of access. Role-based authorization ensured users could only perform actions appropriate for their permissions.",

        tradeoffs: [
          "Additional authorization logic",
          "Improved application security",
          "Easier future expansion"
        ],

        usedFor: [
          "Permission management",
          "Administrative controls",
          "Secure API endpoints"
        ]
      }
    ],

    challenges: [
      "Designing a normalized relational database schema",
      "Coordinating backend development within a collaborative team environment",
      "Implementing secure authentication and authorization",
      "Maintaining clean API contracts for frontend integration",
      "Ensuring backend scalability while keeping the codebase maintainable"
    ],

    lessonsLearned: [
      "Clear communication between frontend and backend developers is essential for successful full-stack projects.",
      "Well-designed database relationships simplify API development and future maintenance.",
      "Authentication and authorization should be considered early in the design process rather than added later.",
      "Modular backend architecture significantly improves maintainability as projects grow."
    ],

    futureWork: [
      "Deploy using PostgreSQL",
      "Containerize the backend with Docker",
      "Add automated API testing",
      "Generate OpenAPI documentation",
      "Implement email notifications",
      "Build an administrative analytics dashboard",
      "Improve logging and monitoring",
      "Support cloud deployment"
    ],

    github: "https://github.com/j-bridge/volunteerhub.com",

    image: "/images/projects/volunteerhub.png",

    featured: false
  },
  {
    slug: "autotrack",
    title: "AutoTrack",
    tagline: "Native Vehicle Tracking App for Apple Platforms",
    projectType: "Personal Project",
    role: "Developer",
    status: "In Development",
    shortDescription: "AutoTrack is an iOS application for managing vehicles and maintenance records, built with Swift, SwiftUI, and SwiftData. It includes persistent local data, service history, and confirmation dialogs.",
    problem: "Vehicle and maintenance details need to remain organized and available in a straightforward native app.",
    solution: "AutoTrack uses SwiftUI for its iOS interface and SwiftData for local persistence of vehicle and maintenance information, including service history and confirmation dialogs.",
    timeline: [
      { title: "Application Foundation", description: "Started a native vehicle tracking application using Swift and SwiftUI." },
      { title: "Vehicle and Service Records", description: "Added vehicle management and maintenance records with local persistence and service history." },
    ],
    architecture: [
      { title: "Native Interface", description: "Renders the app experience with SwiftUI.", responsibilities: ["Views", "User interaction"], technologies: ["Swift", "SwiftUI"], why: "Uses Apple's declarative UI framework for a native application." },
      { title: "Persistence", description: "Stores application data with SwiftData.", responsibilities: ["Data models", "Persistence"], technologies: ["SwiftData"], why: "Provides native persistence for the application's structured data." },
    ],
    features: ["Native SwiftUI application", "SwiftData persistence"],
    technologies: ["Swift", "SwiftUI", "SwiftData"],
    metrics: [],
    engineeringDecisions: [
      { title: "SwiftUI", why: "Builds the user interface with Apple's native declarative framework.", tradeoffs: ["Apple platform focus", "Native interface patterns"], usedFor: ["Application views", "User interaction"] },
      { title: "SwiftData", why: "Keeps persistence integrated with the Swift application model.", tradeoffs: ["Apple platform focus", "Native data persistence"], usedFor: ["Structured application data"] },
    ],
    challenges: ["Designing a clear native workflow for vehicle information."],
    lessonsLearned: ["Native UI and persistence frameworks can keep an application architecture cohesive."],
    futureWork: ["Continue developing vehicle tracking workflows."],
    featured: false,
  },
  {
    slug: "ai-penetration-testing-agent",
    title: "AI Penetration Testing Agent",
    tagline: "Scope-Restricted Agent Evaluation in a Local OWASP Juice Shop Environment",
    projectType: "Personal Project",
    role: "Developer",
    status: "Evaluation",
    shortDescription: "An AI penetration testing agent built with Python, LiteLLM, and Ollama. Its ReAct architecture is restricted to an authorized scope and evaluated against a local OWASP Juice Shop instance.",
    problem: "Agentic security testing needs explicit scope boundaries and a controlled target so behavior can be evaluated without directing activity at unrelated systems.",
    solution: "The project combines a ReAct-style agent loop with LiteLLM and Ollama, constraining evaluation to a local OWASP Juice Shop target.",
    timeline: [
      { title: "Agent Structure", description: "Built the agent workflow in Python around a scope-restricted ReAct architecture." },
      { title: "Model Integration", description: "Connected model access through LiteLLM and Ollama." },
      { title: "Local Evaluation", description: "Evaluated the agent against a local OWASP Juice Shop instance." },
    ],
    architecture: [
      { title: "Scope Boundary", description: "Restricts agent actions to the configured local evaluation target.", responsibilities: ["Target scope", "Action boundary"], technologies: ["Python"], why: "Keeps testing within the authorized lab environment." },
      { title: "ReAct Agent", description: "Coordinates reasoning and permitted actions in an agent loop with bounded execution.", responsibilities: ["Reasoning", "Bounded execution", "Observation"], technologies: ["Python", "LiteLLM"], why: "Structures the evaluation as iterative reasoning under a defined scope." },
      { title: "Response Analysis and Evidence", description: "Analyzes HTTP responses and tracks local lab evidence with SHA-256 hashes.", responsibilities: ["HTTP response analysis", "Evidence integrity tracking"], technologies: ["Python", "SHA-256"], why: "Supports review of collected lab evidence while keeping assessment details out of the public case study." },
      { title: "Local Model and Target", description: "Runs model access through Ollama and evaluates against local OWASP Juice Shop.", responsibilities: ["Model inference", "Local target evaluation"], technologies: ["Ollama", "OWASP Juice Shop"], why: "Keeps the test target in a controlled local environment." },
    ],
    features: ["Python agent", "LiteLLM and Ollama integration", "Scope-restricted ReAct architecture", "Bounded execution", "HTTP response analysis", "SHA-256 evidence tracking", "Evaluation against local OWASP Juice Shop"],
    technologies: ["Python", "LiteLLM", "Ollama", "OWASP Juice Shop", "SHA-256"],
    metrics: [],
    engineeringDecisions: [
      { title: "Scope-Restricted Actions", why: "The agent's evaluation boundary is limited to the local OWASP Juice Shop environment.", tradeoffs: ["Controlled evaluation scope", "Requires explicit boundary configuration"], usedFor: ["Target restriction", "Authorized lab testing"] },
      { title: "LiteLLM and Ollama", why: "Connects the agent workflow to a locally available model through a model integration layer.", tradeoffs: ["Local model availability", "Provider abstraction"], usedFor: ["Model access", "Agent reasoning"] },
    ],
    challenges: ["Keeping agent activity inside the intended evaluation scope."],
    lessonsLearned: ["Scope boundaries are a core part of designing security testing agents."],
    futureWork: ["Continue evaluating behavior within the local OWASP Juice Shop environment."],
    featured: false,
  }
];
