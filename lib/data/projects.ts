import type { Project } from "@/lib/types";

export const projects: Project[] = [
  {
    slug: "tax-intelligence-platform",
    name: "Tax Intelligence Platform",
    client: "Government & Public Sector",
    industry: "Government & Public Sector",
    year: "2024",
    thumbnail: "/projects/tax-intelligence-thumb.jpg",
    heroImage: "/projects/tax-intelligence-hero.jpg",
    tags: ["AI", "Fintech", "Government", "Compliance"],
    services: ["custom-software-development", "ai-integration"],
    shortDescription:
      "A tax compliance and analytics platform that automates VAT processing, e-receipt generation, and risk assessment for Ethiopian tax workflows.",
    challenge:
      "Tax collection and compliance monitoring relied heavily on manual data entry, paper-based receipts, and fragmented databases. This led to revenue leakage, slow processing times, and difficulty identifying non-compliant filings. The system needed to handle high transaction volumes across diverse business types while complying with evolving Ethiopian tax regulations.",
    approach:
      "We conducted a discovery phase with tax officials, accountants, and business owners to map every workflow. We designed a modular, cloud-native architecture that scales horizontally during peak filing periods. Machine learning models were trained on historical tax data to flag anomalies and predict non-compliance risks, rolled out in phases starting with larger organizations.",
    solution:
      "The Tax Intelligence Platform features automated VAT calculation and e-receipt generation aligned with Ethiopian regulations, a real-time dashboard for tax liability monitoring, an AI-powered risk scoring engine that flags suspicious filings, multi-language support in Amharic and English, API integrations with major Ethiopian banks, and a mobile app for taxpayers to file returns on the go.",
    results: [
      { value: "40%", label: "Reduction in processing time" },
      { value: "25%", label: "Increase in tax compliance rates" },
      { value: "2M+", label: "Transactions processed monthly" },
      { value: "60%", label: "Decrease in manual data entry" },
    ],
    techStack: [
      "Next.js",
      "TypeScript",
      "Python",
      "TensorFlow",
      "PostgreSQL",
      "AWS",
      "Docker",
      "Redis",
    ],
    relatedProjects: ["novek-erp-manufacturing", "ecommerce-platform"],
    featured: true,
  },
  {
    slug: "hospitality-management-platform",
    name: "Hospitality Management System",
    client: "Hospitality & Resorts",
    industry: "Hospitality",
    year: "2024",
    thumbnail: "/projects/hospitality-management-thumb.jpg",
    heroImage: "/projects/hospitality-management-hero.jpg",
    tags: ["Hospitality", "Cloud Platform", "Multi-property", "Analytics"],
    services: ["custom-software-development", "digital-consulting"],
    shortDescription:
      "A hotel and resort management platform handling reservations, guest services, housekeeping, and revenue analytics across multiple properties.",
    challenge:
      "Operating multiple resort properties across Ethiopia with different service offerings created fragmented workflows, with separate properties using different tools for bookings, housekeeping, and guest management. This caused double bookings, inconsistent guest experiences, and difficulty generating consolidated financial reports across locations.",
    approach:
      "We worked on-site to observe daily operations firsthand, mapped every guest touchpoint from booking to checkout, and identified integration points with third-party platforms such as OTAs. We delivered iteratively with bi-weekly demos for property managers so the platform matched real operational needs.",
    solution:
      "The system provides a centralized booking engine with real-time availability across all properties, automated housekeeping task management, guest preference tracking, integrated point-of-sale for restaurants and spa services, revenue management with dynamic pricing recommendations, and a mobile app for floor staff.",
    results: [
      { value: "35%", label: "Increase in occupancy rate" },
      { value: "50%", label: "Reduction in double bookings" },
      { value: "20%", label: "Improvement in guest satisfaction scores" },
      { value: "3x", label: "Faster check-in and checkout process" },
    ],
    techStack: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "Redis",
      "AWS",
      "React Native",
    ],
    relatedProjects: ["restaurant-chain-management", "property-management"],
    featured: true,
  },
  {
    slug: "novek-erp-manufacturing",
    name: "Enterprise Resource Planning System",
    client: "Manufacturing & Supply Chain",
    industry: "Manufacturing",
    year: "2023",
    thumbnail: "/projects/erp-manufacturing-thumb.jpg",
    heroImage: "/projects/erp-manufacturing-hero.jpg",
    tags: ["ERP", "Manufacturing", "Supply Chain", "Finance"],
    services: ["custom-software-development", "digital-consulting"],
    shortDescription:
      "A full-suite ERP system unifying procurement, production planning, inventory management, HR, and financial reporting for an Ethiopian manufacturer.",
    challenge:
      "Operations were scaling rapidly while still relying on disconnected spreadsheets and legacy software. Procurement, production, and finance teams operated in silos, leading to inventory shortages, production delays, and inaccurate financial forecasting. They needed one unified system built for manufacturing workflows and accessible to non-technical staff.",
    approach:
      "We audited business processes across departments and designed a modular ERP architecture so each department could adopt modules incrementally without disrupting operations. Stakeholders participated in the design process, and we ran parallel testing with live data before full cutover.",
    solution:
      "The ERP includes automated procurement with vendor management and purchase order workflows, production planning and scheduling with real-time capacity tracking, warehouse and inventory management with barcode scanning, HR and payroll aligned with Ethiopian labor regulations, financial accounting with multi-currency support and automated reporting, and executive dashboards with cross-department KPIs.",
    results: [
      { value: "45%", label: "Reduction in inventory carrying costs" },
      { value: "30%", label: "Improvement in on-time delivery" },
      { value: "60%", label: "Faster month-end financial close" },
      { value: "8hrs", label: "Saved weekly per department on reporting" },
    ],
    techStack: [
      "React",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "Docker",
      "Kubernetes",
      "Redis",
      "AWS",
    ],
    relatedProjects: ["tax-intelligence-platform", "ecommerce-platform"],
    featured: true,
  },
  {
    slug: "ecommerce-platform",
    name: "E-Commerce Platform",
    client: "Retail & E-Commerce",
    industry: "Retail",
    year: "2023",
    thumbnail: "/projects/ecommerce-platform-thumb.jpg",
    heroImage: "/projects/ecommerce-platform-hero.jpg",
    tags: ["E-Commerce", "Payments", "Retail", "Mobile"],
    services: ["custom-software-development", "digital-marketing"],
    shortDescription:
      "An e-commerce platform with local payment integration, real-time inventory sync, and a mobile-first shopping experience for an Ethiopian retail brand.",
    challenge:
      "Expanding beyond physical stores to reach customers across Ethiopia online required overcoming gaps in off-the-shelf platforms, which lacked support for Ethiopian payment methods like telebirr and CBE Birr, had limited Amharic language support, and did not fit the local logistics landscape.",
    approach:
      "We designed the platform mobile-first to match how shoppers browse and buy in Ethiopia, with local payment gateway integration prioritized from the start and logistics flows adapted to local delivery realities.",
    solution:
      "The platform features a mobile-first responsive storefront with Amharic and English language support, payment integration supporting telebirr, CBE Birr, Amole, and card payments, real-time inventory sync across physical stores and the online catalog, an order management system with delivery tracking and driver assignment, a loyalty program with points and referral rewards, and an admin dashboard with sales analytics.",
    results: [
      { value: "300%", label: "Growth in online sales within 6 months" },
      { value: "15K+", label: "Active monthly users" },
      { value: "98.5%", label: "Payment success rate" },
      { value: "4.7/5", label: "App store rating" },
    ],
    techStack: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "MongoDB",
      "Redis",
      "React Native",
      "AWS",
      "Stripe",
    ],
    relatedProjects: ["restaurant-chain-management", "novek-erp-manufacturing"],
    featured: true,
  },
  {
    slug: "restaurant-chain-management",
    name: "Restaurant Chain Management System",
    client: "Food & Beverage",
    industry: "Food & Beverage",
    year: "2024",
    thumbnail: "/projects/restaurant-chain-thumb.jpg",
    heroImage: "/projects/restaurant-chain-hero.jpg",
    tags: ["Restaurant", "POS", "Multi-branch", "Inventory"],
    services: ["custom-software-development"],
    shortDescription:
      "An integrated restaurant management platform with POS, kitchen display, multi-branch inventory, and financial reporting for an Ethiopian restaurant chain.",
    challenge:
      "Operating multiple branches across Addis Ababa without a unified system made it impossible to get a consolidated view of orders, kitchen operations, inventory, and finances. Different POS tools across branches caused reporting gaps, food waste was high due to weak inventory tracking, and manual processes slowed peak-hour service.",
    approach:
      "We spent two weeks observing branch operations from morning prep to closing, mapped workflows from seating to kitchen preparation to billing, and designed offline-first POS terminals to keep service running reliably on low-bandwidth or interrupted connections.",
    solution:
      "The system includes a tablet-based POS with table management and split billing, kitchen display systems with automated order routing by station, centralized inventory management with automated reorder alerts, recipe-based ingredient tracking, multi-branch financial consolidation with real-time dashboards, and staff scheduling and performance tracking.",
    results: [
      { value: "30%", label: "Reduction in food waste" },
      { value: "50%", label: "Decrease in customer wait times" },
      { value: "25%", label: "Increase in table turnover rate" },
      { value: "99.8%", label: "POS uptime including offline mode" },
    ],
    techStack: [
      "React",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "Redis",
      "Electron",
      "React Native",
      "Docker",
    ],
    relatedProjects: [
      "hospitality-management-platform",
      "ecommerce-platform",
    ],
    featured: true,
  },
  {
    slug: "property-management",
    name: "Property Management Platform",
    client: "Real Estate & Property",
    industry: "Real Estate",
    year: "2023",
    thumbnail: "/projects/property-management-thumb.jpg",
    heroImage: "/projects/property-management-hero.jpg",
    tags: ["Real Estate", "Property Management", "Tenant Portal", "Finance"],
    services: ["custom-software-development", "luxury-website-design"],
    shortDescription:
      "A property management platform handling tenant lifecycle, maintenance requests, rent collection, and portfolio analytics for a residential and commercial property portfolio.",
    challenge:
      "Managing a growing portfolio of residential and commercial properties across Addis Ababa through spreadsheets and manual processes led to missed maintenance requests, late rent follow-ups, and limited visibility into property performance.",
    approach:
      "We interviewed property managers, maintenance staff, and tenants to design separate connected interfaces: a self-service portal for tenants and an operations dashboard for managers, integrated with local mobile payment options and automated notifications.",
    solution:
      "The platform provides a tenant self-service portal for rent payments, maintenance requests, and document access, an owner dashboard with portfolio performance analytics and vacancy tracking, automated rent reminders and payment reconciliation via telebirr and bank transfer, a maintenance workflow with photo documentation and contractor assignment, lease management with renewal reminders, and property-level income statements.",
    results: [
      { value: "3x", label: "More units managed with the same team" },
      { value: "70%", label: "Reduction in late rent payments" },
      { value: "48hrs", label: "Average maintenance resolution time" },
      { value: "90%", label: "Tenant adoption of self-service portal" },
    ],
    techStack: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "AWS",
      "React Native",
      "Tailwind CSS",
    ],
    relatedProjects: [
      "hospitality-management-platform",
      "novek-erp-manufacturing",
    ],
    featured: false,
  },
];
