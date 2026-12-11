
export interface Service {
  number: string;
  category: string;
  title: string;
  description: string;
  offerings: string[];
  image: string;
  testimonial: string;
  author: string;
  role: string;
  avatar: string;
}

export const services: Service[] = [
  {
    number: "01",
    category: "Clinical Operations",
    title: "Clinical trials that move science forward.",
    description:
      "From study planning to execution, we streamline clinical trial operations to support efficient development, regulatory alignment, and reliable research outcomes.",
    offerings: [
      "Clinical Trial Planning & Execution",
      "Study Design & Protocol Development",
      "Clinical Operations Management",
      "Trial Monitoring & Coordination",
      "Clinical Site Management",
      "Study Performance Oversight",
    ],
    image: "/services/service-01.avif",
    testimonial:
      "Genovix brought clarity, structure, and expertise to every stage of our clinical research journey.",
    author: "James Martin",
    role: "CEO, Hamilton",
    avatar: "/team/james.png",
  },
  {
    number: "02",
    category: "Research & Development",
    title: "Turning scientific discoveries into possibilities.",
    description:
      "We bridge the gap between scientific discovery and clinical development, helping transform promising research into structured pathways for medical innovation.",
    offerings: [
      "Early-Stage Research Support",
      "Clinical Development Strategy",
      "Therapeutic Research Programs",
      "Research Protocol Design",
      "Scientific Consultation",
      "Development Planning",
    ],
    image: "/services/service-02.jpg",
    testimonial:
      "Their scientific expertise and collaborative approach helped us move our research forward with greater confidence.",
    author: "Alex Morgan",
    role: "Founder, Northstar",
    avatar: "/team/alex.png",
  },
  {
    number: "03",
    category: "Data & Technology",
    title: "Better data. More informed discoveries.",
    description:
      "We bring structure and reliability to clinical data through effective management, validation, and analysis, empowering research teams to make informed decisions.",
    offerings: [
      "Clinical Data Collection",
      "Electronic Data Capture (EDC)",
      "Data Validation & Cleaning",
      "Clinical Data Analysis",
      "Data Quality Management",
      "Clinical Research Reporting",
    ],
    image: "/services/service-03.avif",
    testimonial:
      "Genovix helped us bring greater consistency and confidence to our clinical data processes.",
    author: "Daniel Carter",
    role: "COO, Elevate",
    avatar: "/team/david.png",
  },
  {
    number: "04",
    category: "Regulatory & Compliance",
    title: "Building confidence through quality and compliance.",
    description:
      "We help navigate complex regulatory landscapes with structured documentation, quality-focused processes, and compliance support throughout clinical development.",
    offerings: [
      "Regulatory Strategy Support",
      "Regulatory Documentation",
      "Good Clinical Practice (GCP)",
      "Quality Management Systems",
      "Clinical Trial Compliance",
      "Audit & Inspection Readiness",
    ],
    image: "/services/service-04.jpg",
    testimonial:
      "Their attention to quality and regulatory requirements made our research processes more structured and dependable.",
    author: "Sarah Williams",
    role: "CMO, Forma",
    avatar: "/team/priya.png",
  },
  {
    number: "05",
    category: "Site & Patient Engagement",
    title: "Stronger connections. Better research experiences.",
    description:
      "We strengthen collaboration between clinical sites, investigators, research teams, and participants to create more connected and effective clinical research experiences.",
    offerings: [
      "Clinical Site Identification",
      "Site Feasibility & Selection",
      "Investigator Engagement",
      "Patient Recruitment Support",
      "Patient Retention Strategies",
      "Site Performance Coordination",
    ],
    image: "/services/service-05.jpg",
    testimonial:
      "Genovix understands that successful clinical research begins with strong relationships and meaningful collaboration.",
    author: "Michael Reed",
    role: "CEO, Meridian",
    avatar: "/testimonials/marcus.png",
  },
];



export interface TeamMember {
  id: number;
  name: string;
  role: string;
  image: string;
  bio: string;
  email: string;
  socials: {
    x?: string;
    linkedin?: string;
    instagram?: string;
    facebook?: string;
  };
}

export const teamMembers: TeamMember[] = [
  {
    id: 1,
    name: "Genovixline Spencer",
    role: "Founder & CEO",
    image: "/team/koraline.png",
    bio: "Genovixline built Genovix after a decade leading growth at two venture-backed startups, where she took both from Series A through acquisition. She founded Genovix to give mid-market companies access to the same caliber of growth strategy that used to be reserved for companies with eight-figure budgets. She specializes in go-to-market architecture and has personally led engagements that have generated over ₹200M in client revenue.",
    email: "koraline@genovix.com",
    socials: {
      x: "https://x.com/",
      linkedin: "https://linkedin.com/",
      instagram: "https://instagram.com/",
      facebook: "https://facebook.com/",
    },
  },
  {
    id: 2,
    name: "Priya Sharma",
    role: "Head of Growth Strategy",
    image: "/team/priya.png",
    bio: "Priya leads growth strategy at Genovix, helping businesses identify new opportunities, sharpen their positioning and develop strategies that create measurable commercial impact.",
    email: "priya@genovix.com",
    socials: {
      x: "https://x.com/",
      linkedin: "https://linkedin.com/",
      instagram: "https://instagram.com/",
    },
  },
  {
    id: 3,
    name: "James Okoro",
    role: "Senior Growth Consultant",
    image: "/team/james.png",
    bio: "James works closely with leadership teams to uncover growth opportunities, improve commercial performance and turn strategic priorities into practical execution plans.",
    email: "james@genovix.com",
    socials: {
      linkedin: "https://linkedin.com/",
      instagram: "https://instagram.com/",
    },
  },
  {
    id: 4,
    name: "Alex Tanaka",
    role: "Growth Operations Lead",
    image: "/team/alex.png",
    bio: "Alex builds the systems and operational processes that help teams work more efficiently, improve visibility and create repeatable revenue operations.",
    email: "alex@genovix.com",
    socials: {
      x: "https://x.com/",
      linkedin: "https://linkedin.com/",
    },
  },
  {
    id: 5,
    name: "David Wilson",
    role: "Head of Client Solutions",
    image: "/team/david.png",
    bio: "David leads client solutions, ensuring every engagement is aligned with business objectives and delivers meaningful outcomes for Genovix's clients.",
    email: "david@genovix.com",
    socials: {
      linkedin: "https://linkedin.com/",
      facebook: "https://facebook.com/",
    },
  },
  {
    id: 6,
    name: "Rachel Andersen",
    role: "Revenue Strategist",
    image: "/team/rachel.png",
    bio: "Rachel specializes in revenue strategy, helping businesses optimize their customer journeys, strengthen commercial models and build sustainable growth.",
    email: "rachel@genovix.com",
    socials: {
      linkedin: "https://linkedin.com/",
      instagram: "https://instagram.com/",
    },
  },
];



export interface Testimonial {
  id: number;
  quote: string;
  description?: string;
  name: string;
  role: string;
  avatar: string;
  logo?: string;
}

export const testimonials: Testimonial[] = [
  {
    id: 1,
    quote:
      "Working with Genovix transformed how we approach clinical research. Their attention to detail and commitment to quality made a meaningful difference.",
    name: "Marcus Thompson",
    role: "Clinical Operations Director",
    avatar: "/testimonials/marcus.png",
    logo: "/images/testimonials/theo-signature.svg",
  },
  {
    id: 2,
    quote:
      "Genovix understood our research objectives from the beginning. Their expertise and collaborative mindset helped us navigate complex clinical development challenges.",
    name: "David Kim",
    role: "Head of Research & Development",
    avatar: "/testimonials/david.png",
  },
  {
    id: 3,
    quote:
      "What sets Genovix apart is their commitment to building lasting partnerships. Their team brings together scientific knowledge, reliability, and a genuine focus on progress.",
    name: "Jennifer Holland",
    role: "Clinical Research Partner",
    avatar: "/testimonials/jennifer.png",
  },
];



export interface PricingPlan {
  id: string;
  name: string;
  subtitle: string;
  price: string;
  period?: string;
  description: string;
  features: string[];
  icon: "sprint" | "partnership" | "custom";
  popular?: boolean;
}

export const pricingPlans: PricingPlan[] = [
  {
    id: "sprint",
    name: "Growth Sprint",
    subtitle: "Starts at ₹2500/mo",
    price: "₹2500",
    period: "/mo",
    description:
      "A focused, 8-week engagement to diagnose your biggest growth blocker and build the plan to fix it.",
    icon: "sprint",
    features: [
      "Full-funnel diagnostic audit",
      "90-day growth roadmap",
      "Weekly strategy sessions",
      "Conversion optimization plan",
      "30-day post-engagement check-in",
    ],
  },
  {
    id: "partnership",
    name: "Growth Partnership",
    subtitle: "Starts at ₹8500/mo",
    price: "₹8500",
    period: "/mo",
    description:
      "An ongoing strategic growth partnership. We work alongside your team to execute, optimize and scale your revenue engine.",
    icon: "partnership",
    popular: true,
    features: [
      "Dedicated growth strategy team",
      "Full-funnel growth execution",
      "Weekly leadership sessions",
      "Revenue operations optimization",
      "Continuous experimentation",
      "Monthly performance reviews",
    ],
  },
  {
    id: "custom",
    name: "Custom",
    subtitle: "Get a quote",
    price: "Custom",
    description:
      "A tailored engagement designed around your business model, growth objectives and operational requirements.",
    icon: "custom",
    features: [
      "Bespoke growth strategy",
      "Custom engagement roadmap",
      "Flexible team structure",
      "Dedicated strategic support",
      "Customized performance reporting",
    ],
  },
];



export interface FAQItem {
  question: string;
  answer: string;
}

export interface FAQCategory {
  id: string;
  label: string;
  questions: FAQItem[];
}

export const faqCategories: FAQCategory[] = [
  {
    id: "general",
    label: "General",
    questions: [
      {
        question: "What exactly does Genovix do?",
        answer:
          "Genovix supports clinical research and medical innovation through research and development, clinical trial management, clinical data management, regulatory support, and site collaboration. We work alongside research teams and healthcare organizations to streamline clinical development and help turn scientific discoveries into meaningful healthcare solutions.",
      },
      {
        question: "What industries do you work with?",
        answer:
          "We work with organizations across the healthcare, pharmaceutical, biotechnology, medical technology, and clinical research sectors. Our solutions are designed to support organizations involved in medical research, therapeutic development, and clinical trials.",
      },
      {
        question: "How is Genovix different from other research organizations?",
        answer:
          "We bring together scientific expertise, operational excellence, and a collaborative approach to clinical research. Rather than focusing on isolated activities, we emphasize the complete research journey, helping teams navigate complex processes while maintaining quality, efficiency, and regulatory alignment.",
      },
      {
        question: "Who will we work with at Genovix?",
        answer:
          "You collaborate with research professionals and specialists who understand the clinical development landscape. Our team works alongside your leadership, clinical operations, research, and regulatory teams to align expertise with your study requirements and objectives.",
      },
    ],
  },
  {
    id: "pricing",
    label: "Pricing",
    questions: [
      {
        question: "How much do Genovix services cost?",
        answer:
          "The cost depends on the nature, complexity, and scope of your research requirements. Factors such as study design, trial duration, operational needs, and level of support influence the overall engagement. Contact our team to discuss your requirements and receive a tailored proposal.",
      },
      {
        question: "Do you offer customized research solutions?",
        answer:
          "Yes. We understand that every clinical research project has unique requirements. We develop tailored solutions based on your research objectives, therapeutic focus, operational needs, and development priorities.",
      },
      {
        question: "Is there a minimum engagement period?",
        answer:
          "Engagement timelines vary depending on the scope and complexity of the project. We work with you to define realistic milestones, deliverables, and timelines that align with your clinical development objectives.",
      },
      {
        question: "Can we schedule an initial consultation?",
        answer:
          "Absolutely. We offer an initial consultation to understand your research goals, discuss your challenges, and explore how Genovix can support your clinical development journey. Get in touch with our team to schedule a conversation.",
      },
    ],
  },
  {
    id: "process",
    label: "Process",
    questions: [
      {
        question: "How does the engagement process work?",
        answer:
          "Our approach follows four key phases: Discover, Design, Execute, and Advance. We begin by understanding your research objectives and assessing requirements. Next, we develop a tailored strategy, coordinate execution, and continuously evaluate progress to support meaningful research outcomes.",
      },
      {
        question: "How quickly can we get started?",
        answer:
          "Getting started begins with an initial consultation to understand your research requirements. Once the scope, objectives, and expectations are aligned, we establish the engagement plan, define key milestones, and initiate the onboarding process.",
      },
      {
        question: "Will our internal research team be involved?",
        answer:
          "Yes. Collaboration is central to our approach. We work closely with your existing researchers, clinical operations teams, investigators, and other relevant stakeholders to ensure alignment throughout the research process.",
      },
      {
        question: "How do you ensure quality throughout clinical research?",
        answer:
          "We emphasize structured processes, quality-focused execution, appropriate documentation, and regulatory alignment. Our approach incorporates ongoing oversight and performance monitoring to help maintain consistency and accountability throughout the research journey.",
      },
    ],
  },
  {
    id: "results",
    label: "Results",
    questions: [
      {
        question: "How soon can we expect to see results?",
        answer:
          "Timelines depend on the research objectives, study design, therapeutic area, and complexity of the project. We establish clear milestones and focus on maintaining progress throughout each phase of clinical development.",
      },
      {
        question: "What outcomes can we expect from working with Genovix?",
        answer:
          "Our goal is to support more structured clinical research, efficient trial operations, stronger collaboration, and reliable research processes. Specific outcomes depend on your project scope, requirements, and development objectives.",
      },
      {
        question: "Do you provide research progress reports?",
        answer:
          "Yes. Reporting and performance reviews can be structured around your project requirements. These may include study progress, operational milestones, data quality indicators, and relevant performance insights to help stakeholders stay informed.",
      },
      {
        question: "What happens after a research engagement ends?",
        answer:
          "We aim to support a smooth transition by documenting relevant processes, sharing project insights, and aligning on next steps. Depending on the engagement, continued support may also be discussed to address evolving research needs and future development priorities.",
      },
    ],
  },
];



export interface Insight {
  id: number;
  category: string;
  date: string;
  title: string;
  image: string;
  slug: string;
}

export const insights: Insight[] = [
  {
    id: 1,
    category: "Technology Selection",
    date: "March 4, 2026",
    title: "Your CRM is not the problem. Your process is.",
    image: "/insights/insight-01.png",
    slug: "your-crm-is-not-the-problem",
  },
  {
    id: 2,
    category: "Implementation",
    date: "March 3, 2026",
    title: "5 growth levers most companies ignore until it is too late.",
    image: "/insights/insight-02.png",
    slug: "5-growth-levers-companies-ignore",
  },
];
