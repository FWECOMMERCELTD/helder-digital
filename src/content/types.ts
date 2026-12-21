export type Locale = "nl" | "en";

export type ServiceSlug =
  | "web-design"
  | "social-media"
  | "seo"
  | "marketing"
  | "automation";

export type CaseSlug = "officina-di-nando" | "kastor" | "zondagsgevoel";

export type CaseFilter =
  | "websites"
  | "ecommerce"
  | "branding"
  | "marketing"
  | "solutions";

export type VisualKind = "workshop" | "shop" | "editorial";

export interface Service {
  slug: ServiceSlug;
  number: string;
  name: string;
  menu: string;
  short: string;
  summary: string;
  metaDescription: string;
  intro: string;
  audience: string;
  problems: string[];
  offerings: { title: string; text: string }[];
  benefits: string[];
  exampleTitle: string;
  example: string;
  relatedCase?: CaseSlug;
  faqs: { q: string; a: string }[];
}

export interface CaseStudy {
  slug: CaseSlug;
  name: string;
  sector: string;
  filters: CaseFilter[];
  summary: string;
  metaDescription: string;
  intro: string;
  focus: string;
  work: string[];
  note?: string;
  visualNote?: string;
  site?: string;
  services: ServiceSlug[];
  visual: VisualKind;
}

export interface SiteCopy {
  locale: Locale;
  meta: {
    homeTitle: string;
    homeDescription: string;
    servicesTitle: string;
    servicesDescription: string;
    casesTitle: string;
    casesDescription: string;
    aboutTitle: string;
    aboutDescription: string;
    contactTitle: string;
    contactDescription: string;
    notFoundTitle: string;
    notFoundBody: string;
  };
  nav: {
    home: string;
    services: string;
    cases: string;
    about: string;
    contact: string;
    cta: string;
    ctaShort: string;
    open: string;
    close: string;
    language: string;
  };
  actions: {
    meet: string;
    work: string;
    quote: string;
    service: string;
    case: string;
    backServices: string;
    backCases: string;
  };
  home: {
    eyebrow: string;
    title: string;
    lead: string;
    sectors: string;
    introTitle: string;
    introBody: string;
    benefits: { n: string; title: string; text: string }[];
    servicesTitle: string;
    servicesLead: string;
    whyTitle: string;
    why: { title: string; text: string }[];
    casesTitle: string;
    casesLead: string;
    processTitle: string;
    processLead: string;
    processNote: string;
    steps: { n: string; title: string; text: string }[];
    closeTitle: string;
    closeBody: string;
  };
  servicesPage: {
    eyebrow: string;
    title: string;
    lead: string;
    pricingNote: string;
  };
  labels: {
    forWho: string;
    solves: string;
    includes: string;
    benefits: string;
    example: string;
    related: string;
    faq: string;
    sector: string;
    focus: string;
    delivered: string;
    visual: string;
    visualNote: string;
    relatedServices: string;
    crumbsHome: string;
  };
  services: Service[];
  casesPage: {
    eyebrow: string;
    title: string;
    lead: string;
    all: string;
    filters: { id: CaseFilter; label: string }[];
    empty: string;
  };
  cases: CaseStudy[];
  about: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    principles: { title: string; text: string }[];
    roomTitle: string;
    roomText: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    lead: string;
    region: string;
    points: { title: string; text: string }[];
    meetTab: string;
    quoteTab: string;
    meetTitle: string;
    meetText: string;
    quoteTitle: string;
    quoteText: string;
    name: string;
    company: string;
    email: string;
    phone: string;
    service: string;
    message: string;
    website: string;
    sector: string;
    budget: string;
    files: string;
    optional: string;
    submitMeet: string;
    submitQuote: string;
    successTitle: string;
    successBody: string;
    successLinked: string;
    copy: string;
    copied: string;
    download: string;
    openMail: string;
    another: string;
    privacy: string;
    attachmentNote: string;
    honeypot: string;
    errors: {
      name: string;
      company: string;
      email: string;
      phone: string;
      service: string;
      message: string;
      sector: string;
    };
    serviceOptions: { value: string; label: string }[];
    sectors: string[];
    budgets: { value: string; label: string }[];
    notSure: string;
  };
  footer: {
    tagline: string;
    region: string;
    services: string;
    explore: string;
    contact: string;
    rights: string;
    ownership: string;
  };
}
