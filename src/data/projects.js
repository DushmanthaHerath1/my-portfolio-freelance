import {
  CheckCircle2,
  Clock,
  Cpu,
  CreditCard,
  Database,
  FileText,
  GitBranch,
  Globe,
  GripVertical,
  Layers,
  Lock,
  Palette,
  Server,
  Shield,
  ShieldCheck,
  Store,
  Terminal,
  TrendingUp,
  Workflow,
  Zap,
} from "lucide-react";

export const PROJECT_FILTERS = [
  { id: "all", label: "All" },
  { id: "ai", label: "AI Systems" },
  { id: "fullstack", label: "Full-Stack" },
  { id: "frontend", label: "Frontend" },
];

export const PROJECTS = [
  {
    slug: "ai-support-agent",
    title: "AI Support & Refund Agent",
    category: "AI Pipeline",
    filters: ["ai", "fullstack"],
    subtitle: "Deterministic LangGraph pipeline with supervisor interrupts",
    summary:
      "Deterministic customer support pipeline with human-in-the-loop supervisor oversight on refunds.",
    description:
      "Deterministic customer support pipeline with human-in-the-loop supervisor oversight on refunds, stateful PostgreSQL checkpoints, and real-time SSE streaming.",
    stack: ["LangGraph", "FastAPI", "React 19"],
    githubUrl: "https://github.com/DushmanthaHerath1/support-ticket-agent",
    coverImage: "/images/projects/ai-support-agent/cover.webp",
    coverAlt: "AI Support & Refund Agent workflow visualization",
    screenshots: [
      {
        src: "/images/projects/ai-support-agent/screen-1.webp",
        shortTitle: "Support Chat UI",
        title: "Customer Support Chat Interface",
        caption:
          "Main conversational UI where customers submit inquiries and refund requests with real-time streamed AI responses.",
      },
      {
        src: "/images/projects/ai-support-agent/screen-2.webp",
        shortTitle: "Admin Dashboard",
        title: "Ticket & Operations Admin Dashboard",
        caption:
          "Centralized admin view for monitoring active support tickets, order context, and automated resolution statuses.",
      },
      {
        src: "/images/projects/ai-support-agent/screen-3.webp",
        shortTitle: "Supervisor Approval Queue",
        title: "Human-in-the-Loop Supervisor Queue",
        caption:
          "Live SSE-streamed refund approval dashboard giving supervisors full auditability before financial actions execute.",
      },
    ],
    technologies: [
      { icon: Terminal, label: "Python" },
      { icon: Zap, label: "FastAPI" },
      { icon: Workflow, label: "LangGraph" },
      { icon: Globe, label: "React 19" },
      { icon: Server, label: "PostgreSQL" },
      { icon: Database, label: "SQLAlchemy" },
    ],
    features: [
      {
        icon: GitBranch,
        title: "Stateful Graph Orchestration",
        description:
          "LangGraph execution backed by PostgreSQL state checkpoints so paused refund threads resume cleanly across server restarts.",
      },
      {
        icon: Database,
        title: "Deterministic Context Preloading",
        description:
          "Order history, return windows, and policy thresholds are preloaded via SQLAlchemy before LLM routing to prevent hallucinated eligibility.",
      },
      {
        icon: ShieldCheck,
        title: "Human-in-the-Loop Interrupts",
        description:
          "Financial refund actions trigger an explicit approval gate streamed live to the React 19 supervisor dashboard over Server-Sent Events.",
      },
      {
        icon: CheckCircle2,
        title: "Schema-Enforced APIs",
        description:
          "FastAPI endpoints with Pydantic v2 validation enforce strict payload contracts across 200+ validated support and refund test queries.",
      },
    ],
    relatedSlugs: ["crumb-and-crust", "cv-engine"],
  },
  {
    slug: "crumb-and-crust",
    title: "Crumb & Crust",
    category: "Full-Stack",
    filters: ["fullstack"],
    subtitle: "Capacity-aware bakery ordering & kitchen management",
    summary:
      "Full-stack bakery ordering and kitchen management system with capacity-aware scheduling.",
    description:
      "Full-stack bakery ordering and kitchen management system with capacity-aware pickup scheduling and idempotent PayPal v2 checkout.",
    stack: ["FastAPI", "React 19", "PayPal API"],
    githubUrl: "https://github.com/DushmanthaHerath1/Crumb-and-Crust",
    coverImage: "/images/projects/crumb-and-crust/cover.webp",
    coverAlt: "Crumb & Crust artisan bakery ordering platform",
    screenshots: [
      {
        src: "/images/projects/crumb-and-crust/screen_1.webp",
        shortTitle: "Storefront & Kitchen",
        title: "Artisan Bakery Storefront",
        caption:
          "Responsive customer ordering flow with real-time pickup slot availability computed against daily kitchen capacity.",
      },
      {
        src: "/images/projects/crumb-and-crust/screen_2.webp",
        shortTitle: "Kitchen Queue",
        title: "Kitchen Operations Portal",
        caption:
          "JWT-protected staff dashboard for managing order queues, prep statuses, and blackout dates.",
      },
      {
        src: "/images/projects/crumb-and-crust/screen_3.webp",
        shortTitle: "Checkout Screen",
        title: "Idempotent PayPal Checkout",
        caption:
          "Pickup slot selection and PayPal Orders v2 checkout with server-side capture verification to prevent duplicate charges.",
      },
      {
        src: "/images/projects/crumb-and-crust/screen_4.webp",
        shortTitle: "Cart Drawer",
        title: "Interactive Cart Drawer",
        caption:
          "Slide-over Zustand-powered cart drawer with live item quantity controls, subtotal calculation, and direct checkout flow.",
      },
    ],
    technologies: [
      { icon: Zap, label: "FastAPI" },
      { icon: Globe, label: "React 19" },
      { icon: CreditCard, label: "PayPal API" },
      { icon: Server, label: "PostgreSQL" },
      { icon: Layers, label: "Alembic" },
      { icon: Cpu, label: "Zustand" },
    ],
    features: [
      {
        icon: Clock,
        title: "Capacity-Aware Scheduling",
        description:
          "Enforces product lead times, blackout dates, and daily batch limits directly in FastAPI service logic.",
      },
      {
        icon: Lock,
        title: "Idempotent PayPal Capture",
        description:
          "Server-side PayPal Orders v2 verification paired with UUID idempotency keys prevents duplicate charges.",
      },
      {
        icon: Store,
        title: "Kitchen Operations Portal",
        description:
          "OAuth2 and JWT-protected dashboard for staff to manage order queues and update prep statuses.",
      },
      {
        icon: Database,
        title: "Versioned Migrations",
        description:
          "Relational PostgreSQL schema managed cleanly with Alembic alongside a React 19 + Zustand storefront.",
      },
    ],
    relatedSlugs: ["ai-support-agent", "cv-engine"],
  },
  {
    slug: "cv-engine",
    title: "CV Engine",
    category: "Commercial",
    filters: ["frontend"],
    subtitle: "Privacy-first ATS resume builder & PDF synthesizer",
    summary:
      "Privacy-first ATS resume builder commercially deployed, generating over LKR 50,000 in revenue.",
    description:
      "Privacy-first ATS resume builder running 100% client-side with zero data retention, modular templates, and commercial deployment generating LKR 50,000+.",
    stack: ["React 19", "React PDF", "@dnd-kit"],
    githubUrl: "https://github.com/DushmanthaHerath1/CV-Creator",
    coverImage: "/images/projects/cv-engine/cover.webp",
    coverAlt: "CV Engine privacy-first ATS resume builder",
    screenshots: [
      {
        src: "/images/projects/cv-engine/screen-1.webp",
        shortTitle: "Landing Page",
        title: "CV Engine Landing Page",
        caption:
          "Privacy-first product landing page introducing zero-retention client-side resume generation and ATS-tested templates.",
      },
      {
        src: "/images/projects/cv-engine/screen-2.webp",
        shortTitle: "CV Crafting Tool",
        title: "Interactive CV Crafting Studio",
        caption:
          "Live split-pane editor with structured form sections, drag-and-drop reordering, and instant template switching.",
      },
      {
        src: "/images/projects/cv-engine/screen-3.webp",
        shortTitle: "Crafted CV Sample",
        title: "ATS-Ready Crafted CV Preview",
        caption:
          "Vector-sharp, selectable-text PDF resume synthesized directly inside the tool with clean typographic hierarchy.",
      },
    ],
    technologies: [
      { icon: Globe, label: "React 19" },
      { icon: FileText, label: "React PDF" },
      { icon: GripVertical, label: "@dnd-kit" },
      { icon: Palette, label: "Tailwind CSS" },
      { icon: ShieldCheck, label: "Zod" },
    ],
    features: [
      {
        icon: Shield,
        title: "100% Client-Side Privacy",
        description:
          "Zero server storage or third-party data retention; all PDF synthesis happens locally in the browser.",
      },
      {
        icon: Layers,
        title: "Extensible Template Registry",
        description:
          "Five ATS-tested templates decoupled from form state for instant switching without re-entering data.",
      },
      {
        icon: GripVertical,
        title: "Accessible Reordering",
        description:
          "Integrated @dnd-kit for smooth keyboard and pointer reordering of resume sections and bullets.",
      },
      {
        icon: TrendingUp,
        title: "Commercial Provenance",
        description:
          "Deployed in a live CV-writing service, iterating on typography and spacing to generate over LKR 50,000.",
      },
    ],
    relatedSlugs: ["ai-support-agent", "crumb-and-crust"],
  },
];

export function getProjectBySlug(slug) {
  if (typeof slug !== "string") return null;
  return PROJECTS.find((project) => project.slug === slug) ?? null;
}

export function getRelatedProjects(project) {
  if (!project || !Array.isArray(project.relatedSlugs)) return [];
  return project.relatedSlugs
    .map((slug) => getProjectBySlug(slug))
    .filter(Boolean);
}
