const siteUrl = "https://integrosystems.com";
const organizationId = `${siteUrl}/#organization`;
const websiteId = `${siteUrl}/#website`;
const logoUrl = `${siteUrl}/favicon.png`;

const pages = {
  "/": {
    title: "Custom Software & IT Solutions in Saudi Arabia | Integro Systems",
    description:
      "Custom software, web/mobile apps, integration, and digital transformation for enterprises in Saudi Arabia, Jordan, and GCC markets.",
    canonical: `${siteUrl}/`,
  },
  "/services": {
    title: "Custom Software & Technology Services | Integro Systems",
    description:
      "Explore software, web/mobile apps, integration, digital transformation, DevOps, and UX/UI consulting for enterprises in Saudi Arabia, Jordan, and GCC markets.",
    canonical: `${siteUrl}/services/`,
  },
  "/about": {
    title: "About Integro Systems | Enterprise Technology Partner",
    description:
      "Learn about Integro Systems' technology services and its published office cities in Amman, Riyadh, and Cairo.",
    canonical: `${siteUrl}/about/`,
  },
  "/contact": {
    title: "Contact Integro Systems | Technology Consultation",
    description:
      "Contact Integro Systems about custom software, integrations, and digital transformation. Find published email, phone, and office-city details.",
    canonical: `${siteUrl}/contact/`,
  },
  "/privacy-policy": {
    title: "Privacy Policy | Integro Systems",
    description:
      "Read the Integro Systems Privacy Policy for details about information handling when using the website and its services.",
    canonical: `${siteUrl}/privacy-policy/`,
  },
  "/terms-of-service": {
    title: "Terms of Service | Integro Systems",
    description:
      "Review the Integro Systems Terms of Service, covering website use, intellectual property, enquiries, disclaimers, and governing-law terms.",
    canonical: `${siteUrl}/terms-of-service/`,
  },
};

const services = [
  {
    name: "Custom Software Development",
    description:
      "Business systems built around your operations and workflows, tailored to your unique requirements.",
  },
  {
    name: "Web & Mobile Application Development",
    description:
      "Customer portals, internal systems, and mobile apps that drive engagement and efficiency across all devices.",
  },
  {
    name: "Systems Integration & APIs",
    description:
      "Connecting platforms, automating data flow, and unifying your technology ecosystem for seamless operations.",
  },
  {
    name: "Digital Transformation",
    description:
      "Moving from manual processes to fully digital operations with strategic technology implementation and change management.",
  },
  {
    name: "DevOps Services",
    description:
      "Streamline your development pipeline with continuous integration, deployment automation, and robust infrastructure management.",
  },
  {
    name: "UX/UI Consultation",
    description:
      "Create intuitive, user-centered designs that enhance engagement, improve usability, and drive measurable business results.",
  },
];

const faqs = [
  {
    question: "What services does Integro Systems provide?",
    answer:
      "Integro Systems provides custom software development, web and mobile application development, systems integration and APIs, digital transformation, DevOps services, and UX/UI consultation.",
  },
  {
    question: "Does Integro Systems work on FinTech and InsurTech projects?",
    answer:
      "Fintech and Insurtech are listed as example use cases for the company's custom software development service. Contact the team to discuss specific project requirements.",
  },
  {
    question: "Which markets does Integro Systems serve?",
    answer:
      "Integro Systems describes its solutions as serving enterprises and SMEs across Saudi Arabia and the Middle East. Its published contact information lists Amman, Riyadh, and Cairo.",
  },
];

function normalizedPath(pathname) {
  return pathname.replace(/\/+$/, "") || "/";
}

function setMeta(attribute, key, content) {
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.append(element);
  }
  element.content = content;
}

function organizationSchema() {
  return {
    "@type": "Organization",
    "@id": organizationId,
    name: "Integro Systems",
    url: `${siteUrl}/`,
    logo: logoUrl,
    email: "solutions@integrosystems.com",
    contactPoint: [
      { "@type": "ContactPoint", telephone: "+966 580 494 810" },
      { "@type": "ContactPoint", telephone: "+20 10 03177960" },
    ],
    areaServed: [
      { "@type": "Country", name: "Saudi Arabia" },
      { "@type": "Country", name: "Jordan" },
      { "@type": "Place", name: "Middle East" },
    ],
  };
}

function pageSchemas(path, page) {
  const graph = [
    organizationSchema(),
    {
      "@type": "WebPage",
      "@id": page.canonical,
      url: page.canonical,
      name: page.title,
      description: page.description,
      inLanguage: "en",
      isPartOf: { "@id": websiteId },
      about: { "@id": organizationId },
    },
  ];

  if (path === "/") {
    graph.push({
      "@type": "WebSite",
      "@id": websiteId,
      url: `${siteUrl}/`,
      name: "Integro Systems",
      inLanguage: "en",
      publisher: { "@id": organizationId },
    });
  } else {
    const labels = {
      "/services": "Services",
      "/about": "About",
      "/contact": "Contact",
      "/privacy-policy": "Privacy Policy",
      "/terms-of-service": "Terms of Service",
    };
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: `${siteUrl}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: labels[path],
          item: page.canonical,
        },
      ],
    });
  }

  if (path === "/services") {
    graph.push(
      ...services.map((service) => ({
        "@type": "Service",
        name: service.name,
        description: service.description,
        provider: { "@id": organizationId },
        areaServed: [
          { "@type": "Country", name: "Saudi Arabia" },
          { "@type": "Place", name: "Middle East" },
        ],
      })),
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    );
  }

  return { "@context": "https://schema.org", "@graph": graph };
}

function addServicesFaq() {
  const main = document.querySelector("#root main");
  if (!main || main.querySelector("#services-faq")) return;

  const section = document.createElement("section");
  section.id = "services-faq";
  section.className = "py-16 bg-background";
  section.innerHTML = `
    <div class="container mx-auto px-4">
      <div class="mx-auto max-w-3xl">
        <h2 class="mb-8 text-3xl font-bold text-foreground md:text-4xl">Frequently Asked Questions</h2>
        <div class="grid gap-6">
          ${faqs
            .map(
              ({ question, answer }) => `
                <article class="rounded-xl border border-border bg-card p-6">
                  <h3 class="mb-2 text-lg font-semibold text-foreground">${question}</h3>
                  <p class="text-muted-foreground">${answer}</p>
                </article>
              `,
            )
            .join("")}
        </div>
      </div>
    </div>
  `;

  const callToAction = [...main.querySelectorAll("h2")].find((heading) =>
    heading.textContent.includes("Ready to Get Started?"),
  );
  const insertionPoint = callToAction?.closest("section") ?? null;
  if (insertionPoint && insertionPoint.parentElement === main) {
    main.insertBefore(section, insertionPoint);
  } else {
    main.append(section);
  }
}

function addServiceHeadingSemantics() {
  document
    .querySelectorAll("#root main [data-slot='card'] .font-semibold.text-2xl")
    .forEach((heading) => {
      if (heading.tagName === "H2") return;
      const semanticHeading = document.createElement("h2");
      semanticHeading.className = heading.className;
      while (heading.firstChild) {
        semanticHeading.append(heading.firstChild);
      }
      heading.replaceWith(semanticHeading);
    });
  document
    .querySelectorAll("#root main [data-slot='card'] h4")
    .forEach((heading) => {
      const semanticHeading = document.createElement("h3");
      semanticHeading.className = heading.className;
      while (heading.firstChild) {
        semanticHeading.append(heading.firstChild);
      }
      heading.replaceWith(semanticHeading);
    });
}

function addContactLinkedInLink() {
  const main = document.querySelector("#root main");
  const heading = [...(main?.querySelectorAll("h1") ?? [])].find(
    (element) => element.textContent.trim() === "Let's Connect",
  );
  const actionRow = heading?.parentElement?.querySelector('a[href^="tel:"]')?.parentElement;
  if (!actionRow || actionRow.querySelector('[data-contact-linkedin="true"]')) return;

  const link = document.createElement("a");
  link.href = "https://www.linkedin.com/company/integro-systems-jo/?viewAsMember=true";
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.className =
    "inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground h-10 rounded-md px-8 w-full sm:w-auto";
  link.setAttribute("aria-label", "View Integro Systems on LinkedIn");
  link.dataset.contactLinkedin = "true";
  link.innerHTML = `
    <svg aria-hidden="true" focusable="false" width="16" height="16" viewBox="0 0 24 24" fill="#0A66C2">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.35V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.602 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1-.001-4.125 2.062 2.062 0 0 1 .001 4.125zM3.55 9h3.556v11.452H3.55zM22.225 0H1.771C.792 0 0 .774 0 1.73v20.54C0 23.225.792 24 1.771 24h20.451C23.2 24 24 23.225 24 22.27V1.73C24 .774 23.2 0 22.225 0z"></path>
    </svg>
    <span>LinkedIn</span>
  `;
  actionRow.append(link);
}

function addWhoWeServeCard() {
  const heading = [...document.querySelectorAll("#root main h2")].find(
    (element) => element.textContent.trim() === "Who We Serve",
  );
  const section = heading?.closest("section");
  const grid = section?.querySelector(".grid");
  if (!section || !grid) return;

  section.dataset.audienceSection = "true";
  grid.dataset.audienceGrid = "true";
  grid.classList.add("lg:grid-cols-4");
  if (grid.querySelector('[data-audience-card="car-rental"]')) return;

  const card = grid.querySelector('[data-slot="card"]')?.cloneNode(true);
  const title = card?.querySelector('[data-slot="card-title"]');
  const description = card?.querySelector('[data-slot="card-content"] p');
  const icon = card?.querySelector("svg");
  if (!card || !title || !description || !icon) return;

  card.dataset.audienceCard = "car-rental";
  title.textContent = "Car Rental & Mobility";
  description.textContent =
    "Empowering car rental, leasing, limousine, and vehicle auction businesses with smart digital solutions.";
  icon.classList.remove("lucide-building2", "lucide-building-2");
  icon.classList.add("lucide-car-front");
  icon.innerHTML = `
    <path d="M19 17h2l.64-2.54a6 6 0 0 0-4.65-7.3 6 6 0 0 0-1.23-.13H8.24a6 6 0 0 0-5.88 4.81L2 14l2 3h2"></path>
    <path d="M14 17H9"></path>
    <circle cx="6.5" cy="17.5" r="2.5"></circle>
    <circle cx="16.5" cy="17.5" r="2.5"></circle>
  `;
  grid.append(card);
}

function removeWhoWeServeCard() {
  document.querySelectorAll('[data-audience-card="car-rental"]').forEach((card) => card.remove());
  document.querySelectorAll('[data-audience-grid="true"]').forEach((grid) => {
    grid.classList.remove("lg:grid-cols-4");
    delete grid.dataset.audienceGrid;
  });
  document.querySelectorAll('[data-audience-section="true"]').forEach((section) => {
    delete section.dataset.audienceSection;
  });
}

function updatePage() {
  if (document.querySelector("#root")?.dataset.specSitePage === "true") return;

  const path = normalizedPath(location.pathname);
  const page = pages[path];
  if (!page) {
    document.querySelector("#services-faq")?.remove();
    document.querySelector('[data-contact-linkedin="true"]')?.remove();
    removeWhoWeServeCard();
    return;
  }

  document.title = page.title;
  setMeta("name", "description", page.description);
  setMeta("name", "robots", "index, follow, max-image-preview:large");
  setMeta("property", "og:type", "website");
  setMeta("property", "og:site_name", "Integro Systems");
  setMeta("property", "og:title", page.title);
  setMeta("property", "og:description", page.description);
  setMeta("property", "og:url", page.canonical);
  setMeta("property", "og:image", logoUrl);
  setMeta("property", "og:image:alt", "Integro Systems logo");
  setMeta("name", "twitter:card", "summary");
  setMeta("name", "twitter:title", page.title);
  setMeta("name", "twitter:description", page.description);
  setMeta("name", "twitter:image", logoUrl);

  let canonical = document.head.querySelector('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement("link");
    canonical.rel = "canonical";
    document.head.append(canonical);
  }
  canonical.href = page.canonical;

  let structuredData = document.head.querySelector("script[data-site-seo]");
  if (!structuredData) {
    structuredData = document.createElement("script");
    structuredData.type = "application/ld+json";
    structuredData.dataset.siteSeo = "";
    document.head.append(structuredData);
  }
  const jsonLd = JSON.stringify(pageSchemas(path, page));
  if (structuredData.textContent !== jsonLd) structuredData.textContent = jsonLd;

  if (path === "/services") {
    addServicesFaq();
    addServiceHeadingSemantics();
  } else {
    document.querySelector("#services-faq")?.remove();
  }

  if (path === "/contact") {
    addContactLinkedInLink();
  } else {
    document.querySelector('[data-contact-linkedin="true"]')?.remove();
  }

  if (path === "/") {
    addWhoWeServeCard();
  } else {
    removeWhoWeServeCard();
  }

  document.querySelectorAll("#root main img").forEach((image) => {
    image.loading = "lazy";
    image.decoding = "async";
  });
}

let scheduled = false;
function scheduleUpdate() {
  if (scheduled) return;
  scheduled = true;
  requestAnimationFrame(() => {
    scheduled = false;
    updatePage();
  });
}

const root = document.getElementById("root");
if (root) {
  new MutationObserver(scheduleUpdate).observe(root, {
    childList: true,
    subtree: true,
  });
}
window.addEventListener("popstate", scheduleUpdate);
window.addEventListener("hashchange", scheduleUpdate);
scheduleUpdate();
