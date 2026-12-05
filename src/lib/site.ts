import businessCardImage from "@/assets/business_card.jpg";

// Owner-supplied Google Maps link to the plant.
export const locationUrl = "https://maps.app.goo.gl/86hcs6NywrWqnSdy8?g_st=ac";
// The permanent address of the same Google Maps listing, so search engines tie the site to that exact place.
export const googleListingUrl = "https://www.google.com/maps?cid=14804789459806421023";

// Owner-supplied phone numbers, email and hours (open round the clock, every day).
export const contact = {
  phones: ["+91 95813 11155", "+91 95814 11155"],
  email: "sales@shreeramarmc.com",
  hours: "Open 24 hours, 7 days a week",
  hoursNote: "Our team is available round the clock. Call us at any hour, day or night, for orders, dispatch and site support.",
  gst: "36AEVFS4408K1ZD",
};

export const telHref = (phone: string) => `tel:${phone.replace(/\s/g, "")}`;
export const mailHref = `mailto:${contact.email}`;

// Pre-filled enquiry so a visitor's mail app opens with the subject and a short note already typed in.
export const mailSubject = "Enquiry - Shree Rama Ready Mix Concrete";
export const mailBody = [
  "Hello Shree Rama Ready Mix Concrete,",
  "",
  "I would like a quote for ready mix concrete. My details:",
  "",
  "1. Name / Company: ",
  "2. Site location (area, city): ",
  "3. Grade needed (M10, M15, M20, M25, M30, M35, M40 or customised): ",
  "4. Quantity in cubic metres (cum): ",
  "5. Pouring date and time: ",
  "6. Concrete pump needed? (Yes / No): ",
  "7. How many floors / how far from the road the truck can reach: ",
  "8. Payment terms (advance / credit): ",
  "9. My phone number: ",
  "",
  "Please send the rate, mix design and dispatch details for the above.",
  "",
  "Thank you,",
].join("\n");
export const mailHrefFilled = `mailto:${contact.email}?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(mailBody)}`;

// WhatsApp enquiry channel: both published numbers take WhatsApp; the first is the default for single buttons.
export const whatsappPhones = contact.phones;
export const whatsappPhone = contact.phones[0] ?? "";
export const waDigits = (phone: string) => phone.replace(/\D/g, "");
export const whatsappNumber = waDigits(whatsappPhone);
export const whatsappMessage =
  "Hello Shree Rama Ready Mix Concrete, I would like to enquire about ready mix concrete for my project.";

// wa.me takes the number in international format with no +, spaces or punctuation, and the message url-encoded.
export const waHref = (message: string = whatsappMessage, phone: string = whatsappPhone) =>
  `https://wa.me/${waDigits(phone)}?text=${encodeURIComponent(message)}`;

export const navigation = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Our Products", to: "/products" },
  { label: "Why Us", to: "/why-us" },
  { label: "Projects", to: "/projects" },
  { label: "Contact Us", to: "/contact" },
] as const;

export const grades = [
  { name: "M10 – M15", use: "PCC, levelling courses, flooring base and non-structural work." },
  { name: "M20 – M25", use: "Residential slabs, beams, columns, footings and RCC work." },
  { name: "M30 – M35", use: "Commercial buildings, heavy slabs, pavements and industrial floors." },
  { name: "M40", use: "Our highest standard grade — heavily loaded columns, beams and demanding structural work." },
  { name: "Customised", use: "Grades and mixes made to your engineer's specification, for work the standard grades do not cover." },
];

// From the owner's quotation sheet. Quantities are kg per cubic metre of concrete; prices are deliberately left out.
export const mixGrades = ["M-10", "M-15", "M-20", "M-25", "M-30"] as const;
export const mixDesign = [
  { material: "Cement (OPC 53)", values: ["140", "200", "250", "280", "320"] },
  { material: "Fly ash", values: ["90", "90", "80", "70", "80"] },
  { material: "20 mm aggregate", values: ["720", "695", "675", "670", "668"] },
  { material: "10 mm aggregate", values: ["465", "445", "438", "452", "452"] },
  { material: "M-sand", values: ["835", "818", "775", "755", "715"] },
  { material: "Water", values: ["144", "152", "158", "160", "165"] },
  { material: "Admixture", values: ["0.8", "1.2", "1.4", "1.65", "1.95"] },
  { material: "Water / cement ratio", values: ["0.53", "0.52", "0.48", "0.46", "0.43"] },
  { material: "Density", values: ["2394", "2400", "2376", "2387", "2400"] },
  { material: "7-day strength (N/mm²)", values: ["7", "11", "17", "21", "25"] },
  { material: "28-day strength (N/mm²)", values: ["13", "20", "27", "31.5", "36"] },
];
export const supplyTerms = [
  "Confirm your concrete schedule one day before the pour.",
  "Concrete is supplied on all working days.",
  "A pump for pours below 24 cubic metres is charged separately.",
];

export const services = [
  { title: "Concrete Pumping", text: "Our pumps place concrete exactly where it is needed — upper floors, deep foundations and hard-to-reach corners of the site. Pumping is faster and cleaner than moving concrete by hand, and it keeps the pour continuous so the structure sets as one solid piece." },
  { title: "Dispatch Services", text: "Our dispatch team plans every delivery around your pour. Trucks leave the plant in the right order and at the right gap, so concrete reaches your site fresh, your crew is never left waiting, and large pours carry on without a break." },
  { title: "Mix Consultation", text: "Not sure which mix suits your work? Our team studies your structure, site conditions and schedule, then recommends the right grade and mix. You get straightforward advice before you order, and guidance on placing and curing afterwards." },
  { title: "Customised Grades", text: "Beyond our standard M10 to M40 range, we design and supply customised grades to your engineer's specification — adjusted for strength, workability, setting time or durability, and tested before they leave the plant." },
];

export const specialties = [
  { title: "Self-Compacting Concrete", text: "Flows into dense rebar and complex forms without vibration." },
  { title: "Pump Mix Concrete", text: "Designed for smooth pumping to upper floors and long distances." },
  { title: "Waterproof Concrete", text: "Admixture-enhanced mixes for basements, tanks and roofs." },
  { title: "Fibre Reinforced Concrete", text: "Improved crack resistance for floors and pavements." },
  { title: "Early Strength Concrete", text: "Faster de-shuttering to keep tight schedules on track." },
  { title: "Light Weight Concrete", text: "Lower dead load for fillings, partitions and roof slopes." },
];

export const stats = [
  { value: "M10–M40", label: "Concrete grades" },
  { value: "100%", label: "Batch-tested mixes" },
  { value: "On-time", label: "Planned deliveries" },
  { value: "24×7", label: "Site support on request" },
];

// Owner-supplied Google listing wording. The business is based in Mahabubnagar District, Telangana.
export const siteName = "Shree Rama Ready Mix Concrete";
// The owner's official address; pages are identified by it in search results.
export const siteUrl = "https://www.shreeramareadymixconcrete.com";
export const siteShortName = "Shree Rama RMC";
export const baseLocation = "Mahabubnagar District, Telangana";
export const homeTitle = `${siteName} | Mahabubnagar District`;
export const siteDescription =
  "Shree Rama Ready Mix Concrete supplies M10–M40 and customised RMC in Mahabubnagar District, Telangana, with concrete pumping, timely delivery and 24/7 support.";

// The real card image is bundled with the site, so crawlers receive a crawlable absolute URL on the official domain.
export const businessCardUrl = `${siteUrl}${businessCardImage}`;

// The line under the company name on the home page.
export const slogan = "Superior Quality, On-Time Delivery, Stronger Construction";

const gstIdentifier = { "@type": "PropertyValue", propertyID: "GSTIN", name: "GST number", value: contact.gst };

const alwaysOpen = {
  "@type": "OpeningHoursSpecification",
  dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
  opens: "00:00",
  closes: "23:59",
};

// Every published way to reach the company: each phone line (calls and WhatsApp) and the sales email.
const contactPoints = [
  ...contact.phones.map((phone) => ({
    "@type": "ContactPoint",
    telephone: phone.replace(/\s/g, ""),
    url: `https://wa.me/${waDigits(phone)}`,
    contactType: "sales",
    description: "Calls and WhatsApp for orders, quotes, dispatch and site support",
    areaServed: "IN",
    availableLanguage: ["English", "Telugu", "Hindi"],
    hoursAvailable: alwaysOpen,
  })),
  {
    "@type": "ContactPoint",
    email: contact.email,
    contactType: "sales",
    description: "Email for quotes and enquiries",
    areaServed: "IN",
    availableLanguage: ["English", "Telugu", "Hindi"],
  },
];

const serviceArea = {
  "@type": "AdministrativeArea",
  name: `${baseLocation} and nearby areas`,
};

// Address transcribed from the owner's supplied business card.
export const businessAddress = {
  "@type": "PostalAddress",
  streetAddress: "Sy No 6/B/2B, Opp Bhargavi Textiles, Shankarayapalle",
  addressLocality: "Jadcherla, Mahabubnagar",
  addressRegion: "Telangana",
  postalCode: "509301",
  addressCountry: "IN",
};

// A shared business graph lets Google connect the website, company, plant, card and everything supplied.
export const businessJsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    name: siteName,
    alternateName: siteShortName,
    url: `${siteUrl}/`,
    description: siteDescription,
    publisher: { "@id": `${siteUrl}/#organization` },
    about: { "@id": `${siteUrl}/#organization` },
    inLanguage: "en-IN",
    hasPart: { "@id": `${siteUrl}/#navigation` },
  },
  {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${siteUrl}/#navigation`,
    name: `${siteName} pages`,
    itemListElement: navigation.map((item, index) => ({
      "@type": "SiteNavigationElement",
      position: index + 1,
      name: item.label,
      url: `${siteUrl}${item.to}`,
    })),
  },
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteUrl}/#organization`,
    name: siteName,
    legalName: siteName,
    alternateName: siteShortName,
    url: `${siteUrl}/`,
    logo: `${siteUrl}/favicon.png`,
    image: { "@id": `${siteUrl}/#business-card` },
    description: siteDescription,
    telephone: contact.phones.map((phone) => phone.replace(/\s/g, "")),
    email: contact.email,
    address: businessAddress,
    areaServed: serviceArea,
    taxID: contact.gst,
    slogan,
    identifier: gstIdentifier,
    knowsLanguage: ["English", "Telugu", "Hindi"],
    sameAs: [googleListingUrl],
    location: { "@id": `${siteUrl}/#localbusiness` },
    contactPoint: contactPoints,
    knowsAbout: [
      "Ready mix concrete",
      "RMC",
      "Concrete grades M10 to M40",
      "Concrete pumping",
      "Concrete mix design",
      "Concrete quality testing",
      ...specialties.map((specialty) => specialty.title),
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${siteUrl}/#localbusiness`,
    name: siteName,
    alternateName: siteShortName,
    url: `${siteUrl}/`,
    description: siteDescription,
    telephone: contact.phones.map((phone) => phone.replace(/\s/g, "")),
    email: contact.email,
    address: businessAddress,
    parentOrganization: { "@id": `${siteUrl}/#organization` },
    logo: `${siteUrl}/favicon.png`,
    image: { "@id": `${siteUrl}/#business-card` },
    areaServed: serviceArea,
    openingHours: "Mo-Su 00:00-23:59",
    hasMap: [googleListingUrl, locationUrl],
    taxID: contact.gst,
    slogan,
    identifier: gstIdentifier,
    knowsLanguage: ["English", "Telugu", "Hindi"],
    sameAs: [googleListingUrl],
    currenciesAccepted: "INR",
    audience: { "@type": "Audience", audienceType: "House builders, contractors, developers, engineers and infrastructure projects" },
    additionalProperty: [
      ...stats.map((stat) => ({ "@type": "PropertyValue", name: stat.label, value: stat.value })),
      ...supplyTerms.map((term) => ({ "@type": "PropertyValue", name: "Supply term", value: term })),
    ],
    priceRange: "Quote on request",
    knowsAbout: [
      "Ready mix concrete",
      "RMC",
      "Concrete grades M10 to M40",
      "Concrete pumping",
      "Concrete mix design",
      "Concrete quality testing",
      ...specialties.map((specialty) => specialty.title),
    ],
    contactPoint: contactPoints,
    openingHoursSpecification: alwaysOpen,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      "@id": `${siteUrl}/#offer-catalog`,
      name: "Ready-mix concrete, specialty mixes and project services",
      itemListElement: [
        ...grades.map((grade) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Product",
            name: `${grade.name} ready-mix concrete`,
            category: "Ready-mix concrete",
            description: grade.use,
            brand: { "@id": `${siteUrl}/#organization` },
          },
        })),
        ...specialties.map((specialty) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Product",
            name: specialty.title,
            category: "Specialty ready-mix concrete",
            description: specialty.text,
            brand: { "@id": `${siteUrl}/#organization` },
          },
        })),
        ...services.map((service) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: service.title,
            description: service.text,
            provider: { "@id": `${siteUrl}/#localbusiness` },
            areaServed: serviceArea,
          },
        })),
        ...[
          {
            name: "Ready-mix concrete supply",
            description: "Computer-batched concrete supplied in transit mixers for residential, commercial, industrial and infrastructure projects.",
          },
          {
            name: "Quality testing and cube strength reports",
            description: "Fresh-concrete workability checks and 7-day and 28-day cube strength reports for the grades supplied.",
          },
          {
            name: "Pour planning and site support",
            description: "Grade guidance, pump planning, delivery scheduling and practical support before and during the pour.",
          },
        ].map((service) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: service.name,
            description: service.description,
            provider: { "@id": `${siteUrl}/#localbusiness` },
            areaServed: serviceArea,
          },
        })),
      ],
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "ImageObject",
    "@id": `${siteUrl}/#business-card`,
    name: `${siteName} official business card`,
    url: businessCardUrl,
    contentUrl: businessCardUrl,
    encodingFormat: "image/jpeg",
    width: 1630,
    height: 965,
    caption: `${siteName} contact details, plant address, email and website`,
    description: `Official business card for ${siteName}: ${contact.phones.join(" and ")}, ${contact.email}, ${businessAddress.streetAddress}, ${businessAddress.addressLocality}, ${businessAddress.addressRegion} ${businessAddress.postalCode}.`,
    copyrightHolder: { "@id": `${siteUrl}/#organization` },
  },
];

// A block of page content described for search engines; nothing here is shown on the page.
export interface PageDetail {
  key: string;
  node: Record<string, unknown>;
}

interface DetailItem {
  name: string;
  description?: string;
}

// A named list from a page (reasons, sectors, checks, facts).
export const listDetail = (key: string, name: string, items: readonly DetailItem[]): PageDetail => ({
  key,
  node: {
    "@type": "ItemList",
    name,
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      ...(item.description ? { description: item.description } : {}),
    })),
  },
});

// An ordered process from a page (how an order or a pour works).
export const stepsDetail = (key: string, name: string, steps: readonly DetailItem[]): PageDetail => ({
  key,
  node: {
    "@type": "HowTo",
    name,
    step: steps.map((step, index) => ({
      "@type": "HowToStep",
      position: index + 1,
      name: step.name,
      ...(step.description ? { text: step.description } : {}),
    })),
  },
});

// The mix-design sheet, one entry per grade, in kg per cubic metre unless the row says otherwise.
export const mixDesignDetail: PageDetail = listDetail(
  "mix-design",
  "Concrete mix design by grade (quantities in kg per cubic metre)",
  mixGrades.map((grade, index) => ({
    name: `${grade} mix design`,
    description: mixDesign.map((row) => `${row.material}: ${row.values[index] ?? ""}`).join("; "),
  })),
);

export const supplyTermsDetail: PageDetail = listDetail(
  "supply-terms",
  "Supply terms",
  supplyTerms.map((term) => ({ name: term })),
);

interface PagePhoto {
  src: string;
  caption: string;
}

interface PageHeadOptions {
  image?: {
    url: string;
    alt: string;
  };
  details?: readonly PageDetail[];
  photos?: readonly PagePhoto[];
}

export function pageHead(title: string, description: string, path: string, options: PageHeadOptions = {}) {
  const url = `${siteUrl}${path}`;
  const full = title.includes(siteName) ? title : `${title} | ${siteName}`;
  const pageType = path === "/about"
    ? "AboutPage"
    : path === "/contact"
      ? "ContactPage"
      : path === "/products" || path === "/projects"
        ? "CollectionPage"
        : "WebPage";
  const organization = { "@id": `${siteUrl}/#organization` };
  const details = (options.details ?? []).map((detail) => ({
    "@context": "https://schema.org",
    "@id": `${url}#${detail.key}`,
    ...detail.node,
    isPartOf: { "@id": `${url}#webpage` },
    about: organization,
  }));
  const photos = (options.photos ?? []).map((photo, index) => ({
    "@context": "https://schema.org",
    "@type": "ImageObject",
    "@id": `${url}#photo-${index + 1}`,
    url: `${siteUrl}${photo.src}`,
    contentUrl: `${siteUrl}${photo.src}`,
    name: photo.caption,
    caption: photo.caption,
    isPartOf: { "@id": `${url}#webpage` },
    copyrightHolder: organization,
  }));
  const firstPhoto = photos[0];
  const webPage = {
    "@context": "https://schema.org",
    "@type": pageType,
    "@id": `${url}#webpage`,
    url,
    name: full,
    description,
    isPartOf: { "@id": `${siteUrl}/#website` },
    about: { "@id": `${siteUrl}/#organization` },
    publisher: { "@id": `${siteUrl}/#organization` },
    inLanguage: "en-IN",
    ...(path === "/contact" ? {
      mainEntity: { "@id": `${siteUrl}/#localbusiness` },
      primaryImageOfPage: { "@id": `${siteUrl}/#business-card` },
    } : {}),
    ...(path === "/products" ? { mainEntity: { "@id": `${siteUrl}/#offer-catalog` } } : {}),
    ...(path === "/" ? {} : { breadcrumb: { "@id": `${url}#breadcrumb` } }),
    ...(firstPhoto && path !== "/contact" ? { primaryImageOfPage: { "@id": firstPhoto["@id"] } } : {}),
    ...(photos.length ? { image: photos.map((photo) => ({ "@id": photo["@id"] })) } : {}),
    ...(details.length ? { hasPart: details.map((detail) => ({ "@id": detail["@id"] })) } : {}),
  };
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${url}#breadcrumb`,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
      { "@type": "ListItem", position: 2, name: title, item: url },
    ],
  };
  const imageMeta = options.image ? [
    { property: "og:image", content: options.image.url },
    { property: "og:image:secure_url", content: options.image.url },
    { property: "og:image:type", content: "image/jpeg" },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: options.image.alt },
    { name: "twitter:image", content: options.image.url },
    { name: "twitter:image:alt", content: options.image.alt },
  ] : [];

  return {
    meta: [
      { title: full },
      { name: "description", content: description },
      { property: "og:title", content: full },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { property: "og:site_name", content: siteName },
      { property: "og:locale", content: "en_IN" },
      { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: full },
      { name: "twitter:description", content: description },
      ...imageMeta,
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(webPage) },
      ...(path === "/" ? [] : [{ type: "application/ld+json", children: JSON.stringify(breadcrumb) }]),
      ...[...details, ...photos].map((item) => ({ type: "application/ld+json", children: JSON.stringify(item) })),
    ],
  };
}
