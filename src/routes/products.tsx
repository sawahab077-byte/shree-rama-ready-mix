import { createFileRoute } from "@tanstack/react-router";
import { Check } from "lucide-react";
import slab from "@/assets/slab.jpg";
import { PageHero, Eyebrow } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";
import { grades, listDetail, pageHead, services, specialties } from "@/lib/site";

export const Route = createFileRoute("/products")({
  staticData: { sitemap: true },
  head: () => pageHead("Our Products", "Explore Shree Rama's M10–M40 ready-mix concrete, specialty mixes, mix selection, quality checks and pour planning, with pumping and delivery in Mahabubnagar District and nearby areas.", "/products", {
    // Described for search engines; nothing here is shown to visitors.
    details: [
      listDetail("concrete-grades", "Concrete grades", grades.map(({ name, use }) => ({ name, description: use }))),
      listDetail("specialty-mixes", "Specialty concrete mixes", specialties.map(({ title, text }) => ({ name: title, description: text }))),
      listDetail("services", "Services", services.map(({ title, text }) => ({ name: title, description: text }))),
      listDetail("with-every-order", "Included with supply", extras.map((name) => ({ name }))),
    ],
    photos: [{ src: slab, caption: "Large commercial slab being finished" }],
  }),
  component: Products,
});

const extras = ["Mix design to your structural specification", "Concrete pump support for high-rise pours", "Slump and temperature checks on arrival", "Cube test reports on request", "Scheduled multi-truck deliveries for large pours", "Site visit and pour planning support"];

function Products() {
  return (
    <>
      <PageHero eyebrow="Our Products" title="Engineered concrete for every application." text="Standard and high-strength grades, plus specialty mixes designed around your project's needs." image={slab} />
      <section className="container-x grid gap-8 pt-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <Eyebrow>Ready-mix concrete</Eyebrow>
          <h2 className="mt-4 text-3xl font-bold leading-tight text-primary">The right mix. A carefully planned pour.</h2>
        </div>
        <div className="space-y-4 leading-relaxed text-muted-foreground">
          <p>Ready-mix concrete combines cement, fine and coarse aggregates, water and, where required, mineral additions and chemical admixtures. These materials are proportioned at a batching plant and transported to the site in transit mixers, reducing the need to store and mix raw materials at the project location.</p>
          <p>At Shree Rama Ready Mix Concrete, we supply standard grades from M10 to M40 and customised mixes to your engineer's specification. Our team coordinates mix consultation, dispatch and concrete pumping for projects in Mahabubnagar District and nearby areas, keeping the supply plan aligned with the work on site.</p>
        </div>
      </section>
      <section className="container-x py-20">
        <Eyebrow>Concrete grades</Eyebrow>
        <h2 className="mt-4 text-4xl font-bold text-primary">Standard, high-strength & customised grades</h2>
        <p className="mt-5 max-w-3xl leading-relaxed text-muted-foreground">The number in an M grade represents the specified characteristic compressive strength at 28 days, in N/mm². The uses below are general guidance; your structural engineer should specify the grade and any durability requirements for your project.</p>
        <div className="mt-10 overflow-hidden rounded-[2rem] border border-border bg-card shadow-soft">
          {grades.map((g) => (
            <div key={g.name} className="grid gap-2 border-b border-border p-6 last:border-0 sm:grid-cols-[200px_1fr] sm:items-center">
              <span className="inline-flex w-fit rounded-full bg-primary px-5 py-2 font-display font-bold text-primary-foreground">{g.name}</span>
              <p className="text-muted-foreground">{g.use}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="border-y border-border py-16">
        <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <Eyebrow>Mix selection & quality</Eyebrow>
            <h2 className="mt-4 text-3xl font-bold leading-tight text-primary">Concrete specified for the work ahead</h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">Strength is only one part of a concrete specification. Placement method, reinforcement, exposure conditions and site access all influence the mix and delivery plan.</p>
          </div>
          <div className="divide-y divide-border">
            <article className="pb-6"><h3 className="text-xl font-bold text-primary">Strength & durability</h3><p className="mt-3 leading-relaxed text-muted-foreground">Share your engineer's approved grade and exposure requirements. Cementitious content and water-to-cement ratio should suit the design, rather than being changed on site to make the concrete easier to place.</p></article>
            <article className="py-6"><h3 className="text-xl font-bold text-primary">Workability & placement</h3><p className="mt-3 leading-relaxed text-muted-foreground">Slump requirements depend on the pour, reinforcement and whether concrete is pumped. Tell us about the placement method and access so the mix and pumping arrangements can be reviewed before dispatch.</p></article>
            <article className="pt-6"><h3 className="text-xl font-bold text-primary">Batching & checks</h3><p className="mt-3 leading-relaxed text-muted-foreground">Materials are weighed to the agreed mix design and batches are recorded. Fresh-concrete checks assess workability, while cube tests assess strength at the specified age. Ask our team about the reports required for your project when arranging supply.</p></article>
          </div>
        </div>
      </section>
      <section className="container-x pt-16">
        <Eyebrow>Specialty concrete</Eyebrow>
        <h2 className="mt-4 text-4xl font-bold text-primary">Mixes for demanding work</h2>
        <div className="mt-10 grid gap-10 md:grid-cols-2">
          {specialties.map((s) => (
            <div key={s.title} className="border-l-2 border-accent pl-6"><h3 className="text-xl font-bold text-primary">{s.title}</h3><p className="mt-2 leading-relaxed text-muted-foreground">{s.text}</p></div>
          ))}
        </div>
      </section>
      <section className="container-x pt-20">
        <Eyebrow>Our services</Eyebrow>
        <h2 className="mt-4 text-4xl font-bold text-primary">More than concrete supply</h2>
        <p className="mt-5 max-w-3xl leading-relaxed text-muted-foreground">Alongside our concrete, Shree Rama Ready Mix Concrete offers the support a pour needs from start to finish, for sites within Mahabubnagar district and the nearby areas.</p>
        <div className="mt-10 divide-y divide-border border-y border-border">
          {services.map((s, i) => (
            <div key={s.title} className="grid gap-3 py-8 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-12">
              <div>
                <span className="font-display text-sm font-bold text-accent">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-1 text-2xl font-bold text-primary">{s.title}</h3>
                <span className="mt-3 block h-0.5 w-10 bg-accent" />
              </div>
              <p className="leading-relaxed text-muted-foreground">{s.text}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="container-x py-20">
        <div className="rounded-[2.5rem] border border-border bg-card p-10 shadow-soft md:p-14">
          <h2 className="text-3xl font-bold text-primary">Services with every order</h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-2">
            {extras.map((s) => <li key={s} className="flex items-center gap-3"><span className="grid size-7 shrink-0 place-items-center rounded-full bg-accent text-accent-foreground"><Check className="size-4" /></span>{s}</li>)}
          </ul>
        </div>
      </section>
      <CtaBand showProducts={false} />
    </>
  );
}
