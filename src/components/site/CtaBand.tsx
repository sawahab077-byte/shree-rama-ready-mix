import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { TouchBackdrop } from "./TouchBackdrop";

// flush: sits directly under a full-width band, so no gap or second border line is needed.
export function CtaBand({ showProducts = true, flush = false }: { showProducts?: boolean; flush?: boolean }) {
  return (
    <section className={`relative isolate overflow-hidden pb-24 pt-12 md:pb-28 md:pt-14 ${flush ? "" : "mt-20 border-t border-border"}`}>
      <TouchBackdrop />
      <div className="container-x grid gap-6 md:grid-cols-[1fr_auto] md:items-center md:gap-12">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Get in touch</p>
          <h2 className="mt-2 text-2xl font-bold leading-snug text-primary md:text-[1.75rem]">Planning your next pour?</h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">Tell us your grade, quantity and site location — our team will plan the right mix and delivery schedule.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link to="/contact" className="btn btn-accent btn-sm">Request a Quote <ArrowRight className="size-4" /></Link>
          {showProducts && <Link to="/products" className="btn btn-outline btn-sm">View Products</Link>}
        </div>
      </div>
    </section>
  );
}
