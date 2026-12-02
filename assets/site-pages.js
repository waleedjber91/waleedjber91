const site = "https://integrosystems.com";
const email = "solutions@integrosystems.com";
const saudiPhone = "+966580494810";
const linkedIn = "https://www.linkedin.com/company/integro-systems-jo/?viewAsMember=true";
const logo = "https://miaoda-conversation-file.s3cdn.medo.dev/user-9etlw4k6ww00/conv-9etlx04vicqo/20260205/file-9ety2l7msfls.png";

const projectImages = {
  ezinsure: "https://miaoda-conversation-file.s3cdn.medo.dev/user-9etlw4k6ww00/conv-9etlx04vicqo/20260205/file-9f8nyrsu5gcg.png",
  faddil: "https://miaoda-conversation-file.s3cdn.medo.dev/user-9etlw4k6ww00/conv-9etlx04vicqo/20260205/file-9f8nyrsu5mo0.png",
  aljazirah: "https://miaoda-conversation-file.s3cdn.medo.dev/user-9etlw4k6ww00/conv-9etlx04vicqo/20260205/file-9f8nyrsu5szk.png",
  saham: "/images/saham-car-rental.png",
};

const metadata = {
  "/": {
    title: "Integro Systems | Software Development & Digital Solutions",
    description: "Custom software development, FinTech, InsurTech, and mobility platforms. Build and customize digital solutions with Integro Systems.",
  },
  "/services": {
    title: "Software Development Services | Integro Systems",
    description: "Explore custom software development, web and mobile apps, API integrations, DevOps, UX/UI, and digital transformation services.",
  },
  "/solutions": {
    title: "Digital Platforms & Industry Solutions | Integro Systems",
    description: "Discover customizable FinTech, insurance aggregation, car rental, leasing, limousine, and vehicle auction platforms.",
  },
  "/solutions/fintech": {
    title: "FinTech Platforms & Software Solutions | Integro Systems",
    description: "Explore customizable FinTech platforms, financial workflows, integrations, and solutions compatible with SAMA requirements.",
  },
  "/solutions/insurance": {
    title: "Insurance Aggregation Platform | Integro Systems",
    description: "Explore customizable insurance aggregation solutions, digital insurance journeys, provider integrations, and Insurance Authority compatibility.",
  },
  "/solutions/mobility-automotive": {
    title: "Mobility & Automotive Management Platform | Integro Systems",
    description: "Discover configurable car rental, long-term leasing, limousine, fleet, and vehicle auction software solutions.",
  },
  "/projects": {
    title: "Software Projects & Case Studies | Integro Systems",
    description: "Explore selected digital platforms and software solutions delivered by Integro Systems across insurance and mobility.",
  },
  "/projects/ezinsure": {
    title: "EZinsure Case Study | Integro Systems",
    description: "Explore the EZinsure insurance aggregation web and mobile application delivered by Integro Systems.",
  },
  "/projects/faddil": {
    title: "Faddil Case Study | Integro Systems",
    description: "Explore the Faddil insurance aggregation web and mobile application delivered by Integro Systems.",
  },
  "/projects/aljazirah-rent-a-car": {
    title: "Aljazirah Rent a Car Case Study | Integro Systems",
    description: "Explore the vehicle booking and auction platform delivered for Aljazirah Rent a Car.",
  },
  "/projects/saham-car-rental": {
    title: "Saham Car Rental Case Study | Integro Systems",
    description: "Explore the vehicle booking and business automation solution delivered for Saham Car Rental.",
  },
  "/about": {
    title: "About Integro Systems | Technology & Product Engineering",
    description: "Learn about Integro Systems, our software development capabilities, industry expertise, and regional operations.",
  },
  "/contact": {
    title: "Contact Integro Systems | Start Your Project",
    description: "Contact Integro Systems to discuss custom software development, digital platforms, integrations, and technology projects.",
  },
};

const serviceUrl = "/services/?v=7";
const routes = [
  ["/", "Home"],
  [serviceUrl, "Services"],
  ["/solutions", "Solutions"],
  ["/projects", "Our Work"],
  ["/about", "About"],
  ["/contact", "Contact"],
];

const pathFor = (path) => (path === "/" ? "/" : `${path}/`);
const normalizedPath = () => window.location.pathname.replace(/\/+$/, "") || "/";
const icon = (kind = "spark") => {
  const paths = {
    spark: '<path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z"/><path d="m19 14 1.1 2.9L23 18l-2.9 1.1L19 22l-1.1-2.9L15 18l2.9-1.1L19 14Z"/>',
    code: '<path d="m8 8-4 4 4 4"/><path d="m16 8 4 4-4 4"/><path d="m14 4-4 16"/>',
    app: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 7h8M8 11h8M8 15h5"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.1 0l3-3A5 5 0 0 0 13 2.9l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.1 0l-3 3A5 5 0 0 0 11 21.1l1.7-1.7"/>',
    chart: '<path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-5 5"/>',
    cloud: '<path d="M20 16.2A4.5 4.5 0 0 0 18 7.7a6 6 0 0 0-11.6 1.8A4 4 0 0 0 7 17h12"/>',
    design: '<path d="m15 5 4 4"/><path d="M4 20h4l11-11a2.8 2.8 0 0 0-4-4L4 16v4Z"/>',
    shield: '<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/>',
    car: '<path d="m5 17-1 2v2h2l1-2h10l1 2h2v-2l-1-2"/><path d="m5 17 1.5-6h11L19 17"/><path d="M7 11 8 7h8l1 4"/><circle cx="7.5" cy="17" r=".5"/><circle cx="16.5" cy="17" r=".5"/>',
    building: '<path d="M3 21h18"/><path d="M5 21V7l7-4 7 4v14"/><path d="M9 10h.01M15 10h.01M9 14h.01M15 14h.01M10 21v-4h4v4"/>',
    briefcase: '<rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18M10 12v2h4v-2"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 11.2 18a19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 3.2 2 2 0 0 1 4.1 1h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 8.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z"/>',
    location: '<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
    chat: '<path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z"/>',
  };
  return `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">${paths[kind] || paths.spark}</svg>`;
};

const button = (label, href, secondary = false) =>
  `<a class="site-button${secondary ? " site-button-secondary" : ""}" href="${href}">${label}</a>`;
const iconCard = (title, description, href, kind = "spark", cta = "Learn more") => `
  <article class="site-card" data-slot="card">
    <div data-slot="card-header"><div class="site-icon">${icon(kind)}</div></div>
    <h3 data-slot="card-title">${title}</h3>
    <p>${description}</p>
    ${href ? `<a class="site-card-link" href="${href}">${cta} <span aria-hidden="true">→</span></a>` : ""}
  </article>`;
const cardGrid = (items, columns = "three") =>
  `<div class="site-grid site-grid--${columns}">${items.join("")}</div>`;
const sectionHeading = (title, description = "") => `
  <div class="site-section-heading"><h2>${title}</h2>${description ? `<p>${description}</p>` : ""}</div>`;
const section = (title, description, body, muted = false, id = "") => `
  <section class="site-section${muted ? " site-section-muted" : ""}"${id ? ` id="${id}"` : ""}>
    <div class="site-container">${sectionHeading(title, description)}${body}</div>
  </section>`;
const bulletList = (items, className = "site-copy-list") =>
  `<ul class="${className}">${items.map((item) => `<li>${item}</li>`).join("")}</ul>`;
const orderedList = (items) =>
  `<ol class="site-ordered-list">${items.map((item) => `<li>${item}</li>`).join("")}</ol>`;
const faqSection = (items) => `
  <div class="site-faq">${items.map(([question, answer]) => `
    <article><h3>${question}</h3><p>${answer}</p></article>`).join("")}</div>`;
const hero = ({ eyebrow = "", title, description, actions = [] }) => `
  <section class="site-hero">
    <div class="site-container site-hero-content">
      ${eyebrow ? `<p class="site-eyebrow">${eyebrow}</p>` : ""}
      <h1>${title}</h1>
      <p class="site-hero-description">${description}</p>
      ${actions.length ? `<div class="site-hero-actions">${actions.join("")}</div>` : ""}
    </div>
  </section>`;
const ctaSection = (title, description, actions) => `
  <section class="site-cta"><div class="site-container">
    <h2>${title}</h2><p>${description}</p>
    <div class="site-cta-actions">${actions.join("")}</div>
  </div></section>`;
const paragraph = (text) => `<p>${text}</p>`;
const detailedCard = ({ title, description, capabilities = [], href = "", cta = "" }) => `
  <article class="site-card" data-slot="card">
    <h3 data-slot="card-title">${title}</h3>
    <p>${description}</p>
    ${capabilities.length ? bulletList(capabilities) : ""}
    ${href ? `<a class="site-card-link" href="${href}">${cta || "Explore solution"} <span aria-hidden="true">→</span></a>` : ""}
  </article>`;

const services = [
  {
    anchorId: "custom-software-development",
    title: "Custom Software Development",
    description: "We design and develop software tailored to your business processes, operational requirements, and growth objectives. Whether you need a new business application or a comprehensive digital platform, we build solutions around the way your organization works.",
    capabilities: ["Business management systems.", "ERP and CRM applications.", "Workflow automation.", "Custom enterprise platforms.", "Legacy system modernization.", "Ongoing software maintenance and enhancement."],
    uses: ["Internal business applications", "Operational management systems", "Customer-facing platforms", "Workflow digitization"],
    kind: "code",
  },
  {
    anchorId: "web-mobile-application-development",
    title: "Web & Mobile Application Development",
    description: "We build modern web and mobile applications that connect businesses with customers, employees, partners, and digital services. Our development approach focuses on usability, reliability, and the flexibility to evolve as business needs change.",
    capabilities: ["Responsive web applications.", "iOS and Android applications.", "Customer and employee portals.", "Booking and reservation systems.", "E-commerce applications.", "Progressive web applications where suitable."],
    uses: ["Customer portals", "Employee applications", "Booking platforms", "Service applications", "Digital marketplaces"],
    kind: "app",
  },
  {
    anchorId: "systems-integration-api-engineering",
    title: "Systems Integration & API Engineering",
    description: "We connect applications, platforms, and third-party services through reliable integrations and API-driven architectures. Our integration work helps businesses streamline data exchange, reduce disconnected processes, and build connected digital ecosystems.",
    capabilities: ["API design and development.", "Banking and financial integrations.", "Payment gateway integrations.", "Third-party system integrations.", "Data synchronization.", "Identity and verification integrations.", "Integration architecture and documentation."],
    uses: ["Connecting financial services", "Integrating business applications", "Automating data exchange", "Connecting customer-facing platforms to operational systems"],
    kind: "link",
  },
  {
    anchorId: "digital-transformation",
    title: "Digital Transformation",
    description: "We help organizations modernize their operations through technology adoption, process automation, and digital workflow implementation. We focus on practical improvements that make business processes more connected, efficient, and measurable.",
    capabilities: ["Digital transformation planning.", "Business process automation.", "Digital workflow management.", "Business intelligence and reporting.", "Operational modernization.", "Technology adoption support."],
    uses: ["Replacing manual processes", "Digitizing customer journeys", "Streamlining approvals", "Improving operational visibility"],
    kind: "chart",
  },
  {
    anchorId: "devops-cloud-engineering",
    title: "DevOps & Cloud Engineering",
    description: "We help businesses build, deploy, and maintain reliable software environments through modern DevOps practices and cloud engineering. Our focus is on improving deployment consistency, infrastructure reliability, and operational visibility.",
    capabilities: ["CI/CD implementation.", "Cloud infrastructure engineering.", "Infrastructure as Code.", "Containerization and orchestration.", "Monitoring and performance optimization.", "Deployment automation.", "Environment and release management."],
    uses: ["Automated software delivery", "Cloud environment setup", "Infrastructure modernization", "Deployment pipeline improvement"],
    kind: "cloud",
  },
  {
    anchorId: "ux-ui-design-product-experience",
    title: "UX/UI Design & Product Experience",
    description: "We create intuitive digital experiences that simplify complex processes, improve usability, and support customer engagement. We combine user-focused design with practical product thinking to create interfaces that work for both users and businesses.",
    capabilities: ["UX research and discovery.", "User journeys and information architecture.", "Wireframing and prototyping.", "Web and mobile interface design.", "Design systems.", "Usability evaluation and optimization."],
    uses: ["New digital product design", "Application redesign", "Customer journey improvement", "Dashboard/interface design"],
    kind: "design",
  },
];

const serviceFaqs = [
  ["What software development services does Integro Systems provide?", "We provide custom software development, web and mobile application development, systems integration and API engineering, digital transformation, DevOps and cloud engineering, and UX/UI design."],
  ["Can Integro customize an existing platform?", "Yes. Our platform foundations can be configured, extended, and customized to fit your business model, workflows, and operational requirements."],
  ["Does Integro work on FinTech and InsurTech projects?", "Yes. FinTech and InsurTech are key areas of specialization. We develop financial technology and insurance solutions with compatibility with applicable SAMA and Insurance Authority requirements, respectively."],
  ["Can you build a solution from scratch?", "Yes. We provide custom software and product development for businesses that need a solution designed around their specific requirements."],
  ["Do you provide API and third-party integrations?", "Yes. We design and implement API-based integrations and connect platforms with relevant third-party services and business systems."],
  ["Do you support projects from planning to deployment?", "Yes. Our services can cover discovery, solution design, development, integration, deployment, and ongoing improvement."],
  ["Do you provide ongoing maintenance and technical support?", "Yes. We provide ongoing technical support and assistance, with 24/7 support availability."],
];

function homePage() {
  const highlights = [
    ["9+", "Delivered Digital Projects", ""],
    ["24/7", "Technical Support", ""],
    ["3", "Countries", "Regional Operations"],
    ["3", "Specializations", "FinTech, InsurTech & Mobility"],
  ].map(([value, label, detail]) => `<article class="site-stat"><strong>${value}</strong><span>${label}</span>${detail ? `<small>${detail}</small>` : ""}</article>`);

  const serviceCards = [
    ["Custom Software Development", "Business applications and software platforms designed around your workflows, operational requirements, and business goals.", serviceUrl, "code"],
    ["Web & Mobile Applications", "Modern web and mobile applications that connect businesses with customers, employees, and digital services.", serviceUrl, "app"],
    ["Systems Integration & APIs", "Reliable integrations that connect platforms, automate data exchange, and bring your technology ecosystem together.", serviceUrl, "link"],
    ["Technology Consulting & Engineering", "Technical architecture, UX/UI, DevOps, cloud engineering, and ongoing technology support.", serviceUrl, "cloud"],
  ].map(([title, desc, href, kind]) => iconCard(title, desc, href, kind, "Explore service"));

  const audiences = [
    ["Enterprises", "Large-scale digital solutions for established organizations seeking innovation and efficiency.", "building"],
    ["SMEs", "Scalable technology systems that grow with your business and adapt to changing needs.", "briefcase"],
    ["Financial & Service Sectors", "Secure, compliant systems for financial institutions and service-oriented businesses.", "shield"],
    ["Car Rental & Mobility", "Empowering car rental, leasing, limousine, and vehicle auction businesses with smart digital solutions.", "car"],
  ].map(([title, desc, kind]) => iconCard(title, desc, "", kind));

  const industries = [
    ["FinTech & Financial Services", "Digital financial platforms, payment-related solutions, financial integrations, and technology applications designed to support financial operations and applicable regulatory requirements.", "/solutions/fintech", "chart"],
    ["Insurance & InsurTech", "Insurance aggregation platforms, digital insurance journeys, provider integrations, and automated insurance workflows compatible with Insurance Authority requirements.", "/solutions/insurance", "shield"],
    ["Mobility & Automotive", "Digital solutions for car rental, long-term leasing, limousine operations, fleet activities, and vehicle auctions.", "/solutions/mobility-automotive", "car"],
    ["Startups & Growing Businesses", "Digital product development, business applications, MVP development, and scalable software solutions that support business growth.", serviceUrl, "spark"],
  ].map(([title, desc, href, kind]) => iconCard(title, desc, href, kind, "Explore solutions"));

  const solutions = [
    ["FinTech Platforms", "Digital financial technology platforms with configurable workflows, financial integrations, and capabilities designed to support applicable regulatory requirements, including SAMA requirements in Saudi Arabia.", "/solutions/fintech", "chart", "Explore FinTech"],
    ["Insurance Aggregation Platform", "Digital insurance aggregation capabilities that support insurance journeys, provider connectivity, and integrations required for the target market, with compatibility with Insurance Authority requirements.", "/solutions/insurance", "shield", "Explore Insurance Solutions"],
    ["Mobility & Automotive Management Platform", "A flexible platform for car rental, long-term vehicle leasing, limousine operations, and vehicle auctions, with configurable workflows for different mobility business models.", "/solutions/mobility-automotive", "car", "Explore Mobility Solutions"],
  ].map(([title, desc, href, kind, cta]) => iconCard(title, desc, href, kind, cta));

  const reasons = [
    ["Business-First Approach", "We begin with your business objectives and operational needs, then shape the technology around them.", "briefcase"],
    ["Flexible Platform Development", "Use configurable platform foundations or build deeply customized solutions to fit your business model.", "app"],
    ["Industry-Focused Expertise", "We understand the technology needs of financial services, insurance, and mobility businesses.", "chart"],
    ["End-to-End Product Delivery", "From discovery and design to development, integration, deployment, and ongoing improvement.", "link"],
    ["Long-Term Technology Partnership", "We support clients beyond launch with continuous technical assistance and 24/7 support availability.", "chat"],
  ].map(([title, desc, kind]) => iconCard(title, desc, "", kind));

  const projects = [
    ["EZinsure", "Insurance aggregation web and mobile application.", "InsurTech", "/projects/ezinsure", "ezinsure"],
    ["Faddil", "Insurance aggregation web and mobile application.", "InsurTech", "/projects/faddil", "faddil"],
    ["Aljazirah Rent a Car", "Vehicle booking and auction platform.", "Mobility & Automotive", "/projects/aljazirah-rent-a-car", "aljazirah"],
    ["Saham Car Rental", "Vehicle booking and business automation solution.", "Mobility & Automotive", "/projects/saham-car-rental", "saham"],
  ].map(([title, desc, category, href, imageKey]) => `
    <article class="site-card" data-slot="card">
      <div class="site-card-image"><img src="${projectImages[imageKey]}" alt="${title} logo" loading="lazy" decoding="async"></div>
      <p class="site-eyebrow">${category}</p><h3 data-slot="card-title">${title}</h3><p>${desc}</p>
      <a class="site-card-link" href="${href}">View Project <span aria-hidden="true">→</span></a>
    </article>`);

  return `
    ${hero({
      eyebrow: "DIGITAL PRODUCTS. CUSTOM SOFTWARE. INDUSTRY SOLUTIONS.",
      title: "Building Digital Solutions for the Businesses of Tomorrow.",
      description: "We design, develop, and customize digital platforms and software solutions that help FinTechs, startups, and growing businesses innovate, automate, and scale.",
      actions: [button("Discuss Your Project", "/contact"), button("Explore Our Solutions", "/solutions", true)],
    })}
    ${section("Company Highlights", "", `<div class="site-stat-grid">${highlights.join("")}</div>`, true)}
    ${section("Technology Services That Move Your Business Forward.", "From custom software development to platform engineering and system integration, we deliver the technology capabilities businesses need to solve challenges, improve operations, and grow.", `${cardGrid(serviceCards, "four")}<div class="site-cta-actions">${button("Explore All Services", serviceUrl, true)}</div>`, false, "what-we-do")}
    ${section("Who We Serve", "Trusted by businesses across the Middle East.", cardGrid(audiences, "four"), true)}
    ${section("Technology for Industries That Keep Business Moving.", "We combine software engineering and industry-focused expertise to build digital solutions for businesses operating in complex and evolving markets.", cardGrid(industries, "four"), true)}
    ${section("Digital Platforms Built Around Your Business.", "Explore our industry-focused platform foundations. Each solution can be configured, extended, and customized to fit your business model, operational requirements, and market needs.", cardGrid(solutions, "three"))}
    ${section("A Technology Partner Focused on Your Business.", "We combine practical engineering, adaptable platforms, and long-term partnership to help businesses turn technology plans into working solutions.", cardGrid(reasons, "three"), true)}
    ${section("Digital Solutions We've Helped Bring to Life.", "Explore selected platforms and digital products delivered for businesses across insurance and mobility.", `${cardGrid(projects, "four")}<div class="site-cta-actions">${button("Explore Our Work", "/projects", true)}</div>`)}
    ${ctaSection("Let's Build Your Next Digital Solution.", "Whether you're launching a new digital product, customizing an existing platform, or modernizing your business operations, Integro Systems is ready to help.", [button("Start Your Project", "/contact"), button("Explore Our Services", serviceUrl, true)])}`;
}

function servicesPage() {
  const serviceCards = services.map((item) => `
    <article class="site-card site-service-card" id="${item.anchorId}" data-slot="card">
      <div class="site-icon" data-slot="card-header">${icon(item.kind)}</div>
      <h3 data-slot="card-title">${item.title}</h3>
      <p>${item.description}</p>
      <div class="site-grid site-grid--two" style="margin-top:1.2rem">
        <div><h3>Capabilities</h3>${bulletList(item.capabilities)}</div>
        <div><h3>Example use cases</h3>${bulletList(item.uses)}</div>
      </div>
    </article>`).join("");
  const faqCards = faqSection(serviceFaqs);
  return `
    ${hero({
      title: "Technology Services Designed Around Your Business.",
      description: "From custom software development and application engineering to system integration, cloud infrastructure, and digital transformation, we deliver technology services that help businesses solve challenges and achieve their digital objectives.",
    })}
    ${section("Our Software & Technology Services", "", `<div class="site-grid site-grid--two">${serviceCards}</div>`)}
    ${section("Why Build Everything from Scratch?", "Integro provides adaptable digital platform foundations that can be configured and extended to meet your business requirements. Whether you need a modular solution with configurable functionality or a deeply customized platform, we help you accelerate product development while maintaining flexibility.", `<div class="site-cta-actions">${button("Explore Our Solutions", "/solutions")}</div>`, true)}
    ${section("Frequently Asked Questions", "", faqCards)}
    ${ctaSection("Ready to Move Your Project Forward?", "Tell us what you're building, improving, or integrating. Our team is ready to discuss the right technology approach for your business.", [button("Contact Integro Systems", "/contact")])}`;
}

const solutionCards = [
  {
    title: "FinTech Platforms",
    description: "Digital financial technology platforms designed to support financial workflows, integrations, and business operations, with compatibility with SAMA requirements in Saudi Arabia and other applicable regulatory requirements in the target market.",
    capabilities: ["Configurable financial workflows", "Payment-related integrations", "API connectivity", "Customer onboarding journeys", "Operational dashboards"],
    href: "/solutions/fintech",
    cta: "Explore FinTech Platforms",
  },
  {
    title: "Insurance Aggregation Platform",
    description: "A digital insurance aggregation platform designed to support insurance journeys, provider connectivity, and operational workflows, with compatibility with Insurance Authority requirements and relevant integrations for the target market.",
    capabilities: ["Insurance product presentation", "Quotation journeys", "Comparison experiences", "Policy-related workflows", "Payment connectivity and provider integrations"],
    href: "/solutions/insurance",
    cta: "Explore Insurance Platform",
  },
  {
    title: "Mobility & Automotive Management Platform",
    description: "A flexible platform for mobility and automotive businesses, bringing together car rental, long-term leasing, limousine operations, and vehicle auction workflows within one configurable product family.",
    capabilities: ["Vehicle and fleet management", "Availability and bookings", "Rental and leasing workflows", "Limousine operations", "Vehicle listings and auction processes"],
    href: "/solutions/mobility-automotive",
    cta: "Explore Mobility Platform",
  },
];

function solutionsPage() {
  const cards = solutionCards.map((item) => detailedCard(item));
  const steps = [
    ["Choose Your Platform:", "Select the solution family that aligns with your business and industry."],
    ["Configure & Customize:", "Adapt workflows, modules, interfaces, and integrations to your operational requirements."],
    ["Deploy & Evolve:", "Launch your solution and continue enhancing it as your business grows."],
  ].map(([title, text]) => `<li><strong>${title}</strong> ${text}</li>`);
  return `
    ${hero({
      title: "Digital Platforms Designed for Your Industry.",
      description: "Integro Systems develops and provides adaptable digital platforms for financial services, insurance, and mobility businesses. Start with a platform foundation and configure, extend, or customize it to fit your business model and operational requirements.",
    })}
    ${section("A Flexible Foundation. A Solution That Fits.", "Every business operates differently. Our platforms combine existing product foundations with flexible customization, allowing businesses to adopt relevant capabilities and tailor workflows, integrations, and user experiences to their needs.", `<ol class="site-ordered-list">${steps.join("")}</ol>`, true)}
    ${section("Explore Our Industry Platforms", "", cardGrid(cards, "three"))}
    ${section("Not a One-Size-Fits-All Platform.", "Our platforms provide a foundation that can be adapted to your business. We work with you to configure relevant capabilities, customize workflows, and connect the systems required for your operations.", `<div class="site-cta-actions">${button("Discuss Your Requirements", "/contact")}</div>`, true)}
    ${ctaSection("Looking for a Platform That Fits Your Business?", "Tell us about your industry, business model, and requirements. We'll discuss how an Integro platform can be configured and customized for your needs.", [button("Talk to Our Team", "/contact")])}`;
}

const fintechFaqs = [
  ["Can the FinTech platform be customized for our business model?", "Yes. The platform can be configured, extended, and customized to fit your financial product, operational workflows, and integration requirements."],
  ["Are your FinTech solutions compatible with SAMA requirements?", "Our FinTech solutions are designed to be compatible with SAMA requirements in Saudi Arabia. Specific implementation and regulatory obligations depend on the business activity, deployment, and applicable requirements."],
  ["Can the platform integrate with banks and third-party financial services?", "The platform can be extended with relevant API and third-party integrations based on the institutions, services, and technical requirements involved."],
  ["Can Integro develop a completely customized FinTech solution?", "Yes. We provide both configurable platform foundations and custom software development for financial technology products."],
  ["Do you provide ongoing support?", "Yes. Integro provides ongoing technical support, with 24/7 support availability."],
];

function fintechPage() {
  const capabilities = [
    ["Financial Workflow Management", "Support digital financial processes through configurable workflows designed around business operations and customer journeys."],
    ["Payment Integrations", "Connect relevant payment services and gateways to support payment-related processes within the platform."],
    ["API Connectivity", "Integrate with relevant financial institutions, service providers, and third-party systems through API-based connectivity."],
    ["Customer Onboarding", "Build digital onboarding journeys that support the information collection and operational steps required by the business."],
    ["Operational Dashboards", "Provide operational views and reporting interfaces to help teams monitor relevant platform activities and workflows."],
    ["Configurable Business Rules", "Adapt workflows and business rules to align with the client's operating model and applicable market requirements."],
  ].map(([title, desc]) => iconCard(title, desc, "", "chart"));
  const audience = ["FinTech companies.", "Financial service providers.", "Businesses building digital financial products.", "Startups developing financial technology services.", "Organizations modernizing financial workflows."];
  const steps = [
    ["Discover:", "Understand your financial product, operating model, target market, and requirements."],
    ["Design:", "Define the platform configuration, user journeys, architecture, and integration approach."],
    ["Customize & Integrate:", "Adapt platform capabilities and connect the relevant systems."],
    ["Deploy & Support:", "Prepare the solution for launch and provide ongoing technical support."],
  ].map(([title, text]) => `<li><strong>${title}</strong> ${text}</li>`);
  return `
    ${hero({
      eyebrow: "FINANCIAL TECHNOLOGY",
      title: "FinTech Platforms Built for Connected Financial Services.",
      description: "We design, develop, and customize financial technology platforms that help businesses digitize financial workflows, connect with financial services, and deliver efficient digital experiences. Our solutions are compatible with SAMA requirements in Saudi Arabia and can be configured to support applicable regulatory requirements in the target market.",
      actions: [button("Discuss a FinTech Project", "/contact"), button("Explore Our Services", serviceUrl, true)],
    })}
    ${section("Flexible Financial Technology for Evolving Business Needs.", "Financial businesses need technology that can connect services, simplify processes, and support changing operational and regulatory requirements. Integro provides configurable platform foundations and custom engineering to help businesses build and evolve their financial technology capabilities.", paragraph("Our approach combines platform configuration, tailored development, and integration engineering to fit the needs of each client."), true)}
    ${section("FinTech Platform Capabilities", "", cardGrid(capabilities, "three"))}
    ${section("Designed with Regulatory Requirements in Mind.", "Our FinTech solutions are compatible with SAMA requirements in Saudi Arabia and can be configured to support applicable regulatory requirements in the relevant market. We consider regulatory needs as part of solution design, platform configuration, integrations, and implementation planning.", `<p class="site-rich-section"><a class="site-inline-link" href="${serviceUrl}">Explore our software and technology services</a></p>`, true)}
    ${section("Configured for Your Financial Business.", "Every financial business has its own operating model, services, and integration requirements. We customize platform workflows, interfaces, business rules, and integrations to align with your requirements and the systems you use.", `<p class="site-rich-section"><a class="site-inline-link" href="/projects">Explore selected project work</a></p>`)}
    ${section("Who It's For", "", bulletList(audience), true)}
    ${section("Our Delivery Approach", "", `<ol class="site-ordered-list">${steps.join("")}</ol>`)}
    ${section("FinTech Frequently Asked Questions", "", faqSection(fintechFaqs), true)}
    ${ctaSection("Let's Build Your Next Financial Technology Solution.", "Talk to our team about your financial product, integration requirements, and platform objectives.", [button("Discuss Your FinTech Project", "/contact"), button("Explore Our Services", serviceUrl, true)])}`;
}

const insuranceFaqs = [
  ["Can the insurance aggregation platform support multiple insurance providers?", "The platform can be configured and extended to connect with relevant insurance providers based on the required integrations and provider capabilities."],
  ["Does the platform support insurance quotations and comparison?", "The platform supports digital quotation and comparison journeys, configured according to the insurance products, provider integrations, and business requirements."],
  ["Are your insurance solutions compatible with Insurance Authority requirements?", "Our insurance solutions are designed to be compatible with Insurance Authority requirements. Specific regulatory obligations and implementation requirements depend on the target market, business activity, and deployment."],
  ["Can the platform be customized for different insurance products?", "Yes. The platform can be configured and customized to support the relevant insurance products, workflows, integrations, and customer journeys required by the business."],
  ["Can the platform integrate with insurance providers and payment services?", "Yes. Relevant provider and payment integrations can be implemented based on the target market and technical requirements."],
  ["Do you provide ongoing support?", "Yes. Integro provides ongoing technical support, with 24/7 support availability."],
];

function insurancePage() {
  const capabilities = [
    ["Insurance Product Presentation", "Present available insurance products and relevant product information through a structured digital experience."],
    ["Quotation Journeys", "Support digital quotation workflows that collect the information required to request and present insurance quotations."],
    ["Product Comparison", "Enable customers to review and compare available insurance options based on the information and comparison criteria configured for the business."],
    ["Insurance Provider Integrations", "Connect with relevant insurance providers and authorized industry systems through the integrations required for the target market."],
    ["Policy-Related Workflows", "Support policy-related digital journeys, including the relevant steps for application, issuance, and customer access, according to the connected provider capabilities and business requirements."],
    ["Payment Integrations", "Connect relevant payment services to support payment steps within the configured insurance journey."],
    ["Operational Management", "Support operational teams with platform workflows and views for managing relevant insurance activities."],
  ].map(([title, desc]) => iconCard(title, desc, "", "shield"));
  const audience = ["Insurance aggregators.", "InsurTech startups.", "Insurance brokers and intermediaries.", "Businesses building digital insurance distribution channels.", "Organizations modernizing insurance customer journeys."];
  const steps = [
    ["Understand:", "Review the insurance business model, products, target market, and provider requirements."],
    ["Configure:", "Define the platform structure, customer journeys, and operational workflows."],
    ["Integrate:", "Connect relevant insurance providers, authorized systems, and payment services as required."],
    ["Customize & Launch:", "Tailor the solution and prepare it for deployment."],
    ["Support & Improve:", "Provide ongoing technical assistance and enhancements."],
  ].map(([title, text]) => `<li><strong>${title}</strong> ${text}</li>`);
  return `
    ${hero({
      eyebrow: "INSURANCE TECHNOLOGY",
      title: "Insurance Aggregation Solutions That Connect the Digital Insurance Journey.",
      description: "We develop and customize digital insurance aggregation platforms that help businesses connect insurance products, providers, and customer journeys. Our solutions are compatible with Insurance Authority requirements and support relevant integrations required for the target market.",
      actions: [button("Discuss an Insurance Project", "/contact"), button("Explore Our Work", "/projects", true)],
    })}
    ${section("A Connected Platform for Digital Insurance.", "Digital insurance businesses need connected journeys that make it easier to present insurance products, connect with providers, and manage policy-related processes. Integro provides an insurance aggregation platform foundation that can be configured and customized to fit the business model, insurance lines, provider relationships, and operational requirements.", "")}
    ${section("Insurance Platform Capabilities", "", cardGrid(capabilities, "three"), true)}
    ${section("Designed for Insurance Market Requirements.", "Our insurance aggregation solutions are compatible with Insurance Authority requirements and support the relevant integrations required for the target market. We consider applicable regulatory and integration requirements when configuring and customizing the platform for each business.", `<p class="site-rich-section"><a class="site-inline-link" href="/projects/ezinsure">Explore EZinsure</a> · <a class="site-inline-link" href="/projects/faddil">Explore Faddil</a> · <a class="site-inline-link" href="${serviceUrl}">Explore our services</a></p>`)}
    ${section("An Insurance Platform Adapted to Your Business.", "Insurance businesses differ in their products, provider relationships, customer journeys, and operating processes. We configure and customize the platform to reflect your business requirements, supported insurance lines, integrations, and user experience.", "", true)}
    ${section("Who It's For", "", bulletList(audience))}
    ${section("Our Delivery Approach", "", `<ol class="site-ordered-list">${steps.join("")}</ol>`, true)}
    ${section("Insurance Frequently Asked Questions", "", faqSection(insuranceFaqs))}
    ${ctaSection("Ready to Build or Modernize Your Digital Insurance Platform?", "Discuss your insurance business model, provider integrations, and platform requirements with Integro Systems.", [button("Discuss Your Insurance Project", "/contact"), button("Explore Our Work", "/projects", true)])}`;
}

const mobilityFaqs = [
  ["Does one platform support car rental and long-term leasing?", "Yes. The platform is designed as a flexible product family that can be configured for car rental and long-term leasing workflows."],
  ["Can the platform support limousine operations?", "Yes. Relevant reservation, vehicle allocation, and operational workflows can be configured for limousine businesses."],
  ["Does the platform include vehicle auction capabilities?", "The platform can be configured to support vehicle listings, auction workflows, bidding processes, and related buyer journeys."],
  ["Can we use only the modules relevant to our business?", "The platform can be configured around the modules and workflows relevant to your business model and operational requirements."],
  ["Can the platform be customized and integrated with our existing systems?", "Yes. Integro can customize platform workflows and implement relevant integrations based on your requirements."],
  ["Do you provide ongoing support?", "Yes. Integro provides ongoing technical support, with 24/7 support availability."],
];

function mobilityPage() {
  const modules = [
    ["Vehicle & Fleet Management", "Manage vehicle information and relevant fleet records through configurable operational workflows."],
    ["Car Rental Management", "Support rental operations, vehicle availability, booking journeys, reservations, and rental-related processes."],
    ["Long-Term Leasing Management", "Support long-term vehicle leasing workflows, customer and contract information, vehicle allocation, and related operational processes."],
    ["Limousine Operations", "Support limousine service operations, reservation workflows, vehicle allocation, and relevant service management activities."],
    ["Vehicle Auctions", "Support vehicle listings, auction-related workflows, bidding processes, and buyer-facing journeys according to the configured auction model."],
    ["Booking & Reservation Management", "Manage booking and reservation workflows across supported mobility services."],
    ["Customer & Business Operations", "Support customer information, operational activities, and relevant business workflows within the platform."],
    ["Integrations & Payments", "Connect relevant third-party systems and payment services based on the business model and implementation requirements."],
  ].map(([title, desc]) => iconCard(title, desc, "", "car"));
  const useCases = [
    ["Car Rental", "Manage vehicle availability, bookings, reservations, and rental operations."],
    ["Long-Term Leasing", "Support leasing workflows, vehicle allocation, contracts, and customer operations."],
    ["Limousine Services", "Organize reservations, vehicle allocation, and limousine service workflows."],
    ["Vehicle Auctions", "Manage vehicle listings, auction activities, bidding workflows, and buyer journeys."],
  ].map(([title, desc]) => iconCard(title, desc, "", "car"));
  const audience = ["Car rental companies.", "Vehicle leasing businesses.", "Limousine and chauffeur service operators.", "Vehicle auction businesses.", "Automotive and mobility companies.", "Businesses operating multiple mobility services."];
  const steps = [
    ["Discover:", "Understand your mobility business model, services, fleet operations, and customer journeys."],
    ["Configure:", "Select and configure the platform modules relevant to your operations."],
    ["Customize & Integrate:", "Adapt workflows and connect relevant third-party systems."],
    ["Deploy:", "Prepare the platform for your operational environment."],
    ["Support & Evolve:", "Provide ongoing technical support and platform enhancements."],
  ].map(([title, text]) => `<li><strong>${title}</strong> ${text}</li>`);
  return `
    ${hero({
      eyebrow: "MOBILITY & AUTOMOTIVE TECHNOLOGY",
      title: "One Flexible Platform for Rental, Leasing, Limousine, and Vehicle Auctions.",
      description: "We develop and customize digital platforms for mobility and automotive businesses. Bring together car rental, long-term leasing, limousine operations, and vehicle auction workflows through a configurable solution tailored to your business model.",
      actions: [button("Discuss a Mobility Project", "/contact"), button("View Mobility Projects", "/projects", true)],
    })}
    ${section("Digital Operations for the Entire Vehicle Lifecycle.", "Mobility and automotive businesses manage vehicles, customers, reservations, contracts, fleet activities, and transactions across different operational models. Integro provides a flexible platform foundation that can be configured and customized for car rental, long-term leasing, limousine services, and vehicle auction businesses.", paragraph("The platform can be adapted to support the workflows and operational requirements relevant to each business."), true)}
    ${section("Mobility Platform Modules", "", cardGrid(modules, "four"))}
    ${section("Adapt the Platform to the Way You Operate.", "Whether your business focuses on daily rentals, long-term leasing, limousine services, vehicle auctions, or a combination of these activities, the platform can be configured and customized around your operations.", cardGrid(useCases, "four"), true)}
    ${section("Who It's For", "", bulletList(audience))}
    ${section("Built Around Your Fleet and Operating Model.", "Every mobility business has its own fleet structure, booking rules, contract processes, and operational requirements. Integro configures and customizes the platform to support the relevant workflows, user roles, interfaces, and integrations required by your business.", `<p class="site-rich-section"><a class="site-inline-link" href="/projects/aljazirah-rent-a-car">Aljazirah Rent a Car</a> · <a class="site-inline-link" href="/projects/saham-car-rental">Saham Car Rental</a> · <a class="site-inline-link" href="${serviceUrl}">Explore our services</a></p>`, true)}
    ${section("Our Delivery Approach", "", `<ol class="site-ordered-list">${steps.join("")}</ol>`)}
    ${section("Mobility Frequently Asked Questions", "", faqSection(mobilityFaqs), true)}
    ${ctaSection("Let's Build a Smarter Mobility Business.", "Tell us about your rental, leasing, limousine, or auction operations and explore how the Integro platform can be adapted to your business.", [button("Discuss Your Mobility Project", "/contact"), button("View Mobility Projects", "/projects", true)])}`;
}

const projectItems = [
  ["EZinsure", "InsurTech", "Insurance aggregation web and mobile application.", "/projects/ezinsure", "ezinsure"],
  ["Faddil", "InsurTech", "Insurance aggregation web and mobile application.", "/projects/faddil", "faddil"],
  ["Aljazirah Rent a Car", "Mobility & Automotive", "Vehicle booking and auction platform.", "/projects/aljazirah-rent-a-car", "aljazirah"],
  ["Saham Car Rental", "Mobility & Automotive", "Vehicle booking and business automation solution.", "/projects/saham-car-rental", "saham"],
];

function projectsPage() {
  const cards = projectItems.map(([title, category, desc, href, imageKey]) => `
    <article class="site-card" data-slot="card">
      <div class="site-card-image"><img src="${projectImages[imageKey]}" alt="${title} logo" loading="lazy" decoding="async"></div>
      <p class="site-eyebrow">${category}</p>
      <h2 data-slot="card-title">${title}</h2><p>${desc}</p>
      <a class="site-card-link" href="${href}">View Project <span aria-hidden="true">→</span></a>
    </article>`);
  return `
    ${hero({
      title: "Our Work. Real Digital Solutions.",
      description: "Explore selected digital products and technology platforms delivered by Integro Systems across insurance and mobility. Our work reflects our capabilities in software development, platform customization, and business-focused digital solutions.",
    })}
    ${section("Selected Projects", "", cardGrid(cards, "four"), true)}
    ${ctaSection("Have a Project in Mind?", "Let's discuss how Integro can help you build, customize, or enhance your next digital solution.", [button("Start a Conversation", "/contact")])}`;
}

const caseStudies = {
  "/projects/ezinsure": {
    name: "EZinsure",
    category: "InsurTech",
    title: "EZinsure — Digital Insurance Aggregation.",
    summary: "An insurance aggregation web and mobile application designed to bring digital insurance services into a connected customer experience.",
    overview: "EZinsure is an insurance aggregation solution delivered by Integro Systems. The project demonstrates Integro's experience in building digital insurance products across web and mobile channels.",
    solution: "Integro delivered an insurance aggregation web and mobile application, providing a digital platform foundation for presenting insurance services through an online experience.",
    highlights: ["Web-based insurance aggregation experience.", "Mobile application experience.", "Digital presentation of insurance services.", "Insurance-focused customer journeys.", "Platform foundation that can evolve with business requirements."],
    capabilities: ["Digital insurance product development.", "Web and mobile application engineering.", "Insurance platform workflows.", "User-facing digital experiences.", "Industry-focused software development."],
    ctaTitle: "Planning an Insurance Aggregation Platform?",
    ctaDescription: "Talk to Integro about building or customizing an insurance platform for your business.",
    ctaLabel: "Discuss an Insurance Project",
    ctaHref: "/contact",
    solutionHref: "/solutions/insurance",
    solutionLabel: "Explore Insurance Solutions",
  },
  "/projects/faddil": {
    name: "Faddil",
    category: "InsurTech",
    title: "Faddil — Digital Insurance Aggregation Platform.",
    summary: "An insurance aggregation web and mobile application developed to support digital insurance services and customer journeys.",
    overview: "Faddil is an insurance aggregation platform delivered by Integro Systems. The project demonstrates Integro's ability to develop digital insurance experiences across web and mobile applications.",
    solution: "Integro delivered a web and mobile insurance aggregation application, providing a digital channel for insurance-related customer journeys.",
    highlights: ["Insurance aggregation web application.", "Mobile application.", "Digital insurance customer experience.", "Insurance-focused application workflows.", "Adaptable digital platform foundation."],
    capabilities: ["InsurTech product development.", "Web and mobile engineering.", "Insurance aggregation workflows.", "Digital customer experience.", "Industry-focused platform development."],
    ctaTitle: "Build Your Next Digital Insurance Product.",
    ctaDescription: "Explore how Integro can help develop and customize an insurance platform around your business requirements.",
    ctaLabel: "Explore Insurance Solutions",
    ctaHref: "/solutions/insurance",
    solutionHref: "/solutions/insurance",
    solutionLabel: "Explore Insurance Solutions",
  },
  "/projects/aljazirah-rent-a-car": {
    name: "Aljazirah Rent a Car",
    category: "Mobility & Automotive",
    title: "Aljazirah Rent a Car — Vehicle Booking & Auction Platform.",
    summary: "A digital vehicle booking and auction platform demonstrating Integro's capabilities in mobility and automotive software solutions.",
    overview: "Aljazirah Rent a Car is a mobility and automotive project delivered by Integro Systems. The project demonstrates experience in developing digital capabilities for vehicle booking and auction-related business operations.",
    solution: "Integro delivered a vehicle booking and auction platform designed to support digital mobility and automotive workflows.",
    highlights: ["Vehicle booking platform.", "Auction-related platform capabilities.", "Digital automotive business workflows.", "Mobility-focused software solution."],
    capabilities: ["Mobility platform development.", "Vehicle booking workflows.", "Auction-related digital processes.", "Automotive business applications.", "Custom software engineering."],
    ctaTitle: "Modernize Your Mobility & Automotive Operations.",
    ctaDescription: "Discuss your vehicle rental, booking, leasing, or auction platform requirements with Integro Systems.",
    ctaLabel: "Explore Mobility Solutions",
    ctaHref: "/solutions/mobility-automotive",
    solutionHref: "/solutions/mobility-automotive",
    solutionLabel: "Explore Mobility Solutions",
  },
  "/projects/saham-car-rental": {
    name: "Saham Car Rental",
    category: "Mobility & Automotive",
    title: "Saham Car Rental — Digital Vehicle Booking & Automation.",
    summary: "A vehicle booking and business automation solution designed for car rental operations.",
    overview: "Saham Car Rental is a mobility project delivered by Integro Systems. The project demonstrates Integro's experience in developing digital solutions for vehicle rental businesses.",
    solution: "Integro delivered a vehicle booking and business automation solution to support digital car rental operations.",
    highlights: ["Vehicle booking capabilities.", "Digital rental business workflows.", "Business process automation.", "Mobility-focused software solution."],
    capabilities: ["Car rental software development.", "Vehicle booking workflows.", "Business process digitization.", "Operational application development.", "Custom software engineering."],
    ctaTitle: "Looking for a Digital Solution for Your Rental Business?",
    ctaDescription: "Explore how Integro can help customize a platform for your vehicle rental and mobility operations.",
    ctaLabel: "Discuss a Car Rental Project",
    ctaHref: "/contact",
    solutionHref: "/solutions/mobility-automotive",
    solutionLabel: "Explore Mobility Solutions",
  },
};

function caseStudyPage(path) {
  const item = caseStudies[path];
  const heading = (title, items) => `
    <section class="site-section"><div class="site-container site-rich-section">
      <h2>${title}</h2>${bulletList(items)}
    </div></section>`;
  return `
    ${hero({
      eyebrow: item.category,
      title: item.title,
      description: item.summary,
      actions: [button(item.ctaLabel, item.ctaHref), button(item.solutionLabel, item.solutionHref, true)],
    })}
    <section class="site-section"><div class="site-container site-rich-section">
      ${`<p class="site-eyebrow">${item.category}</p>`}
      <h2>Project Overview</h2><p>${item.overview}</p>
      <h2 style="margin-top:2rem">The Solution</h2><p>${item.solution}</p>
    </div></section>
    ${heading("Solution Highlights", item.highlights)}
    ${heading("Project Capabilities", item.capabilities)}
    ${ctaSection(item.ctaTitle, item.ctaDescription, [button(item.ctaLabel, item.ctaHref), button(item.solutionLabel, item.solutionHref, true), button("Contact Integro Systems", "/contact", true)])}`;
}

function aboutPage() {
  const values = [
    ["Innovation", "We apply practical innovation and modern engineering to solve real business challenges."],
    ["Reliability", "We build dependable solutions with a focus on quality, stability, and scalability."],
    ["Partnership", "We work closely with clients through open communication, collaboration, and shared objectives."],
    ["Quality", "We maintain high standards throughout discovery, design, development, delivery, and support."],
  ].map(([title, desc]) => iconCard(title, desc, "", "spark"));
  const reasons = [
    ["Business-Driven Solutions", "We start with business objectives and operational needs, ensuring technology serves a clear purpose."],
    ["Flexible Product Engineering", "We combine configurable platform foundations with custom development to fit different business models."],
    ["Industry-Focused Expertise", "We develop technology solutions for financial services, insurance, and mobility businesses."],
    ["Regional Understanding", "Our regional operating presence helps us work with businesses across Saudi Arabia, Jordan, Egypt, and the wider Middle East."],
    ["End-to-End Delivery", "We support the journey from initial discovery and design through development, integration, deployment, and ongoing improvement."],
    ["Ongoing Technical Support", "We provide ongoing technical assistance, with 24/7 support availability."],
  ].map(([title, desc]) => iconCard(title, desc, "", "briefcase"));
  const steps = [
    ["Discover:", "Understand the business, users, objectives, and requirements."],
    ["Design:", "Define the product experience, solution architecture, and delivery approach."],
    ["Develop:", "Build, configure, customize, and integrate the solution."],
    ["Deliver:", "Prepare and deploy the solution for use."],
    ["Evolve:", "Support, maintain, and improve the product as requirements change."],
  ].map(([title, text]) => `<li><strong>${title}</strong> ${text}</li>`);
  return `
    ${hero({
      title: "About Integro Systems.",
      description: "Your technology partner for custom software development, digital platforms, and industry-focused solutions across Saudi Arabia and the Middle East.",
    })}
    ${section("Building Technology Around Real Business Needs.", "", `
      <div class="site-rich-section">
        <p>Integro Systems is a software development and technology services company helping businesses turn ideas and operational challenges into practical digital solutions.</p>
        <p>Our work combines custom software engineering, digital product development, system integration, and adaptable industry-focused platforms. We help FinTechs, insurance businesses, startups, and growing organizations build and evolve the technology they need.</p>
        <p>Our platform approach combines configurable product foundations with flexible customization, allowing each solution to reflect the client's business model, workflows, and integration requirements.</p>
        <p>With regional operations across Saudi Arabia, Jordan, and Egypt, we support businesses with technology capabilities designed for regional markets.</p>
      </div>`, true)}
    ${section("Our Mission & Vision", "", cardGrid([
      iconCard("Our Mission", "To empower businesses through practical, scalable technology solutions that simplify operations, accelerate innovation, and create lasting business value.", "", "spark"),
      iconCard("Our Vision", "To become a trusted regional technology partner, recognized for building impactful digital products and helping businesses succeed through technology.", "", "chart"),
    ], "two"))}
    ${section("Our Core Values", "", cardGrid(values, "four"), true)}
    ${section("Why Work With Us", "", cardGrid(reasons, "three"))}
    ${section("How We Work", "", `<ol class="site-ordered-list">${steps.join("")}</ol>`, true)}
    ${ctaSection("Let's Build Something Meaningful.", "Whether you need a technology partner, a custom software solution, or an adaptable digital platform, Integro Systems is ready to discuss your goals.", [button("Get in Touch", "/contact"), button("Explore Our Services", serviceUrl, true), button("Explore Our Solutions", "/solutions", true)])}`;
}

function contactPage() {
  const contactCards = [
    iconCard("Email Us", "Send us an email to discuss your project or business requirements.", `mailto:${email}`, "mail", email),
    iconCard("Call Us", "Call our team.", `tel:${saudiPhone}`, "phone", "+966 580 494 810"),
    `<article class="site-card" data-slot="card"><div data-slot="card-header"><div class="site-icon">${icon("link")}</div></div><h3 data-slot="card-title">Connect on LinkedIn</h3><p>Follow Integro Systems and connect with our team.</p><a class="site-card-link" href="${linkedIn}" target="_blank" rel="noopener noreferrer">Connect on LinkedIn <span aria-hidden="true">↗</span></a></article>`,
    `<article class="site-card" data-slot="card"><div data-slot="card-header"><div class="site-icon">${icon("chat")}</div></div><h3 data-slot="card-title">Chat With Us</h3><p>Have a question? Start a conversation with our team through live chat.</p><button class="site-card-link" type="button" data-open-live-chat>Start Live Chat <span aria-hidden="true">→</span></button></article>`,
  ];
  const locations = ["Amman, Jordan", "Riyadh, Saudi Arabia", "Cairo, Egypt"];
  return `
    ${hero({
      title: "Let's Connect.",
      description: "Ready to transform your business with technology? Whether you have a new project, need a customized platform, or want to explore our services, reach out through any of our contact channels.",
    })}
    ${section("Have a Project in Mind?", "", cardGrid(contactCards, "three"), true)}
    ${section("Regional Presence", "Integro Systems has regional operations in:", cardGrid(locations.map((location) => iconCard(location, "", "", "location")), "three"))}
    ${section("Business Hours & Technical Support", "", cardGrid([
      iconCard("Business Hours", "Sunday–Thursday, 9:00 AM–6:00 PM KSA time.", "", "chart"),
      iconCard("Technical Support", "We provide ongoing technical support, with 24/7 support availability.", "", "chat"),
    ], "two"), true)}
    `;
}

const pageRenderers = {
  "/": homePage,
  "/services": servicesPage,
  "/solutions": solutionsPage,
  "/solutions/fintech": fintechPage,
  "/solutions/insurance": insurancePage,
  "/solutions/mobility-automotive": mobilityPage,
  "/projects": projectsPage,
  "/projects/ezinsure": () => caseStudyPage("/projects/ezinsure"),
  "/projects/faddil": () => caseStudyPage("/projects/faddil"),
  "/projects/aljazirah-rent-a-car": () => caseStudyPage("/projects/aljazirah-rent-a-car"),
  "/projects/saham-car-rental": () => caseStudyPage("/projects/saham-car-rental"),
  "/about": aboutPage,
  "/contact": contactPage,
};

function setMeta(attribute, key, content) {
  let node = document.head.querySelector(`meta[${attribute}="${key}"]`);
  if (!node) {
    node = document.createElement("meta");
    node.setAttribute(attribute, key);
    document.head.append(node);
  }
  node.content = content;
}

function structuredData(path, page) {
  const organizationId = `${site}/#organization`;
  const graph = [
    {
      "@type": "Organization",
      "@id": organizationId,
      name: "Integro Systems",
      url: `${site}/`,
      logo: `${site}/favicon.png`,
      email,
      contactPoint: [
        { "@type": "ContactPoint", telephone: "+966 580 494 810" },
        { "@type": "ContactPoint", telephone: "+20 10 03177960" },
      ],
      areaServed: [
        { "@type": "Country", name: "Saudi Arabia" },
        { "@type": "Country", name: "Jordan" },
        { "@type": "Country", name: "Egypt" },
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${site}/#website`,
      url: `${site}/`,
      name: "Integro Systems",
      inLanguage: "en",
      publisher: { "@id": organizationId },
    },
    {
      "@type": "WebPage",
      "@id": page.canonical,
      url: page.canonical,
      name: page.title,
      description: page.description,
      inLanguage: "en",
      isPartOf: { "@id": `${site}/#website` },
      about: { "@id": organizationId },
    },
  ];
  if (path !== "/") {
    const segments = path.split("/").filter(Boolean);
    const labels = {
      services: "Services",
      solutions: "Solutions",
      fintech: "FinTech Platforms",
      insurance: "Insurance Solutions",
      "mobility-automotive": "Mobility & Automotive",
      projects: "Our Work",
      ezinsure: "EZinsure",
      faddil: "Faddil",
      "aljazirah-rent-a-car": "Aljazirah Rent a Car",
      "saham-car-rental": "Saham Car Rental",
      about: "About",
      contact: "Contact",
    };
    const items = [{ "@type": "ListItem", position: 1, name: "Home", item: `${site}/` }];
    let current = "";
    segments.forEach((segment, index) => {
      current += `/${segment}`;
      items.push({
        "@type": "ListItem",
        position: index + 2,
        name: labels[segment] || segment,
        item: `${site}${pathFor(current)}`,
      });
    });
    graph.push({ "@type": "BreadcrumbList", itemListElement: items });
  }
  if (path === "/services") {
    graph.push(...services.map((item) => ({
      "@type": "Service",
      name: item.title,
      description: item.description,
      provider: { "@id": organizationId },
    })));
  }
  const faqsByPath = {
    "/services": serviceFaqs,
    "/solutions/fintech": fintechFaqs,
    "/solutions/insurance": insuranceFaqs,
    "/solutions/mobility-automotive": mobilityFaqs,
  };
  if (faqsByPath[path]) {
    graph.push({
      "@type": "FAQPage",
      mainEntity: faqsByPath[path].map(([question, answer]) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    });
  }
  return { "@context": "https://schema.org", "@graph": graph };
}

function navigationMarkup(activePath, mobile = false) {
  const cls = mobile ? "site-mobile-nav" : "site-nav";
  const links = routes.map(([href, label]) => {
    const routePath = href.split(/[?#]/)[0].replace(/\/+$/, "") || "/";
    const active = activePath === routePath || (routePath !== "/" && activePath.startsWith(`${routePath}/`));
    return `<a href="${href}"${active ? ' aria-current="page"' : ""}>${label}</a>`;
  }).join("");
  return `<nav class="${cls}" aria-label="${mobile ? "Mobile " : ""}Main navigation">${links}</nav>`;
}

function footerMarkup() {
  const serviceLinks = services.map(({ anchorId, title }) => [title, `${serviceUrl}#${anchorId}`]);
  return `
    <footer class="site-footer">
      <div class="site-footer-inner">
        <div class="site-footer-grid">
          <div>
            <a class="site-brand" href="/"><img src="${logo}" alt="Integro Systems Logo"><span>Integro Systems</span></a>
            <p class="site-footer-description">Building digital solutions for modern businesses across the Middle East.</p>
          </div>
          <div><h2>Quick Links</h2><ul class="site-footer-list">${routes.map(([href, label]) => `<li><a href="${href}">${label}</a></li>`).join("")}</ul></div>
          <div><h2>Services</h2><ul class="site-footer-list">${serviceLinks.map(([label, href]) => `<li><a href="${href}">${label}</a></li>`).join("")}</ul></div>
          <div><h2>Contact</h2><ul class="site-footer-list site-contact-links">
            <li><a href="mailto:${email}">${email}</a></li>
            <li><a href="tel:${saudiPhone}">+966 580 494 810</a></li>
            <li>Amman, Jordan</li><li>Riyadh, Saudi Arabia</li><li>Cairo, Egypt</li>
          </ul><p style="margin-top:.7rem">Regional Presence</p></div>
        </div>
        <div class="site-footer-bottom">
          <p>© 2026 Integro Systems. All rights reserved.</p>
          <nav class="site-footer-legal" aria-label="Legal">
            <a href="/privacy-policy/">Privacy Policy</a>
            <a href="/terms-of-service/">Terms of Service</a>
          </nav>
        </div>
      </div>
    </footer>`;
}

function updateMetadata(path) {
  const page = metadata[path];
  if (!page) return;
  const canonical = `${site}${pathFor(path)}`;
  document.title = page.title;
  setMeta("name", "description", page.description);
  setMeta("name", "robots", "index, follow, max-image-preview:large");
  setMeta("property", "og:type", "website");
  setMeta("property", "og:locale", "en_US");
  setMeta("property", "og:site_name", "Integro Systems");
  setMeta("property", "og:title", page.title);
  setMeta("property", "og:description", page.description);
  setMeta("property", "og:url", canonical);
  setMeta("property", "og:image", `${site}/favicon.png`);
  setMeta("property", "og:image:alt", "Integro Systems logo");
  setMeta("name", "twitter:card", "summary");
  setMeta("name", "twitter:title", page.title);
  setMeta("name", "twitter:description", page.description);
  setMeta("name", "twitter:image", `${site}/favicon.png`);
  let canonicalNode = document.head.querySelector('link[rel="canonical"]');
  if (!canonicalNode) {
    canonicalNode = document.createElement("link");
    canonicalNode.rel = "canonical";
    document.head.append(canonicalNode);
  }
  canonicalNode.href = canonical;
  let schema = document.head.querySelector("script[data-site-seo]");
  if (!schema) {
    schema = document.createElement("script");
    schema.type = "application/ld+json";
    schema.dataset.siteSeo = "";
    document.head.append(schema);
  }
  schema.textContent = JSON.stringify(structuredData(path, { ...page, canonical }));
}

function breadcrumbMarkup(path) {
  if (!path.includes("/")) return "";
  const labels = {
    solutions: ["Solutions", "/solutions"],
    projects: ["Our Work", "/projects"],
    fintech: ["FinTech", "/solutions/fintech"],
    insurance: ["Insurance", "/solutions/insurance"],
    "mobility-automotive": ["Mobility & Automotive", "/solutions/mobility-automotive"],
    ezinsure: ["EZinsure", "/projects/ezinsure"],
    faddil: ["Faddil", "/projects/faddil"],
    "aljazirah-rent-a-car": ["Aljazirah Rent a Car", "/projects/aljazirah-rent-a-car"],
    "saham-car-rental": ["Saham Car Rental", "/projects/saham-car-rental"],
  };
  const segments = path.split("/").filter(Boolean);
  const crumbs = [`<a href="/">Home</a>`];
  let current = "";
  segments.forEach((segment) => {
    current += `/${segment}`;
    const label = labels[segment] || [segment, current];
    crumbs.push(`<a href="${label[1]}">${label[0]}</a>`);
  });
  return `<nav class="site-breadcrumbs" aria-label="Breadcrumb">${crumbs.join(" <span aria-hidden=\"true\">/</span> ")}</nav>`;
}

function applyTheme() {
  let savedTheme = "light";
  try {
    savedTheme = localStorage.getItem("theme") || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  } catch {
    savedTheme = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  const apply = (theme) => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.classList.toggle("dark", theme === "dark");
    document.documentElement.style.colorScheme = theme;
    document.querySelectorAll(".site-theme-toggle").forEach((toggle) => {
      toggle.setAttribute("aria-label", `Switch to ${theme === "dark" ? "light" : "dark"} mode`);
      toggle.innerHTML = theme === "dark"
        ? '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></svg>'
        : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z"/></svg>';
    });
  };
  apply(savedTheme === "dark" ? "dark" : "light");
  document.addEventListener("click", (event) => {
    const toggle = event.target.closest(".site-theme-toggle");
    if (toggle) {
      const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      apply(next);
      try {
        localStorage.setItem("theme", next);
      } catch {
        // Theme changes still apply when storage is unavailable.
      }
    }
    const menuToggle = event.target.closest(".site-menu-toggle");
    if (menuToggle) {
      const navigation = document.querySelector("#site-mobile-navigation");
      const open = menuToggle.getAttribute("aria-expanded") !== "true";
      menuToggle.setAttribute("aria-expanded", String(open));
      navigation.hidden = !open;
    }
    if (event.target.closest("[data-open-live-chat]")) {
      if (typeof window.Tawk_API?.maximize === "function") window.Tawk_API.maximize();
      else if (typeof window.Tawk_API?.toggle === "function") window.Tawk_API.toggle();
      else if (window.Tawk_API) {
        window.Tawk_API.onLoad = () => window.Tawk_API.maximize?.();
      }
    }
  });
}

function renderSitePage() {
  const path = normalizedPath();
  const renderer = pageRenderers[path];
  const root = document.querySelector("#root");
  if (!renderer || !root) return;

  root.dataset.specSitePage = "true";
  updateMetadata(path);
  const mainContent = renderer().replace(
    '<div class="site-container site-hero-content">',
    `<div class="site-container site-hero-content">${breadcrumbMarkup(path)}`,
  );
  const isDark = document.documentElement.classList.contains("dark");
  root.innerHTML = `
    <div class="site-frame">
      <header class="site-header">
        <div class="site-header-inner">
          <a class="site-brand" href="/"><img src="${logo}" alt="Integro Systems Logo"><span>Integro Systems</span></a>
          ${navigationMarkup(path)}
          <div class="site-header-actions">
            <button class="site-theme-toggle" type="button" aria-label="Switch to ${isDark ? "light" : "dark"} mode"></button>
            ${button("Get Started", "/contact")}
          </div>
          <div class="site-mobile-controls">
            <button class="site-theme-toggle" type="button" aria-label="Switch to ${isDark ? "light" : "dark"} mode"></button>
            <button class="site-menu-toggle" type="button" aria-label="Toggle menu" aria-controls="site-mobile-navigation" aria-expanded="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg></button>
          </div>
        </div>
        <div class="site-mobile-nav" id="site-mobile-navigation" hidden>${navigationMarkup(path, true)}${button("Get Started", "/contact")}</div>
      </header>
      <main class="site-main"><div><article class="site-page">${mainContent}</article></div></main>
      ${footerMarkup()}
    </div>`;
  applyTheme();
  document.querySelectorAll("#root main img").forEach((image) => {
    image.loading = "lazy";
    image.decoding = "async";
  });
}

renderSitePage();
