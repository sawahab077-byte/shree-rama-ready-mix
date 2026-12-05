import { describe, expect, it } from "vitest";
import { businessAddress, businessJsonLd, locationUrl } from "@/lib/site";

describe("Owner-supplied business identity", () => {
  it("identifies both the company and its plant by the correct company name", () => {
    for (const type of ["Organization", "LocalBusiness"]) {
      const entity = businessJsonLd.find((item) => item["@type"] === type);
      expect(entity?.name).toBe("Shree Rama Ready Mix Concrete");
      expect(entity?.url).toBe("https://www.shreeramareadymixconcrete.com/");
    }
  });

  it("uses the address supplied on the owner's business card for both business entities", () => {
    expect(businessAddress).toEqual({
      "@type": "PostalAddress",
      streetAddress: "Sy No 6/B/2B, Opp Bhargavi Textiles, Shankarayapalle",
      addressLocality: "Jadcherla, Mahabubnagar",
      addressRegion: "Telangana",
      postalCode: "509301",
      addressCountry: "IN",
    });
    for (const type of ["Organization", "LocalBusiness"]) {
      const entity = businessJsonLd.find((item) => item["@type"] === type);
      expect(entity && "address" in entity ? entity.address : undefined).toEqual(businessAddress);
    }
  });

  it("points every map link and search engines at the owner's plant location on Google Maps", () => {
    expect(locationUrl).toBe("https://maps.app.goo.gl/86hcs6NywrWqnSdy8?g_st=ac");
    const plant = businessJsonLd.find((item) => item["@type"] === "LocalBusiness");
    const listing = "https://www.google.com/maps?cid=14804789459806421023";
    expect(plant && "hasMap" in plant ? plant.hasMap : undefined).toEqual([listing, locationUrl]);
    expect(plant && "sameAs" in plant ? plant.sameAs : undefined).toEqual([listing]);
  });
});
