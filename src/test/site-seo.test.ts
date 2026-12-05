import { describe, expect, it } from "vitest";
import {
  businessCardUrl,
  businessJsonLd,
  contact,
  grades,
  homeTitle,
  mixDesignDetail,
  pageHead,
  services,
  siteDescription,
  siteName,
  siteUrl,
  specialties,
  supplyTermsDetail,
} from "@/lib/site";

function pageScripts(path: string) {
  return pageHead("Page title", "Page description", path).scripts.map(
    (script) => JSON.parse(script.children) as Record<string, unknown>,
  );
}

describe("Complete search information", () => {
  it("uses the exact owner-requested homepage title without a website URL", () => {
    const head = pageHead(homeTitle, siteDescription, "/");
    expect(homeTitle).toBe("Shree Rama Ready Mix Concrete | Mahabubnagar District");
    expect(homeTitle).not.toContain(siteUrl);
    expect(head.meta).toContainEqual({ title: homeTitle });
    expect(head.meta).toContainEqual({ name: "description", content: siteDescription });
  });

  it("publishes the real HD business card as a company image with its contact details", () => {
    const card = businessJsonLd.find((item) => item["@type"] === "ImageObject");
    expect(card).toMatchObject({
      "@id": `${siteUrl}/#business-card`,
      contentUrl: businessCardUrl,
      encodingFormat: "image/jpeg",
      width: 1630,
      height: 965,
    });
    expect(businessCardUrl.startsWith(`${siteUrl}/`)).toBe(true);
    expect(JSON.stringify(card)).toContain(contact.email);
    expect(JSON.stringify(card)).toContain(contact.phones[0]);
    expect(JSON.stringify(card)).toContain("Sy No 6/B/2B");
  });

  it("lists every published grade, specialty mix and service in the company catalogue", () => {
    const localBusiness = businessJsonLd.find((item) => item["@type"] === "LocalBusiness");
    if (!localBusiness || !("hasOfferCatalog" in localBusiness)) {
      throw new Error("LocalBusiness offer catalogue is missing");
    }
    const names = localBusiness.hasOfferCatalog.itemListElement.map((offer) => offer.itemOffered.name);
    for (const grade of grades) expect(names).toContain(`${grade.name} ready-mix concrete`);
    for (const specialty of specialties) expect(names).toContain(specialty.title);
    for (const service of services) expect(names).toContain(service.title);
    expect(names).toContain("Quality testing and cube strength reports");
    expect(names).toContain("Pour planning and site support");
  });

  it("identifies About, Contact, Products and Projects with the correct page types", () => {
    expect(pageScripts("/about")[0]).toMatchObject({ "@type": "AboutPage" });
    expect(pageScripts("/contact")[0]).toMatchObject({
      "@type": "ContactPage",
      mainEntity: { "@id": `${siteUrl}/#localbusiness` },
      primaryImageOfPage: { "@id": `${siteUrl}/#business-card` },
    });
    expect(pageScripts("/products")[0]).toMatchObject({
      "@type": "CollectionPage",
      mainEntity: { "@id": `${siteUrl}/#offer-catalog` },
    });
    expect(pageScripts("/projects")[0]).toMatchObject({ "@type": "CollectionPage" });
  });

  it("connects every non-home page to its own breadcrumb and canonical URL", () => {
    for (const path of ["/about", "/products", "/why-us", "/projects", "/contact"]) {
      const head = pageHead("Page title", "Page description", path);
      const scripts = pageScripts(path);
      expect(head.links).toContainEqual({ rel: "canonical", href: `${siteUrl}${path}` });
      expect(scripts.some((script) => script["@type"] === "BreadcrumbList")).toBe(true);
      expect(scripts[0]).toMatchObject({
        isPartOf: { "@id": `${siteUrl}/#website` },
        about: { "@id": `${siteUrl}/#organization` },
        breadcrumb: { "@id": `${siteUrl}${path}#breadcrumb` },
      });
    }
  });

  it("uses the same 1200 by 630 business-card image for social crawlers", () => {
    const image = { url: `${siteUrl}/assets/business-card-social.jpg`, alt: `${siteName} business card` };
    const head = pageHead("Contact Us", "Contact description", "/contact", { image });
    expect(head.meta).toContainEqual({ property: "og:image", content: image.url });
    expect(head.meta).toContainEqual({ name: "twitter:image", content: image.url });
    expect(head.meta).toContainEqual({ property: "og:image:width", content: "1200" });
    expect(head.meta).toContainEqual({ property: "og:image:height", content: "630" });
  });
});

describe("Every page describes its own content to search engines", () => {
  it("lists every contact route: both phone lines with WhatsApp, and the sales email", () => {
    const business = businessJsonLd.find((item) => item["@type"] === "LocalBusiness");
    const points = (business && "contactPoint" in business ? business.contactPoint : []) as Record<string, unknown>[];
    expect(points.map((point) => point["telephone"]).filter(Boolean)).toEqual(["+919581311155", "+919581411155"]);
    expect(points.map((point) => point["url"]).filter(Boolean)).toEqual(["https://wa.me/919581311155", "https://wa.me/919581411155"]);
    expect(points.some((point) => point["email"] === contact.email)).toBe(true);
  });

  it("names every page of the site in the navigation list", () => {
    const nav = businessJsonLd.find((item) => item["@id"] === `${siteUrl}/#navigation`);
    const urls = ((nav && "itemListElement" in nav ? nav.itemListElement : []) as { url: string }[]).map((item) => item.url);
    expect(urls).toEqual(["/", "/about", "/products", "/why-us", "/projects", "/contact"].map((path) => `${siteUrl}${path}`));
  });

  it("attaches a page's content blocks and photos to that page", () => {
    const head = pageHead("Why Choose Us", "Description", "/why-us", {
      details: [supplyTermsDetail, mixDesignDetail],
      photos: [{ src: "/assets/plant.jpg", caption: "The plant" }],
    });
    const nodes = head.scripts.map((script) => JSON.parse(script.children) as Record<string, unknown>);
    const page = nodes.find((node) => node["@id"] === `${siteUrl}/why-us#webpage`);
    expect(page?.["hasPart"]).toEqual([{ "@id": `${siteUrl}/why-us#supply-terms` }, { "@id": `${siteUrl}/why-us#mix-design` }]);
    expect(page?.["primaryImageOfPage"]).toEqual({ "@id": `${siteUrl}/why-us#photo-1` });
    const photo = nodes.find((node) => node["@id"] === `${siteUrl}/why-us#photo-1`);
    expect(photo?.["contentUrl"]).toBe(`${siteUrl}/assets/plant.jpg`);
    const mix = nodes.find((node) => node["@id"] === `${siteUrl}/why-us#mix-design`);
    const first = (mix?.["itemListElement"] as { name: string; description: string }[])[0];
    expect(first?.name).toBe("M-10 mix design");
    expect(first?.description).toContain("Cement (OPC 53): 140");
    expect(first?.description).toContain("28-day strength (N/mm²): 13");
  });

  it("keeps the business card as the contact page's main image", () => {
    const head = pageHead("Contact Us", "Description", "/contact", { photos: [{ src: "/assets/fleet.jpg", caption: "Fleet" }] });
    const nodes = head.scripts.map((script) => JSON.parse(script.children) as Record<string, unknown>);
    const page = nodes.find((node) => node["@id"] === `${siteUrl}/contact#webpage`);
    expect(page?.["primaryImageOfPage"]).toEqual({ "@id": `${siteUrl}/#business-card` });
  });
});
