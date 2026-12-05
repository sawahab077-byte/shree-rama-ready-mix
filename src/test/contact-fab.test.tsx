import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ContactFab } from "@/components/site/ContactFab";
import { contact, mailHrefFilled } from "@/lib/site";

// The floating mail button opens a card instead of jumping straight out of the page.
describe("Floating mail card", () => {
  it("opens a card showing the sales address and a filled mail link", () => {
    render(<ContactFab />);

    fireEvent.click(screen.getByRole("button", { name: "Email us at sales@shreeramarmc.com" }));

    const card = screen.getByRole("dialog", { name: "Email sales@shreeramarmc.com" });
    expect(card).not.toBeNull();
    expect(card.textContent).toContain("sales@shreeramarmc.com");

    const link = screen.getByRole("link", { name: /open mail app/i });
    expect(link.getAttribute("href")).toBe(mailHrefFilled);
    expect(mailHrefFilled).toContain("mailto:sales@shreeramarmc.com");
    expect(mailHrefFilled).toContain("subject=Enquiry%20-%20Shree%20Rama%20Ready%20Mix%20Concrete");
    // The enquiry template asks for the details the plant needs to quote.
    for (const field of [
      "Site location",
      "Grade needed",
      "Quantity in cubic metres",
      "Pouring date and time",
      "Concrete pump needed",
      "Payment terms",
      "My phone number",
    ]) {
      expect(decodeURIComponent(mailHrefFilled)).toContain(field);
    }
  });

  it("closes the card on Escape", () => {
    render(<ContactFab />);

    fireEvent.click(screen.getByRole("button", { name: "Email us at sales@shreeramarmc.com" }));
    expect(screen.queryByRole("dialog", { name: "Email sales@shreeramarmc.com" })).not.toBeNull();

    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByRole("dialog", { name: "Email sales@shreeramarmc.com" })).toBeNull();
  });

  it("keeps the two published phone numbers in the call card", () => {
    render(<ContactFab />);

    fireEvent.click(screen.getByRole("button", { name: "Call us" }));

    const card = screen.getByRole("dialog", { name: "Choose a number to call" });
    expect(card.textContent).toContain(contact.phones[0]);
    expect(card.textContent).toContain(contact.phones[1]);
  });
});
