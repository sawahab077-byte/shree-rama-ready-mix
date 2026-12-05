import { useEffect, useRef, useState } from "react";
import { Mail, Phone, X } from "lucide-react";
import { contact, mailHrefFilled, mailSubject, telHref, waHref } from "@/lib/site";
import { WhatsAppMark } from "./WhatsAppMark";

type Panel = "wa" | "call" | null;

// Floating enquiry trio: mail opens the visitor's mail app straight away with the enquiry
// template already typed in; call and WhatsApp open a small card to pick a number.
export function ContactFab() {
  const [open, setOpen] = useState<Panel>(null);
  const root = useRef<HTMLDivElement>(null);
  const toggle = (p: Panel) => setOpen((o) => (o === p ? null : p));

  // Escape and any click outside the buttons closes whatever card is open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
    };
    const onDown = (e: MouseEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDown);
    };
  }, [open]);

  return (
    <div ref={root} className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-4 sm:bottom-6 sm:right-6">
      {open && (
        <div role="dialog" aria-label={open === "wa" ? "Choose a WhatsApp number" : "Choose a number to call"} className="fab-panel">
          <div className="fab-row mb-2 flex items-center justify-between gap-6">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              {open === "wa" ? "WhatsApp us" : "Call us"}
            </p>
            <button type="button" onClick={() => setOpen(null)} aria-label="Close" className="text-muted-foreground hover:text-primary">
              <X className="size-4" />
            </button>
          </div>
          <ul className="grid gap-1">
            {contact.phones.map((p, i) => (
              <li key={p} className="fab-row" style={{ animationDelay: `${60 + i * 60}ms` }}>
                <a
                  href={open === "wa" ? waHref(undefined, p) : telHref(p)}
                  {...(open === "wa" ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="fab-option"
                >
                  <span className={`icon-chip ${open === "wa" ? "icon-chip-wa" : "icon-chip-call"}`}>
                    {open === "wa" ? <WhatsAppMark className="size-3.5" /> : <Phone className="size-3.5" strokeWidth={2.25} />}
                  </span>
                  <span>{p}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
      <a
        href={mailHrefFilled}
        onClick={() => setOpen(null)}
        aria-label="Email us"
        title={mailSubject}
        className="fab fab-mail"
      >
        <Mail className="size-6 shrink-0" strokeWidth={2.25} />
      </a>
      <button type="button" onClick={() => toggle("call")} aria-expanded={open === "call"} aria-label="Call us" title="Call now" className="fab fab-call">
        <Phone className="size-6 shrink-0" strokeWidth={2.25} />
      </button>
      <button
        type="button"
        onClick={() => toggle("wa")}
        aria-expanded={open === "wa"}
        aria-label="WhatsApp us"
        title="WhatsApp us"
        className="fab fab-whatsapp"
      >
        <WhatsAppMark className="size-6 shrink-0" />
      </button>
    </div>
  );
}
