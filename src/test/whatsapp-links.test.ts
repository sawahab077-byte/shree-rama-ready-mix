import { describe, expect, it } from "vitest";

import { contact, waHref, whatsappMessage, whatsappNumber } from "@/lib/site";

describe("WhatsApp enquiry links", () => {
  it("opens the owner's WhatsApp number with the enquiry message pre-filled", () => {
    expect(whatsappNumber).toBe("919581311155");
    expect(whatsappNumber).toBe((contact.phones[0] ?? "").replace(/\D/g, ""));

    const href = waHref();
    expect(href.startsWith("https://wa.me/919581311155?text=")).toBe(true);
    expect(href).toContain(encodeURIComponent(whatsappMessage));
  });

  it("keeps a custom enquiry message readable once WhatsApp decodes it", () => {
    const href = waHref("M20, 6 cum\nPour: Friday 9 am");
    expect(new URL(href).searchParams.get("text")).toBe("M20, 6 cum\nPour: Friday 9 am");
  });

  it("opens a chat with the second number too", () => {
    expect(waHref(undefined, "+91 95814 11155").startsWith("https://wa.me/919581411155?text=")).toBe(true);
  });
});
