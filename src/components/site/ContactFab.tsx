import { useEffect, useRef, useState } from "react";
import { Check, Copy, Mail, Phone, X } from "lucide-react";
import { contact, mailHrefFilled, telHref, waHref } from "@/lib/site";
import { WhatsAppMark } from "./WhatsAppMark";

type Panel = "wa" | "call" | "mail" | null;

const panelTitle = (p: Panel) => (p === "wa" ? "WhatsApp us" : p === "call" ? "Call us" : "Email us");

// Floating enquiry trio; each opens a small card, the mail one with a copyable address and a filled mail link.
export function ContactFab() {
  const [open, setOpen] = useState<Panel>(null);
  const [copied, setCopied] = useState(false);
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

  // The copy button shows a tick for a moment, then goes back to the copy icon.
  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 2200);
    return () => clearTimeout(t);
  }, [copied]);

  const copyEmail = () => {
    const clipboard = navigator.clipboard;
    if (!clipboard) return;
    clipboard.writeText(contact.email).then(() => setCopied(true)).catch(() => {});
  };

  return (
    <div ref={root} className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-4 sm:bottom-6 sm:right-6">
      {open && (
        <div
          role="dialog"
          aria-label={open === "mail" ? `Email ${contact.email}` : open === "wa" ? "Choose a WhatsApp number" : "Choose a number to call"}
          className={`fab-panel ${open === "mail" ? "fab-panel-mail" : ""}`}
        >
          <div className="fab-row mb-2 flex items-center justify-between gap-6">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">{panelTitle(open)}</p>
            <button type="button" onClick={() => setOpen(null)} aria-label="Close" className="text-muted-foreground hover:text-primary">
              <X className="size-4" />
            </button>
          </div>
          {open === "mail" ? (
            <>
              <p className="fab-row mt-1 text-sm leading-snug text-muted-foreground" style={{ animationDelay: "50ms" }}>
                Send your enquiry and our team will get back to you with grades, quantities and dispatch dates.
              </p>
              <div className="fab-address fab-row mt-3" style={{ animationDelay: "90ms" }}>
                <span className="icon-chip icon-chip-mail">
                  <Mail className="size-3.5" strokeWidth={2.25} />
                </span>
                <span className="min-w-0 break-all">{contact.email}</span>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label={copied ? "Email address copied" : "Copy email address"}
                  title="Copy email address"
                  className="ml-auto shrink-0 text-muted-foreground transition-colors hover:text-primary"
                >
                  {copied ? <Check className="size-4" strokeWidth={2.5} /> : <Copy className="size-4" />}
                </button>
              </div>
              <a
                href={mailHrefFilled}
                onClick={() => setOpen(null)}
                className="fab-row btn btn-accent mt-3 w-full"
                style={{ animationDelay: "140ms" }}
              >
                <Mail className="size-4" strokeWidth={2.25} />
                Open mail app
              </a>
            </>
          ) : (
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
          )}
        </div>
      )}
      <button
        type="button"
        onClick={() => toggle("mail")}
        aria-expanded={open === "mail"}
        aria-label={`Email us at ${contact.email}`}
        title={`Email ${contact.email}`}
        className="fab fab-mail relative overflow-hidden"
      >
        <span
          className={`absolute inset-0 grid place-items-center transition-all duration-300 ease-out ${
            open === "mail" ? "-rotate-90 scale-50 opacity-0" : "rotate-0 scale-100 opacity-100"
          }`}
        >
          <Mail className="size-6 shrink-0" strokeWidth={2.25} />
        </span>
        <span
          className={`absolute inset-0 grid place-items-center transition-all duration-300 ease-out ${
            open === "mail" ? "rotate-0 scale-100 opacity-100" : "rotate-90 scale-50 opacity-0"
          }`}
        >
          <X className="size-6 shrink-0" strokeWidth={2.5} />
        </span>
      </button>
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
