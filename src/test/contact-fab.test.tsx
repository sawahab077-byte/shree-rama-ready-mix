import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ContactFab } from "@/components/site/ContactFab";
import { contact, mailHrefFilled } from "@/lib/site";

// The floating mail button goes straight to the visitor's mail app with the enquiry
// template already typed in, and never shows the address on the page.
describe("Floating mail button", () => {
  it("is a direct mail link carrying the subject and the enquiry template", () => {
    render(<ContactFab />);

    const link = screen.getByRole("link", { name: "Email us" });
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

  it("does not print the email address on the page", () => {
    render(<ContactFab />);
    expect(document.body.textContent).not.toContain("sales@shreeramarmc.com");
  });

  it("keeps the two published phone numbers in the call card", () => {
    render(<ContactFab />);

    fireEvent.click(screen.getByRole("button", { name: "Call us" }));

    const card = screen.getByRole("dialog", { name: "Choose a number to call" });
    expect(card.textContent).toContain(contact.phones[0]);
    expect(card.textContent).toContain(contact.phones[1]);
  });
});
