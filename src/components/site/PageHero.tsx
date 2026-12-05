import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import lightBg from "@/assets/light_background.jpg";

export function PageHero({ eyebrow, title, text, image }: { eyebrow: string; title: string; text: string; image: string }) {
  return (
    <section className="relative isolate overflow-hidden">
      <img src={lightBg} alt="" fetchPriority="low" decoding="async" className="absolute inset-0 -z-10 h-full w-full object-cover" />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-background via-background/85 to-background/40" />
      <div className="container-x grid items-center gap-10 py-14 md:py-20 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <nav className="flex items-center gap-2 text-sm text-muted-foreground"><Link to="/" className="hover:text-accent">Home</Link><ChevronRight className="size-4" /><span className="text-primary">{eyebrow}</span></nav>
          <h1 className="mt-5 text-[clamp(2.25rem,5.5vw,3.75rem)] font-bold leading-tight text-primary">{title}</h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">{text}</p>
        </div>
        <img src={image} alt="" fetchPriority="high" decoding="async" className="aspect-[16/10] w-full rounded-[2.5rem] object-cover shadow-lift" />
      </div>
    </section>
  );
}

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-accent"><span className="h-0.5 w-10 rounded-full bg-accent" />{children}</p>;
}
