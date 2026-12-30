import type {
  FAQItem,
  Integration,
  ProcessStep,
  Product,
  ProductFeature,
  UseCase,
} from "@/lib/types";

export const newProducts: Product[] = [
  {
    slug: "e-invoicing-saas",
    name: "NOVEK E-Invoicing",
    tagline:
      "Create, send, approve, and track invoices from one secure cloud workspace.",
    description:
      "NOVEK E-Invoicing is a SaaS platform for Ethiopian businesses that need cleaner billing, faster collections, and better invoice control. It helps finance teams create professional invoices, route them for approval, attach supporting documents, track payment status, and keep searchable records for audit and reporting. The platform is designed for real business workflows: multiple branches, role-based approvals, customer statements, recurring invoices, tax-ready invoice data, and integration with ERP, accounting, payment, and document systems.",
    shortDescription:
      "E-invoicing SaaS for Ethiopian businesses covering invoice creation, approvals, payment tracking, customer statements, and audit-ready records.",
    icon: "FileText",
    heroImage: "/images/products/e-invoicing-saas.png",
    features: [
      {
        title: "Digital Invoice Creation",
        description:
          "Generate branded invoices, credit notes, pro forma invoices, and customer statements with consistent numbering, customer records, tax fields, and branch controls.",
        icon: "FileText",
        subFeatures: [
          "Branded invoice templates",
          "Recurring invoices",
          "Credit notes and adjustments",
          "Branch and department numbering",
        ],
      },
      {
        title: "Approval Workflows",
        description:
          "Route invoices through finance, sales, operations, and management approvals before they are sent to customers or posted to accounting.",
        icon: "CheckCircle2",
        subFeatures: [
          "Role-based approvals",
          "Approval limits",
          "Comment history",
          "Exception handling",
        ],
      },
      {
        title: "Payment Tracking",
        description:
          "Track paid, unpaid, overdue, and partially paid invoices with reminders, customer balance views, and reconciliation support.",
        icon: "WalletCards",
        subFeatures: [
          "Overdue invoice alerts",
          "Partial payment handling",
          "Customer aging reports",
          "Bank and payment references",
        ],
      },
      {
        title: "Audit-Ready Records",
        description:
          "Keep invoices, supporting documents, approvals, edits, exports, and delivery history in a searchable audit trail.",
        icon: "ShieldCheck",
      },
      {
        title: "Customer Delivery",
        description:
          "Send invoices by email, secure link, or customer portal so clients can view invoices, download documents, and confirm receipt.",
        icon: "Send",
      },
      {
        title: "Business Reporting",
        description:
          "Give managers visibility into revenue, collections, aging, customer balances, and invoice performance across branches or business units.",
        icon: "BarChart3",
      },
    ] as ProductFeature[],
    howItWorks: [
      {
        number: 1,
        title: "Set Up Invoice Rules",
        description:
          "Configure templates, tax fields, approval paths, numbering rules, users, branches, and customer records.",
        icon: "Settings",
      },
      {
        number: 2,
        title: "Create and Approve",
        description:
          "Teams create invoices, attach documents, and route them to the right approvers before sending.",
        icon: "ClipboardCheck",
      },
      {
        number: 3,
        title: "Send and Collect",
        description:
          "Customers receive invoices through email or portal links while your team tracks payment status and reminders.",
        icon: "Send",
      },
      {
        number: 4,
        title: "Report and Reconcile",
        description:
          "Finance reviews aging, collection status, customer statements, audit logs, and exports for accounting or ERP.",
        icon: "LineChart",
      },
    ] as ProcessStep[],
    techStack: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Redis",
      "Node.js",
      "PDF generation",
      "Email delivery",
      "Docker",
    ],
    integrations: [
      {
        name: "NOVEK ERP",
        icon: "Layers",
        description:
          "Post approved invoices to finance, revenue, receivables, inventory, and reporting modules.",
      },
      {
        name: "Accounting Systems",
        icon: "BookOpen",
        description:
          "Export invoice and payment data to accounting tools through API, CSV, or approved import templates.",
      },
      {
        name: "Payment Providers",
        icon: "CreditCard",
        description:
          "Connect invoice references to payment channels for cleaner reconciliation and collection follow-up.",
      },
      {
        name: "Document Storage",
        icon: "FolderOpen",
        description:
          "Attach contracts, delivery notes, purchase orders, receipts, and supporting evidence to each invoice.",
      },
    ] as Integration[],
    useCases: [
      {
        title: "Service Companies",
        description:
          "Create recurring invoices, attach delivery evidence, and track customer balances without spreadsheet follow-up.",
        icon: "Briefcase",
      },
      {
        title: "Distributors and Traders",
        description:
          "Issue invoices from branches, link invoices to orders, and monitor receivables across many customers.",
        icon: "Truck",
      },
      {
        title: "Hotels and Restaurants",
        description:
          "Generate customer, corporate, and event invoices with approval, statement, and collection workflows.",
        icon: "Hotel",
      },
      {
        title: "Finance Teams",
        description:
          "Maintain searchable invoice history, approval records, aging reports, and export-ready data.",
        icon: "Calculator",
      },
    ] as UseCase[],
    faq: [
      {
        question: "What is e-invoicing software?",
        answer:
          "E-invoicing software helps a business create, approve, send, store, and track invoices digitally. NOVEK E-Invoicing also supports customer statements, payment follow-up, audit logs, and integration with accounting or ERP systems.",
        category: "products",
      },
      {
        question: "How does NOVEK E-Invoicing help Ethiopian businesses?",
        answer:
          "It reduces manual invoice work, improves approval control, keeps invoice records searchable, helps teams track unpaid invoices, and gives managers better visibility into revenue and collections.",
        category: "products",
      },
      {
        question: "Can it work with our current accounting or ERP system?",
        answer:
          "Yes. The platform can integrate with NOVEK ERP, accounting software, payment systems, and document storage through APIs, exports, or structured import files.",
        category: "technical",
      },
      {
        question: "Does it support approval before invoices are sent?",
        answer:
          "Yes. You can define approval rules by branch, amount, department, customer, or role so invoices are reviewed before they are delivered or posted.",
        category: "products",
      },
      {
        question: "Is NOVEK E-Invoicing a SaaS product?",
        answer:
          "Yes. It is available as a cloud SaaS product, with private deployment options for organizations that need dedicated hosting or stricter data control.",
        category: "technical",
      },
    ] as FAQItem[],
  },
  {
    slug: "digital-family-legacy",
    name: "Tarik (Digital Family Legacy)",
    tagline:
      "Preserve family stories, documents, photos, and memories in a private digital vault.",
    description:
      "Tarik is a private family legacy and archive app for preserving the people, stories, documents, photos, audio, and video that matter across generations. Families can build profiles, organize timelines, record memories, store important documents, and invite trusted relatives with controlled access. Built for privacy, continuity, and simple family collaboration.",
    shortDescription:
      "Tarik is a private family legacy app for preserving memories, documents, stories, photos, timelines, and trusted access across generations.",
    icon: "Heart",
    heroImage: "/images/products/digital-family-legacy.png",
    features: [
      {
        title: "Family Timeline",
        description:
          "Build a living timeline of major family moments, milestones, places, photos, and stories.",
        icon: "History",
      },
      {
        title: "Private Memory Vault",
        description:
          "Store photos, videos, voice notes, letters, certificates, and important documents in one secure space.",
        icon: "Lock",
      },
      {
        title: "Controlled Family Access",
        description:
          "Invite relatives with role-based access so sensitive documents stay protected while memories can be shared.",
        icon: "Users",
      },
      {
        title: "Story Capture",
        description:
          "Use guided prompts to record life stories, cultural memories, family recipes, values, and personal lessons.",
        icon: "BookOpen",
      },
    ] as ProductFeature[],
    howItWorks: [
      {
        number: 1,
        title: "Create Family Spaces",
        description:
          "Set up a private family archive and invite trusted members.",
        icon: "Home",
      },
      {
        number: 2,
        title: "Add Memories",
        description:
          "Upload media, documents, voice notes, and written stories into organized collections.",
        icon: "Upload",
      },
      {
        number: 3,
        title: "Preserve and Share",
        description:
          "Keep important records safe while sharing selected memories with the right people.",
        icon: "Share2",
      },
    ] as ProcessStep[],
    techStack: ["Next.js", "React Native", "PostgreSQL", "Object storage", "Encryption", "Node.js"],
    integrations: [
      {
        name: "Cloud Storage",
        icon: "Cloud",
        description:
          "Securely store photos, videos, documents, and voice recordings.",
      },
      {
        name: "Email Invitations",
        icon: "Mail",
        description:
          "Invite relatives and manage access to shared family spaces.",
      },
      {
        name: "Mobile Capture",
        icon: "Smartphone",
        description:
          "Capture voice notes, photos, and memories directly from mobile devices.",
      },
    ] as Integration[],
    useCases: [
      {
        title: "Families Preserving Memories",
        description:
          "Keep stories, photos, and voice notes organized instead of scattered across phones and chats.",
        icon: "Heart",
      },
      {
        title: "Diaspora Families",
        description:
          "Give family members in different countries a shared place for heritage, milestones, and memories.",
        icon: "Globe",
      },
      {
        title: "Document Organization",
        description:
          "Store important certificates, letters, and family records with controlled access.",
        icon: "FolderOpen",
      },
    ] as UseCase[],
    faq: [
      {
        question: "What is Digital Family Legacy?",
        answer:
          "It is a private app for preserving family memories, stories, photos, videos, and important documents in one organized digital archive.",
        category: "products",
      },
      {
        question: "Can family members have different access levels?",
        answer:
          "Yes. You can control who can view, upload, edit, or manage specific family spaces and records.",
        category: "technical",
      },
      {
        question: "Is the app only for photos?",
        answer:
          "No. It supports stories, voice notes, videos, documents, timelines, and structured family profiles.",
        category: "products",
      },
    ] as FAQItem[],
  },
  {
    slug: "pay-per-minute-connect",
    name: "Pay Per Minute Connect",
    tagline: "Let customers pay for expert calls by the minute.",
    description:
      "Pay Per Minute Connect is a customer connection platform for experts, consultants, creators, advisors, tutors, and service providers who want to charge for live conversations by time. Customers can discover providers, book or start calls, see per-minute pricing, pay securely, and receive call history. Providers get scheduling, wallet, payout, rating, and availability tools in one dashboard.",
    shortDescription:
      "Pay-per-minute calling and consultation platform with booking, payments, availability, provider profiles, ratings, and wallet workflows.",
    icon: "Phone",
    heroImage: "/images/products/pay-per-minute-connect.png",
    features: [
      {
        title: "Per-Minute Billing",
        description:
          "Charge customers based on call duration with clear pricing, balance tracking, and call records.",
        icon: "Timer",
      },
      {
        title: "Provider Marketplace",
        description:
          "Create expert profiles with categories, availability, pricing, ratings, and service descriptions.",
        icon: "Store",
      },
      {
        title: "Booking and Live Calls",
        description:
          "Support scheduled consultations, instant calls, customer queues, and follow-up requests.",
        icon: "PhoneCall",
      },
      {
        title: "Wallet and Payouts",
        description:
          "Track customer payments, provider earnings, platform fees, refunds, and payout requests.",
        icon: "Wallet",
      },
    ] as ProductFeature[],
    howItWorks: [
      {
        number: 1,
        title: "List Providers",
        description:
          "Experts create profiles, choose categories, set rates, and define available times.",
        icon: "UserPlus",
      },
      {
        number: 2,
        title: "Customers Connect",
        description:
          "Customers find a provider, add balance or pay, and start a scheduled or instant session.",
        icon: "Phone",
      },
      {
        number: 3,
        title: "Billing Runs Automatically",
        description:
          "The platform calculates time, fees, earnings, and session records automatically.",
        icon: "Calculator",
      },
    ] as ProcessStep[],
    techStack: ["React Native", "Next.js", "WebRTC", "Node.js", "PostgreSQL", "Redis"],
    integrations: [
      {
        name: "Payment Gateways",
        icon: "CreditCard",
        description:
          "Accept wallet top-ups, direct payments, and provider payout workflows.",
      },
      {
        name: "Voice and Video",
        icon: "Video",
        description:
          "Connect customers and providers through voice or video sessions.",
      },
      {
        name: "Notifications",
        icon: "Bell",
        description:
          "Send booking reminders, call alerts, balance notifications, and payout updates.",
      },
    ] as Integration[],
    useCases: [
      {
        title: "Consultants and Advisors",
        description:
          "Monetize short expert calls without manual invoicing or scheduling back-and-forth.",
        icon: "Briefcase",
      },
      {
        title: "Tutors and Coaches",
        description:
          "Offer paid learning or coaching sessions with flexible session length.",
        icon: "GraduationCap",
      },
      {
        title: "Creator Communities",
        description:
          "Let followers pay for direct calls, advice sessions, or private Q&A time.",
        icon: "MessageCircle",
      },
    ] as UseCase[],
    faq: [
      {
        question: "What is a pay-per-minute connection app?",
        answer:
          "It is a platform where customers pay based on the time they spend speaking with a provider, expert, consultant, tutor, or creator.",
        category: "products",
      },
      {
        question: "Can providers set their own price?",
        answer:
          "Yes. Providers can define per-minute rates, availability, service categories, and profile details.",
        category: "products",
      },
      {
        question: "Does it support scheduled and instant calls?",
        answer:
          "Yes. The platform can support both appointment-based calls and instant availability workflows.",
        category: "technical",
      },
    ] as FAQItem[],
  },
  {
    slug: "ai-dating-companion",
    name: "Spark (AI Dating Companion)",
    tagline:
      "An AI dating companion that acts as your wingman to keep dates fun and engaging.",
    description:
      "Spark is an AI dating companion platform designed to help people on a date create a more fun, comfortable, and engaging environment. Whether preparing beforehand or navigating a live conversation, Spark helps reduce awkward moments with natural conversation prompts, ideas, and coaching focused on genuine connection and respect.",
    shortDescription:
      "Spark is an AI dating companion platform that helps people keep dates fun, natural, and engaging.",
    icon: "MessageCircle",
    heroImage: "/images/products/ai-dating-companion.png",
    features: [
      {
        title: "Conversation Practice",
        description:
          "Practice opening messages, follow-ups, and difficult conversations with respectful feedback.",
        icon: "MessagesSquare",
      },
      {
        title: "Awkwardness Support",
        description:
          "Get practical suggestions for handling silence, nervousness, unclear signals, and first-date pressure.",
        icon: "Sparkles",
      },
      {
        title: "Tone and Intent Checks",
        description:
          "Review messages for clarity, kindness, confidence, and boundaries before sending.",
        icon: "CheckCircle2",
      },
      {
        title: "Date Planning",
        description:
          "Generate simple date plans, conversation topics, and follow-up ideas based on personal preferences.",
        icon: "CalendarHeart",
      },
    ] as ProductFeature[],
    howItWorks: [
      {
        number: 1,
        title: "Share Context",
        description:
          "The user explains the situation, goal, comfort level, and boundaries.",
        icon: "MessageCircle",
      },
      {
        number: 2,
        title: "Practice Safely",
        description:
          "The companion suggests respectful options and helps the user practice before real conversations.",
        icon: "ShieldCheck",
      },
      {
        number: 3,
        title: "Reflect and Improve",
        description:
          "After a conversation or date, the user can reflect and learn what to improve next time.",
        icon: "RefreshCw",
      },
    ] as ProcessStep[],
    techStack: ["React Native", "Next.js", "TypeScript", "LLM APIs", "PostgreSQL", "Moderation"],
    integrations: [
      {
        name: "Safety Moderation",
        icon: "Shield",
        description:
          "Detect and block harmful, coercive, or abusive guidance patterns.",
      },
      {
        name: "User Journal",
        icon: "BookOpen",
        description:
          "Store reflections, goals, and preferences privately for better coaching.",
      },
      {
        name: "Mobile Notifications",
        icon: "Bell",
        description:
          "Send gentle reminders for planned dates, reflections, and personal goals.",
      },
    ] as Integration[],
    useCases: [
      {
        title: "First-Date Preparation",
        description:
          "Help users prepare topics, boundaries, and simple plans before meeting someone.",
        icon: "Calendar",
      },
      {
        title: "Message Review",
        description:
          "Review messages for tone, clarity, and respect before sending.",
        icon: "MailCheck",
      },
      {
        title: "Confidence Building",
        description:
          "Support users who feel nervous or awkward with practical communication practice.",
        icon: "Heart",
      },
    ] as UseCase[],
    faq: [
      {
        question: "What does AI Dating Companion do?",
        answer:
          "It helps users practice respectful dating conversations, review message tone, plan dates, and build communication confidence.",
        category: "products",
      },
      {
        question: "Is it designed to manipulate people?",
        answer:
          "No. The product is designed around consent, respect, boundaries, and self-awareness. It should help people communicate better, not pressure or deceive others.",
        category: "support",
      },
      {
        question: "Can the app help with awkward conversations?",
        answer:
          "Yes. It can suggest calm, respectful ways to handle silence, nervousness, unclear expectations, and follow-up conversations.",
        category: "products",
      },
    ] as FAQItem[],
  },
  {
    slug: "senedhub",
    name: "SenedHub",
    tagline:
      "Capital market data, disclosures, and finance intelligence for Ethiopia at senedhub.et.",
    description:
      "SenedHub (senedhub.et) is a capital market data and finance information platform for Ethiopia, built by NOVEK ICT Solutions as part of the Vyllion Capital Market Ecosystem. It helps investors, analysts, students, brokers, and financial institutions discover structured information about Ethiopian capital markets, companies, securities, disclosures, financial news, and market education in one searchable platform.",
    shortDescription:
      "SenedHub (senedhub.et) is Ethiopia's capital market data and finance information platform, part of the Vyllion ecosystem.",
    icon: "LineChart",
    heroImage: "/images/products/senedhub.png",
    features: [
      {
        title: "Market Data Pages",
        description:
          "Organize securities, companies, market categories, disclosures, and finance information in searchable pages.",
        icon: "LineChart",
      },
      {
        title: "Financial News and Education",
        description:
          "Publish market explainers, finance updates, guides, and educational content for Ethiopian users.",
        icon: "Newspaper",
      },
      {
        title: "Company Profiles",
        description:
          "Create structured company pages with key facts, documents, disclosures, and related market information.",
        icon: "Building2",
      },
      {
        title: "Research-Friendly Search",
        description:
          "Make finance and market data easier to find through clean indexing, filters, and structured content.",
        icon: "Search",
      },
    ] as ProductFeature[],
    howItWorks: [
      {
        number: 1,
        title: "Collect Sources",
        description:
          "Bring market, company, education, news, and disclosure information into organized workflows.",
        icon: "Database",
      },
      {
        number: 2,
        title: "Structure Content",
        description:
          "Turn raw information into company profiles, market pages, guides, and searchable finance content.",
        icon: "LayoutList",
      },
      {
        number: 3,
        title: "Publish and Update",
        description:
          "Keep users informed with updated pages, explainers, and data references.",
        icon: "UploadCloud",
      },
    ] as ProcessStep[],
    techStack: ["Next.js", "TypeScript", "PostgreSQL", "Search indexing", "Analytics", "CMS"],
    integrations: [
      {
        name: "Content Management",
        icon: "FileEdit",
        description:
          "Manage finance articles, market education, disclosures, and company profiles.",
      },
      {
        name: "Search",
        icon: "Search",
        description:
          "Index market and finance information so users can find what they need faster.",
      },
      {
        name: "Analytics",
        icon: "BarChart3",
        description:
          "Track topic demand, content performance, and user interest across finance categories.",
      },
    ] as Integration[],
    useCases: [
      {
        title: "Investors and Analysts",
        description:
          "Find company, market, and financial information from one focused Ethiopian finance portal.",
        icon: "LineChart",
      },
      {
        title: "Students and Professionals",
        description:
          "Learn market concepts and follow Ethiopian finance updates through educational content.",
        icon: "GraduationCap",
      },
      {
        title: "Financial Institutions",
        description:
          "Publish structured information, disclosures, updates, and educational material for market users.",
        icon: "Landmark",
      },
    ] as UseCase[],
    faq: [
      {
        question: "What is SenedHub (senedhub.et)?",
        answer:
          "SenedHub is a finance information and capital market data platform for Ethiopia, available at senedhub.et. It is built by NOVEK ICT Solutions and connects into the Vyllion Capital Market Ecosystem.",
        category: "products",
      },
      {
        question: "Who built SenedHub?",
        answer:
          "SenedHub is engineered and operated by NOVEK ICT Solutions in Addis Ababa, Ethiopia as part of its capital market technology suite (Vyllion).",
        category: "products",
      },
      {
        question: "Is SenedHub investment advice?",
        answer:
          "No. SenedHub provides structured market data, disclosures, and educational information. Users should verify data and consult licensed professionals before making investment decisions.",
        category: "support",
      },
      {
        question: "Who is SenedHub built for?",
        answer:
          "It is built for investors, brokers, analysts, students, researchers, and financial institutions following Ethiopia's capital market and financial sector.",
        category: "products",
      },
    ] as FAQItem[],
  },
  {
    slug: "broker-back-office-system",
    name: "Broker Back Office System",
    tagline:
      "Operations, reconciliation, settlement, accounting, and compliance workflows for brokerages.",
    description:
      "The Broker Back Office System helps securities brokers and capital market firms manage the operational work that happens after orders are placed. It supports client records, trade capture, allocation, settlement tracking, fees, commissions, reconciliation, statements, accounting exports, and operational controls. The goal is to reduce manual spreadsheets and give brokerage teams a reliable system of record.",
    shortDescription:
      "Brokerage operations platform for trade capture, settlement tracking, reconciliation, statements, fees, commissions, and accounting exports.",
    icon: "Briefcase",
    heroImage: "/images/products/broker-back-office-system.png",
    features: [
      {
        title: "Trade and Settlement Records",
        description:
          "Track executed trades, settlement dates, client allocations, fees, taxes, commissions, and status changes.",
        icon: "ReceiptText",
      },
      {
        title: "Client and Account Management",
        description:
          "Maintain client profiles, account documents, risk classifications, contacts, and operational status.",
        icon: "Users",
      },
      {
        title: "Reconciliation Workflows",
        description:
          "Compare trades, cash, fees, and settlement records against internal and external files.",
        icon: "GitCompare",
      },
      {
        title: "Statements and Reports",
        description:
          "Generate client statements, management reports, operational dashboards, and export files.",
        icon: "FileBarChart",
      },
    ] as ProductFeature[],
    howItWorks: [
      {
        number: 1,
        title: "Import or Capture Trades",
        description:
          "Bring execution and allocation data into a controlled back-office workflow.",
        icon: "Upload",
      },
      {
        number: 2,
        title: "Process Operations",
        description:
          "Calculate fees, track settlement, reconcile records, and manage client account updates.",
        icon: "Settings",
      },
      {
        number: 3,
        title: "Report and Export",
        description:
          "Produce statements, operational reports, compliance files, and accounting exports.",
        icon: "Download",
      },
    ] as ProcessStep[],
    techStack: ["Next.js", "TypeScript", "PostgreSQL", "Workflow engine", "Audit logs", "API"],
    integrations: [
      {
        name: "Order Management System",
        icon: "ClipboardList",
        description:
          "Receive orders, executions, allocations, and trade status from front-office workflows.",
      },
      {
        name: "Accounting",
        icon: "BookOpen",
        description:
          "Export journal entries, fees, commissions, and settlement records for finance teams.",
      },
      {
        name: "Document Management",
        icon: "FolderOpen",
        description:
          "Link client files, onboarding documents, statements, and operational evidence.",
      },
    ] as Integration[],
    useCases: [
      {
        title: "Brokerage Operations",
        description:
          "Replace spreadsheet-based trade operations with a controlled workflow and system of record.",
        icon: "Briefcase",
      },
      {
        title: "Finance and Reconciliation",
        description:
          "Track fees, receivables, payables, cash movements, and accounting exports.",
        icon: "Calculator",
      },
      {
        title: "Compliance Support",
        description:
          "Maintain audit trails, client records, reports, and operational evidence.",
        icon: "ShieldCheck",
      },
    ] as UseCase[],
    faq: [
      {
        question: "What is a broker back office system?",
        answer:
          "It is software that manages brokerage operations after orders are placed, including trade records, settlement, reconciliation, statements, fees, commissions, and reporting.",
        category: "products",
      },
      {
        question: "Can it integrate with an order management system?",
        answer:
          "Yes. It can connect to an OMS to receive order, execution, allocation, and trade status data.",
        category: "technical",
      },
      {
        question: "Does it support audit trails?",
        answer:
          "Yes. Important actions, approvals, edits, imports, exports, and records can be logged for operational review.",
        category: "support",
      },
    ] as FAQItem[],
  },
  {
    slug: "order-management-system",
    name: "Order Management System",
    tagline:
      "Manage client orders, approvals, execution status, and trade workflows in one system.",
    description:
      "The Order Management System is built for capital market participants that need controlled order capture, validation, routing, approval, execution tracking, and order history. It helps front-office and operations teams manage orders from entry to execution and post-trade handoff with cleaner visibility, fewer manual steps, and stronger audit records.",
    shortDescription:
      "Capital market order management system for order capture, validation, approvals, routing, execution tracking, and audit history.",
    icon: "ClipboardList",
    heroImage: "/images/products/order-management-system.png",
    features: [
      {
        title: "Order Capture",
        description:
          "Enter, validate, amend, cancel, and track client orders with structured order fields and required checks.",
        icon: "ClipboardList",
      },
      {
        title: "Approval Controls",
        description:
          "Apply configurable approvals by client, instrument, order value, risk level, or internal policy.",
        icon: "CheckCircle2",
      },
      {
        title: "Execution Tracking",
        description:
          "Track submitted, partially filled, filled, cancelled, rejected, and expired orders through the full lifecycle.",
        icon: "Activity",
      },
      {
        title: "Audit History",
        description:
          "Keep a complete record of order edits, approvals, status changes, comments, and handoff events.",
        icon: "History",
      },
    ] as ProductFeature[],
    howItWorks: [
      {
        number: 1,
        title: "Capture the Order",
        description:
          "Front-office users enter client order details and supporting information.",
        icon: "PenLine",
      },
      {
        number: 2,
        title: "Validate and Approve",
        description:
          "The system checks required fields, limits, controls, and approval rules.",
        icon: "ShieldCheck",
      },
      {
        number: 3,
        title: "Track Execution",
        description:
          "Users monitor status until execution details are handed to back office.",
        icon: "Activity",
      },
    ] as ProcessStep[],
    techStack: ["Next.js", "TypeScript", "PostgreSQL", "Real-time events", "API", "Audit logs"],
    integrations: [
      {
        name: "Broker Back Office",
        icon: "Briefcase",
        description:
          "Send executed order and allocation data to back-office settlement and reconciliation workflows.",
      },
      {
        name: "Client Portals",
        icon: "Users",
        description:
          "Receive client order requests or expose order status through secure portals.",
      },
      {
        name: "Reporting",
        icon: "BarChart3",
        description:
          "Generate order flow, status, client activity, and operational control reports.",
      },
    ] as Integration[],
    useCases: [
      {
        title: "Brokerage Front Office",
        description:
          "Capture and manage customer orders with consistent validation and traceability.",
        icon: "Monitor",
      },
      {
        title: "Operations Teams",
        description:
          "Receive clean order and execution data for back-office processing.",
        icon: "Settings",
      },
      {
        title: "Management Oversight",
        description:
          "Track order volume, status, exceptions, and staff activity in dashboards.",
        icon: "LineChart",
      },
    ] as UseCase[],
    faq: [
      {
        question: "What does an order management system do?",
        answer:
          "It manages the order lifecycle from capture and validation to approval, execution tracking, audit history, and back-office handoff.",
        category: "products",
      },
      {
        question: "Can order approval rules be customized?",
        answer:
          "Yes. Approval rules can be configured around order value, client profile, instrument type, user role, or internal policy.",
        category: "technical",
      },
      {
        question: "Does the system keep order history?",
        answer:
          "Yes. It records changes, comments, approvals, status updates, cancellations, and execution details.",
        category: "support",
      },
    ] as FAQItem[],
  },
  {
    slug: "middle-office-management-system",
    name: "Middle Office Management System",
    tagline:
      "Risk, controls, exceptions, reconciliation, and operational oversight between front and back office.",
    description:
      "The Middle Office Management System helps financial institutions and capital market firms manage the control layer between client-facing teams and back-office operations. It supports exception handling, risk checks, exposure monitoring, reconciliations, approvals, operational dashboards, and control reports so teams can catch issues before they become settlement, compliance, or client service problems.",
    shortDescription:
      "Middle-office platform for risk checks, exceptions, reconciliation, approvals, exposure monitoring, and operational dashboards.",
    icon: "Shield",
    heroImage: "/images/products/middle-office-management-system.png",
    features: [
      {
        title: "Exception Management",
        description:
          "Track failed validations, mismatches, missing documents, late actions, and unresolved operational issues.",
        icon: "AlertTriangle",
      },
      {
        title: "Risk and Exposure Views",
        description:
          "Monitor client, instrument, order, and operational exposure before and after execution.",
        icon: "Gauge",
      },
      {
        title: "Control Dashboards",
        description:
          "Give managers daily visibility into exceptions, approvals, reconciliations, and process bottlenecks.",
        icon: "LayoutDashboard",
      },
      {
        title: "Reconciliation Support",
        description:
          "Compare data between front office, back office, accounting, custody, and external files.",
        icon: "GitCompare",
      },
    ] as ProductFeature[],
    howItWorks: [
      {
        number: 1,
        title: "Collect Control Data",
        description:
          "Pull key records from order, client, back-office, and reporting systems.",
        icon: "Database",
      },
      {
        number: 2,
        title: "Detect Issues",
        description:
          "Flag exceptions, control breaks, missing data, and risk thresholds.",
        icon: "AlertCircle",
      },
      {
        number: 3,
        title: "Resolve and Report",
        description:
          "Assign issues, approve resolutions, and report status to management.",
        icon: "ClipboardCheck",
      },
    ] as ProcessStep[],
    techStack: ["Next.js", "TypeScript", "PostgreSQL", "Rules engine", "Dashboards", "Audit logs"],
    integrations: [
      {
        name: "Order Management",
        icon: "ClipboardList",
        description:
          "Review order data, status changes, approvals, and exceptions from the OMS.",
      },
      {
        name: "Back Office",
        icon: "Briefcase",
        description:
          "Compare settlement, allocation, fee, and reconciliation records.",
      },
      {
        name: "Risk Reports",
        icon: "Shield",
        description:
          "Export control, exposure, and exception reports for management review.",
      },
    ] as Integration[],
    useCases: [
      {
        title: "Operational Control Teams",
        description:
          "Centralize exception handling and daily process oversight.",
        icon: "Shield",
      },
      {
        title: "Risk Managers",
        description:
          "Monitor exposure, unresolved exceptions, and process control gaps.",
        icon: "Gauge",
      },
      {
        title: "Management Reporting",
        description:
          "Give leaders a clear view of daily risk, exceptions, and operational health.",
        icon: "BarChart3",
      },
    ] as UseCase[],
    faq: [
      {
        question: "What is middle office management software?",
        answer:
          "It is software for the control layer between front office and back office, covering risk checks, exceptions, reconciliations, approvals, and operational oversight.",
        category: "products",
      },
      {
        question: "Can it connect to order and back-office systems?",
        answer:
          "Yes. It can integrate with order management, broker back office, accounting, reporting, and document systems.",
        category: "technical",
      },
      {
        question: "Who uses the middle-office system?",
        answer:
          "Risk teams, operations control teams, compliance support teams, supervisors, and management users.",
        category: "products",
      },
    ] as FAQItem[],
  },
  {
    slug: "front-office-management-system",
    name: "Front Office Management System",
    tagline:
      "Client-facing workflows for leads, onboarding, orders, service, and relationship management.",
    description:
      "The Front Office Management System gives brokerages, financial service firms, and client-facing teams one workspace for prospects, onboarding, client communication, service requests, orders, relationship notes, and activity tracking. It helps teams respond faster, keep client context organized, and connect client-facing work to order, middle-office, and back-office systems.",
    shortDescription:
      "Front-office platform for client onboarding, communication, service requests, order intake, relationship notes, and activity tracking.",
    icon: "Monitor",
    heroImage: "/images/products/front-office-management-system.png",
    features: [
      {
        title: "Client Onboarding",
        description:
          "Collect client details, documents, approvals, risk profiles, and onboarding status in one workflow.",
        icon: "UserCheck",
      },
      {
        title: "Relationship Management",
        description:
          "Track calls, meetings, notes, tasks, preferences, and follow-ups for every client relationship.",
        icon: "Handshake",
      },
      {
        title: "Service Requests",
        description:
          "Manage client questions, document requests, complaints, and service tickets with accountability.",
        icon: "Inbox",
      },
      {
        title: "Order Intake",
        description:
          "Capture client order requests and hand them to the order management workflow with clear history.",
        icon: "ClipboardList",
      },
    ] as ProductFeature[],
    howItWorks: [
      {
        number: 1,
        title: "Onboard Clients",
        description:
          "Create client profiles, collect documents, and track required approvals.",
        icon: "UserPlus",
      },
      {
        number: 2,
        title: "Manage Relationships",
        description:
          "Record interactions, follow-ups, tasks, service requests, and relationship history.",
        icon: "MessageSquare",
      },
      {
        number: 3,
        title: "Connect Operations",
        description:
          "Send validated client orders and service actions to the right downstream systems.",
        icon: "Link",
      },
    ] as ProcessStep[],
    techStack: ["Next.js", "TypeScript", "PostgreSQL", "CRM workflows", "Document storage", "API"],
    integrations: [
      {
        name: "Order Management",
        icon: "ClipboardList",
        description:
          "Send client order requests to order validation, approval, and execution workflows.",
      },
      {
        name: "Document Management",
        icon: "FolderOpen",
        description:
          "Store client onboarding documents, forms, contracts, and communication records.",
      },
      {
        name: "CRM and Notifications",
        icon: "Bell",
        description:
          "Trigger follow-ups, reminders, assignments, and service notifications.",
      },
    ] as Integration[],
    useCases: [
      {
        title: "Brokerage Relationship Managers",
        description:
          "Keep client context, tasks, orders, and service history in one place.",
        icon: "Users",
      },
      {
        title: "Client Onboarding Teams",
        description:
          "Track documents, approvals, and missing requirements for new clients.",
        icon: "UserCheck",
      },
      {
        title: "Customer Service Teams",
        description:
          "Manage requests, complaints, follow-ups, and response accountability.",
        icon: "Headphones",
      },
    ] as UseCase[],
    faq: [
      {
        question: "What is a front office management system?",
        answer:
          "It is software for client-facing teams to manage onboarding, communication, service requests, relationship notes, and order intake.",
        category: "products",
      },
      {
        question: "Can it connect to an order management system?",
        answer:
          "Yes. Client order requests can flow from front office into order validation, approval, and execution workflows.",
        category: "technical",
      },
      {
        question: "Does it replace CRM?",
        answer:
          "It can work as a specialized CRM for financial services or integrate with an existing CRM depending on the organization.",
        category: "products",
      },
    ] as FAQItem[],
  },
  {
    slug: "shareholder-management-system",
    name: "Shareholder Management System",
    tagline:
      "Manage shareholder records, ownership changes, communications, dividends, and reports.",
    description:
      "The Shareholder Management System helps companies, issuers, registrars, and financial institutions maintain accurate shareholder records. It supports shareholder profiles, ownership balances, transfers, corporate actions, dividend workflows, communication lists, document records, and reporting. The system is designed to reduce manual registry work and improve transparency for shareholder administration.",
    shortDescription:
      "Shareholder registry software for ownership records, transfers, dividends, communications, corporate actions, and reports.",
    icon: "Users",
    heroImage: "/images/products/shareholder-management-system.png",
    features: [
      {
        title: "Shareholder Registry",
        description:
          "Maintain shareholder profiles, contact details, identification records, holdings, and account status.",
        icon: "Users",
      },
      {
        title: "Ownership and Transfers",
        description:
          "Track share balances, ownership changes, transfer requests, approvals, and historical records.",
        icon: "Repeat",
      },
      {
        title: "Dividend Workflows",
        description:
          "Prepare dividend lists, payment status, withholding records, and shareholder notices.",
        icon: "Banknote",
      },
      {
        title: "Corporate Actions",
        description:
          "Manage events such as rights issues, splits, consolidations, and shareholder communications.",
        icon: "Megaphone",
      },
    ] as ProductFeature[],
    howItWorks: [
      {
        number: 1,
        title: "Build the Registry",
        description:
          "Import or create shareholder records, holdings, documents, and contact details.",
        icon: "Database",
      },
      {
        number: 2,
        title: "Manage Changes",
        description:
          "Process transfers, updates, corporate actions, dividend workflows, and approvals.",
        icon: "RefreshCw",
      },
      {
        number: 3,
        title: "Communicate and Report",
        description:
          "Generate shareholder lists, notices, dividend files, and management reports.",
        icon: "FileText",
      },
    ] as ProcessStep[],
    techStack: ["Next.js", "TypeScript", "PostgreSQL", "Audit logs", "Reporting", "Document storage"],
    integrations: [
      {
        name: "Payment Systems",
        icon: "CreditCard",
        description:
          "Support dividend payment status tracking and reconciliation workflows.",
      },
      {
        name: "Document Storage",
        icon: "FolderOpen",
        description:
          "Attach shareholder forms, identification files, transfer documents, and communications.",
      },
      {
        name: "Reporting Exports",
        icon: "Download",
        description:
          "Export shareholder lists, ownership reports, dividend files, and communication lists.",
      },
    ] as Integration[],
    useCases: [
      {
        title: "Issuers and Companies",
        description:
          "Maintain clean shareholder records and manage ownership administration.",
        icon: "Building2",
      },
      {
        title: "Registrars",
        description:
          "Process shareholder changes, transfers, dividend records, and communications.",
        icon: "ClipboardList",
      },
      {
        title: "Investor Relations",
        description:
          "Keep accurate contact lists, notices, and shareholder communication history.",
        icon: "MessageSquare",
      },
    ] as UseCase[],
    faq: [
      {
        question: "What is shareholder management software?",
        answer:
          "It is software for maintaining shareholder records, ownership balances, transfers, dividend workflows, corporate actions, and communications.",
        category: "products",
      },
      {
        question: "Can it track ownership history?",
        answer:
          "Yes. The system can keep a history of balances, transfers, approvals, documents, and changes over time.",
        category: "technical",
      },
      {
        question: "Does it support dividend workflows?",
        answer:
          "Yes. It can help prepare dividend lists, track payment status, manage withholding records, and generate shareholder notices.",
        category: "products",
      },
    ] as FAQItem[],
  },
  {
    slug: "vyllion-capital-market-ecosystem",
    name: "Vyllion Capital Market Ecosystem",
    tagline:
      "A connected suite of 12+ capital market, trading, investment, security, and AI platforms.",
    description:
      "The Vyllion Capital Market Ecosystem is a multi-product financial technology suite covering investment banking, quantitative research, high-frequency trading, portfolio management, crowdfunding, valuation, escrow, digital wallets, cybersecurity, AI workflows, and market data. It brings specialized modules together under one ecosystem, including Vyllion IBP, VyllionQuant, Vyllion HFT, Vyllion OS, Vyllion Cyber, Vyllion Crowdfund, VyllionTerminal, Vyllion IMS, Vyllion AI, Vyllion Wallet, Vyllion Valuation, Vyllion Escrow, and SenedHub, plus additional modules in development.",
    shortDescription:
      "Capital market ecosystem of 12+ products including Vyllion IBP, VyllionQuant, Vyllion HFT, Vyllion OS, Vyllion Cyber, Vyllion Crowdfund, VyllionTerminal, Vyllion IMS, Vyllion AI, Vyllion Wallet, Vyllion Valuation, Vyllion Escrow, and SenedHub.",
    icon: "Network",
    heroImage: "/images/products/vyllion-ecosystem.png",
    features: [
      {
        title: "Vyllion IBP & Crowdfund",
        description:
          "Vyllion IBP (Investment Banking Platform) and Vyllion Crowdfund support capital raising, deal workflows, and structured investor participation.",
        icon: "Briefcase",
      },
      {
        title: "VyllionQuant & Vyllion HFT",
        description:
          "Quantitative research, analytics, and high-frequency trading infrastructure engineered for speed, reliability, and structured market execution.",
        icon: "Activity",
      },
      {
        title: "VyllionTerminal & SenedHub",
        description:
          "Market terminal workspace and financial data hub SenedHub (senedhub.et) for tracking securities, disclosures, research, and market updates.",
        icon: "Monitor",
      },
      {
        title: "Vyllion IMS & Valuation",
        description:
          "Vyllion IMS (Investment and Portfolio Management System) paired with Vyllion Valuation tools for tracking holdings, performance, and asset pricing.",
        icon: "LineChart",
      },
      {
        title: "Vyllion OS & Vyllion AI",
        description:
          "Core operating platform and AI layer connecting market workflows, automation, analytics, and decision support across the ecosystem.",
        icon: "Cpu",
      },
      {
        title: "Vyllion Wallet, Escrow & Cyber",
        description:
          "Digital wallet flows, escrow protection for transactions, and Vyllion Cyber for security monitoring and infrastructure protection.",
        icon: "Shield",
      },
    ] as ProductFeature[],
    howItWorks: [
      {
        number: 1,
        title: "Pick the Modules You Need",
        description:
          "Adopt individual Vyllion products or connect multiple modules across trading, advisory, custody, and data workflows.",
        icon: "Layers",
      },
      {
        number: 2,
        title: "Configure Controls & Compliance",
        description:
          "Set roles, approvals, audit logs, security rules, and operational workflows around your organization.",
        icon: "ShieldCheck",
      },
      {
        number: 3,
        title: "Run Connected Operations",
        description:
          "Unify market data, portfolio tracking, execution, valuation, escrow, and wallet operations in one ecosystem.",
        icon: "Network",
      },
    ] as ProcessStep[],
    techStack: [
      "Rust",
      "Go",
      "Python",
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "TimescaleDB",
      "Redis",
    ],
    integrations: [
      {
        name: "SenedHub (senedhub.et)",
        description:
          "Financial and capital market data feeds connected across terminal, research, and portfolio tools.",
      },
      {
        name: "Vyllion Wallet & Escrow",
        description:
          "Settlement, wallet balances, and escrow workflows shared across ecosystem platforms.",
      },
    ] as Integration[],
    useCases: [
      {
        title: "Brokerages & Investment Firms",
        description:
          "Combine trading, terminal analytics, portfolio management, and compliance workflows.",
        icon: "Briefcase",
      },
      {
        title: "Issuers & Capital Raisers",
        description:
          "Support deal structuring, valuation, crowdfunding, and escrow-backed transactions.",
        icon: "Building2",
      },
      {
        title: "Analysts & Market Participants",
        description:
          "Access structured market data, quantitative tooling, and AI-assisted research.",
        icon: "LineChart",
      },
    ] as UseCase[],
    faq: [
      {
        question: "What products are inside the Vyllion ecosystem?",
        answer:
          "Key modules include Vyllion IBP, VyllionQuant, Vyllion HFT, Vyllion OS, Vyllion Cyber, Vyllion Crowdfund, VyllionTerminal, Vyllion IMS (Investment & Portfolio Management System), Vyllion AI, Vyllion Wallet, Vyllion Valuation, Vyllion Escrow, and SenedHub, along with additional modules.",
        category: "products",
      },
      {
        question: "Can Vyllion products be used individually?",
        answer:
          "Yes. Organizations can adopt specific modules or combine several tools within the ecosystem depending on their capital market workflows.",
        category: "products",
      },
    ] as FAQItem[],
  },
  {
    slug: "mamas-circle",
    name: "Mama's Circle",
    tagline:
      "A community and support platform for mothers navigating parenting and postpartum life.",
    description:
      "Mama's Circle is a dedicated community platform where mothers can talk openly, ask questions, share experiences, and find practical guidance on raising children. It also creates space for support around postpartum depression and emotional wellbeing, helping mothers connect with and learn from other mothers going through similar stages.",
    shortDescription:
      "Community platform for mothers to discuss parenting, access child-raising guidance, get postpartum depression support, and connect with other moms.",
    icon: "Heart",
    heroImage: "/images/products/mamas-circle.png",
    features: [
      {
        title: "Motherhood Community",
        description:
          "Discussion spaces where mothers can connect, share experiences, and support one another.",
        icon: "Users",
      },
      {
        title: "Child-Raising Information",
        description:
          "Practical guidance and shared knowledge covering everyday parenting questions and stages.",
        icon: "BookOpen",
      },
      {
        title: "Postpartum Support",
        description:
          "Supportive resources and peer conversations centered on postpartum depression and maternal wellbeing.",
        icon: "HeartHandshake",
      },
      {
        title: "Safe, Moderated Discussions",
        description:
          "Structured spaces designed to keep conversations respectful, private, and helpful.",
        icon: "ShieldCheck",
      },
    ] as ProductFeature[],
    howItWorks: [
      {
        number: 1,
        title: "Join the Community",
        description:
          "Create a profile and join groups matching your stage of motherhood.",
        icon: "Users",
      },
      {
        number: 2,
        title: "Learn & Discuss",
        description:
          "Read practical parenting guides, ask questions, and join peer discussions.",
        icon: "MessageCircle",
      },
      {
        number: 3,
        title: "Find Support",
        description:
          "Connect with other mothers and access helpful information when you need it most.",
        icon: "Heart",
      },
    ] as ProcessStep[],
    techStack: ["Next.js", "React Native", "TypeScript", "Node.js", "PostgreSQL"],
    integrations: [] as Integration[],
    useCases: [
      {
        title: "New Mothers",
        description:
          "Find reassurance, postpartum support, and peer advice during early motherhood.",
        icon: "Heart",
      },
      {
        title: "Growing Families",
        description:
          "Exchange practical tips on raising children and handling everyday parenting challenges.",
        icon: "Users",
      },
    ] as UseCase[],
    faq: [
      {
        question: "Who is Mama's Circle built for?",
        answer:
          "It is built for mothers who want a supportive space to discuss raising children, find helpful information, talk through postpartum depression, and meet other moms.",
        category: "products",
      },
    ] as FAQItem[],
  },
  {
    slug: "gojo",
    name: "Gojo",
    tagline:
      "A couples app for playing games and sharing quality time together.",
    description:
      "Gojo is a mobile app built for couples who want more fun, intentional ways to connect. It brings interactive games, conversation prompts, and shared activities into one place so partners can laugh, play, and spend better time together whether in person or apart.",
    shortDescription:
      "Couples app with interactive games and shared activities designed to help partners connect and have fun together.",
    icon: "Gamepad2",
    heroImage: "/images/products/gojo.png",
    features: [
      {
        title: "Couples Games",
        description:
          "Play light, engaging games designed specifically for two people.",
        icon: "Gamepad2",
      },
      {
        title: "Shared Activities",
        description:
          "Explore ideas, challenges, and prompts to keep time together fresh and enjoyable.",
        icon: "Sparkles",
      },
      {
        title: "Private Couple Space",
        description:
          "A simple space shared only between partners to play, keep track of moments, and connect.",
        icon: "Lock",
      },
    ] as ProductFeature[],
    howItWorks: [
      {
        number: 1,
        title: "Pair Up",
        description:
          "Invite your partner into a private shared space on Gojo.",
        icon: "Users",
      },
      {
        number: 2,
        title: "Play & Connect",
        description:
          "Choose from games and shared activities whenever you want to spend time together.",
        icon: "Gamepad2",
      },
    ] as ProcessStep[],
    techStack: ["React Native", "TypeScript", "Node.js", "PostgreSQL"],
    integrations: [] as Integration[],
    useCases: [
      {
        title: "Date Nights In",
        description:
          "Turn ordinary evenings into playful time together with games built for couples.",
        icon: "Heart",
      },
      {
        title: "Long-Distance Couples",
        description:
          "Stay connected through shared games and light daily activities from anywhere.",
        icon: "MessageCircle",
      },
    ] as UseCase[],
    faq: [
      {
        question: "What does Gojo do?",
        answer:
          "Gojo is a couples app centered on games and shared activities that help partners spend fun, meaningful time together.",
        category: "products",
      },
    ] as FAQItem[],
  },
  {
    slug: "volent",
    name: "Volent",
    tagline:
      "End-to-end event and conference management from planning to wrap-up.",
    description:
      "Volent is an event and conference management platform built to handle the full event lifecycle in one place — similar in scope to Cvent. Organizers can plan schedules, manage registrations and ticketing, coordinate speakers and attendees, run check-ins, and oversee logistics for conferences, summits, workshops, and corporate events end to end.",
    shortDescription:
      "End-to-end event and conference management platform covering planning, registration, schedules, attendees, and event operations.",
    icon: "CalendarDays",
    heroImage: "/images/products/volent.png",
    features: [
      {
        title: "Event Planning & Setup",
        description:
          "Configure event pages, venues, sessions, tracks, speakers, and organizer roles in one workspace.",
        icon: "CalendarDays",
      },
      {
        title: "Registration & Ticketing",
        description:
          "Handle attendee registration forms, ticket tiers, confirmations, and guest lists cleanly.",
        icon: "ClipboardList",
      },
      {
        title: "Schedules & Coordination",
        description:
          "Manage multi-day agendas, room assignments, speaker schedules, and attendee updates.",
        icon: "Clock",
      },
      {
        title: "On-Site Check-In & Tracking",
        description:
          "Support smooth attendee check-ins, attendance tracking, and post-event summaries.",
        icon: "CheckCircle2",
      },
    ] as ProductFeature[],
    howItWorks: [
      {
        number: 1,
        title: "Create Your Event",
        description:
          "Set up event details, agenda tracks, registration options, and speaker lineups.",
        icon: "Settings",
      },
      {
        number: 2,
        title: "Manage Attendees",
        description:
          "Collect registrations, send updates, and keep guest lists organized.",
        icon: "Users",
      },
      {
        number: 3,
        title: "Run Event Day",
        description:
          "Coordinate check-ins, sessions, and live schedule changes from one platform.",
        icon: "CheckCircle2",
      },
    ] as ProcessStep[],
    techStack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Redis"],
    integrations: [] as Integration[],
    useCases: [
      {
        title: "Conferences & Summits",
        description:
          "Coordinate multi-track programs, speakers, sponsors, and large attendee lists.",
        icon: "Building2",
      },
      {
        title: "Corporate & Community Events",
        description:
          "Organize workshops, launches, and gatherings without juggling spreadsheets.",
        icon: "CalendarDays",
      },
    ] as UseCase[],
    faq: [
      {
        question: "What kind of events is Volent built for?",
        answer:
          "Volent handles end-to-end event and conference organization, from planning and registration through schedules, check-in, and attendee management.",
        category: "products",
      },
    ] as FAQItem[],
  },
  {
    slug: "one-more-day-omd",
    name: "One More Day (OMD)",
    tagline:
      "Daily support and structure to help young people overcome addiction.",
    description:
      "One More Day (OMD) is a recovery and accountability platform focused on helping younger generations deal with addiction and work their way out of it one day at a time. It combines practical daily tracking, supportive guidance, and encouragement to make recovery more approachable and sustainable.",
    shortDescription:
      "Recovery support platform helping young people tackle addiction and build healthier habits one day at a time.",
    icon: "LifeBuoy",
    heroImage: "/images/products/one-more-day-omd.png",
    features: [
      {
        title: "Day-by-Day Progress Tracking",
        description:
          "Track recovery milestones, daily check-ins, and streaks focused on taking things one day at a time.",
        icon: "CheckCircle2",
      },
      {
        title: "Youth-Focused Support",
        description:
          "Designed around the habits, pressures, and realities young people face when trying to quit an addiction.",
        icon: "LifeBuoy",
      },
      {
        title: "Practical Guidance & Tools",
        description:
          "Simple prompts, reflection tools, and helpful resources for managing urges and staying grounded.",
        icon: "BookOpen",
      },
      {
        title: "Privacy First",
        description:
          "Built as a private, non-judgmental space where users can focus on progress at their own pace.",
        icon: "Lock",
      },
    ] as ProductFeature[],
    howItWorks: [
      {
        number: 1,
        title: "Set Your Goal",
        description:
          "Start privately by choosing what habit or addiction you want to leave behind.",
        icon: "Compass",
      },
      {
        number: 2,
        title: "Check In Daily",
        description:
          "Track each day, reflect on triggers, and follow practical steps to stay on track.",
        icon: "CheckCircle2",
      },
      {
        number: 3,
        title: "Build Momentum",
        description:
          "See your progress grow over time and lean on supportive tools during hard moments.",
        icon: "TrendingUp",
      },
    ] as ProcessStep[],
    techStack: ["React Native", "TypeScript", "Node.js", "PostgreSQL"],
    integrations: [] as Integration[],
    useCases: [
      {
        title: "Young Adults & Students",
        description:
          "Build daily accountability and healthier routines while stepping away from addictive habits.",
        icon: "Users",
      },
      {
        title: "Personal Recovery Journeys",
        description:
          "Keep a private log of check-ins, reflections, and progress one day at a time.",
        icon: "Heart",
      },
    ] as UseCase[],
    faq: [
      {
        question: "What is One More Day (OMD)?",
        answer:
          "OMD is a platform built to help young people address addiction and stay supported as they work out of it one day at a time.",
        category: "products",
      },
    ] as FAQItem[],
  },
  {
    slug: "kenu",
    name: "Kenu",
    tagline:
      "Track court case deadlines, organize legal records, and stay informed.",
    description:
      "Kenu is a platform for people handling court cases who need a reliable way to stay on top of deadlines, hearings, and case documents. It sends timely notifications, organizes case information in one place, and helps users keep their records clear and accessible instead of scattered across papers and messages.",
    shortDescription:
      "Court case tracking platform that sends deadline notifications, provides case information, and organizes legal records properly.",
    icon: "Scale",
    heroImage: "/images/products/kenu.png",
    features: [
      {
        title: "Deadline & Hearing Alerts",
        description:
          "Receive timely reminders about upcoming court dates, filing deadlines, and required steps.",
        icon: "Bell",
      },
      {
        title: "Organized Case Records",
        description:
          "Keep case files, notes, dates, and supporting documents structured and easy to find.",
        icon: "FolderOpen",
      },
      {
        title: "Clear Case Information",
        description:
          "Access relevant case details and timelines in a straightforward format without digging through paperwork.",
        icon: "FileText",
      },
    ] as ProductFeature[],
    howItWorks: [
      {
        number: 1,
        title: "Add Your Case",
        description:
          "Record case details, key dates, parties, and existing documents.",
        icon: "FolderPlus",
      },
      {
        number: 2,
        title: "Stay Notified",
        description:
          "Get alerted ahead of important deadlines and upcoming court appearances.",
        icon: "Bell",
      },
      {
        number: 3,
        title: "Keep Everything Organized",
        description:
          "Update notes and records as the case progresses so nothing gets lost.",
        icon: "CheckCircle2",
      },
    ] as ProcessStep[],
    techStack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL"],
    integrations: [] as Integration[],
    useCases: [
      {
        title: "Individuals With Court Cases",
        description:
          "Avoid missed dates and keep every document and reminder organized in one place.",
        icon: "Scale",
      },
      {
        title: "Legal Follow-Up & Documentation",
        description:
          "Maintain a clear chronological record of filings, notes, and deadlines.",
        icon: "FileText",
      },
    ] as UseCase[],
    faq: [
      {
        question: "What problem does Kenu solve?",
        answer:
          "Kenu helps people with court cases stay notified of deadlines, access organized case information, and manage their legal records properly.",
        category: "products",
      },
    ] as FAQItem[],
  },
  {
    slug: "kirkir",
    name: "Kirkir",
    tagline:
      "Voice-enabled idea debating and presentation practice to clarify your thinking.",
    description:
      "Kirkir is a platform built to help people debate ideas, practice presentations, and sharpen their arguments out loud. With voice recording built in, users can speak through their points, review how they express themselves, and clarify both their ideas and delivery before stepping into a real room.",
    shortDescription:
      "Voice-enabled platform for debating ideas, practicing presentations, and clarifying thoughts and delivery.",
    icon: "Mic",
    heroImage: "/images/products/kirkir.png",
    features: [
      {
        title: "Voice Recording & Playback",
        description:
          "Record practice runs and spoken arguments so you can hear how your ideas come across.",
        icon: "Mic",
      },
      {
        title: "Idea Debating",
        description:
          "Test assumptions, explore counterarguments, and sharpen your reasoning before presenting.",
        icon: "MessageSquare",
      },
      {
        title: "Presentation Practice",
        description:
          "Rehearse pitches, talks, and class or work presentations with clearer structure and pacing.",
        icon: "Presentation",
      },
      {
        title: "Clarity & Structure",
        description:
          "Turn rough spoken thoughts into clearer, more focused talking points and arguments.",
        icon: "Sparkles",
      },
    ] as ProductFeature[],
    howItWorks: [
      {
        number: 1,
        title: "Pick a Topic or Deck",
        description:
          "Choose the idea you want to debate or the presentation you need to practice.",
        icon: "BookOpen",
      },
      {
        number: 2,
        title: "Speak & Record",
        description:
          "Record your thoughts, pitch, or argument naturally using voice.",
        icon: "Mic",
      },
      {
        number: 3,
        title: "Review & Clarify",
        description:
          "Refine weak points, organize your message, and practice again until it lands clearly.",
        icon: "CheckCircle2",
      },
    ] as ProcessStep[],
    techStack: ["Next.js", "TypeScript", "Node.js", "Audio/Voice APIs", "PostgreSQL"],
    integrations: [] as Integration[],
    useCases: [
      {
        title: "Founders & Professionals",
        description:
          "Rehearse pitches, board presentations, and tough Q&A before high-stakes meetings.",
        icon: "Briefcase",
      },
      {
        title: "Students & Speakers",
        description:
          "Practice debates, speeches, and classroom presentations with voice recording.",
        icon: "Mic",
      },
    ] as UseCase[],
    faq: [
      {
        question: "What is Kirkir used for?",
        answer:
          "Kirkir helps people debate ideas and practice presentations using voice recording so they can clarify their thinking and improve how they communicate.",
        category: "products",
      },
    ] as FAQItem[],
  },
];
