import { Phone } from "lucide-react";
import { telHref, waHref } from "@/lib/site";
import { WhatsAppMark } from "./WhatsAppMark";

// One published number with its two actions: tap-to-call and a WhatsApp chat with the enquiry message.
export function PhoneRow({ phone, message, tone = "light" }: { phone: string; message?: string; tone?: "light" | "dark" }) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 sm:flex sm:gap-5">
      <a href={telHref(phone)} className={`min-w-0 font-semibold tabular-nums tracking-wide underline-offset-4 hover:underline ${tone === "dark" ? "" : "text-primary"}`}>{phone}</a>
      <span className="flex shrink-0 gap-2">
        <a href={telHref(phone)} aria-label={`Call ${phone}`} title="Call" className={`icon-chip ${tone === "dark" ? "icon-chip-dark" : "icon-chip-call"}`}><Phone className="size-3.5" strokeWidth={2.25} /></a>
        <a href={waHref(message, phone)} target="_blank" rel="noopener noreferrer" aria-label={`WhatsApp ${phone}`} title="WhatsApp" className="icon-chip icon-chip-wa"><WhatsAppMark className="size-3.5" /></a>
      </span>
    </div>
  );
}
