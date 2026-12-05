import { createFileRoute } from "@tanstack/react-router";
import fleet from "@/assets/fleet_light.jpg";
import hero from "@/assets/hero.jpg";
import { PageHero, Eyebrow } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";
import { listDetail, pageHead } from "@/lib/site";

export const Route = createFileRoute("/about")({
  staticData: { sitemap: true },
  head: () => pageHead("About Us", "Learn about Shree Rama Ready Mix Concrete — our plant in Mahabubnagar District, Telangana, our quality process, mission and values.", "/about", {
    // Described for search engines; nothing here is shown to visitors.
    details: [listDetail("good-to-know", "About Shree Rama Ready Mix Concrete", facts.map(([name, ...text]) => ({ name, description: text.join(" ") })))],
    photos: [
      { src: fleet, caption: "Shree Rama concrete mixer fleet at the batching plant" },
      { src: hero, caption: "Shree Rama batching plant and mixer truck" },
    ],
  }),
  component: About,
});

const facts = [
  [
    "What we supply",
    "We supply ready-mix concrete in standard grades from M10 to M40, along with customised grades made to your engineer's specification. Each grade is batched by weight at our plant, so the mix that reaches your site is the mix that was agreed.",
    "Alongside the concrete itself we offer concrete pumping, dispatch services and mix consultation, so a single company can take care of the whole pour.",
  ],
  [
    "Where we deliver",
    "All of our services are available to sites within Mahabubnagar district and the nearby areas. Fresh concrete has to be placed soon after it is mixed, so we keep to a distance we can serve properly rather than promising deliveries we cannot make on time.",
  ],
  [
    "How we control quality",
    "Cement, sand, aggregates, water and admixtures are checked before they are used, and every batch is weighed and recorded. Fresh concrete is checked for workability before it leaves, and test cubes can be taken so that strength can be confirmed later.",
  ],
  [
    "How an order works",
    "Tell us the grade, the quantity, where your site is and when you plan to pour. We confirm the mix and the delivery schedule with you, send the trucks in the order the pour needs, and stay in touch with your site until the last load is placed.",
  ],
  [
    "Who we work with",
    "We supply individual house builders, contractors, developers and infrastructure projects. A small slab and a large foundation get the same care, because both depend on concrete that arrives right and on time.",
  ],
] as const;

function About() {
  return (
    <>
      <PageHero eyebrow="About Us" title="Building stronger foundations, together." text="A ready-mix concrete company focused on consistent quality, careful planning and dependable delivery." image={fleet} />
      <section className="container-x grid items-center gap-14 py-20 lg:grid-cols-2">
        <div>
          <Eyebrow>Who we are</Eyebrow>
          <h2 className="mt-4 text-4xl font-bold text-primary">Shree Rama Ready Mix Concrete</h2>
          <p className="mt-5 leading-relaxed text-muted-foreground">Shree Rama Ready Mix Concrete supplies engineered concrete for residential, commercial and infrastructure work. Our batching plant combines accurate weighing systems, quality raw materials and trained operators so that the concrete arriving on your site matches the mix design you approved.</p>
          <p className="mt-4 leading-relaxed text-muted-foreground">Ready-mix removes the uncertainty of site mixing — no storage of cement and aggregates, less labour, less wastage and a stronger, more uniform structure.</p>
        </div>
        <img src={hero} alt="Shree Rama batching plant and mixer truck" loading="lazy" className="aspect-[4/3] w-full rounded-[2.5rem] object-cover shadow-lift" />
      </section>
      <section className="container-x">
        <div className="grid gap-10 border-y border-border py-10 md:grid-cols-2 md:gap-16">
          <article>
            <h2 className="text-2xl font-bold text-primary">Our Mission</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">Our mission is to supply consistent, high-quality ready-mix concrete through careful material selection, accurate batching and dependable delivery. By working closely with customers and their site teams, we aim to support well-planned pours and help build safe, durable structures, from individual homes to commercial and infrastructure projects.</p>
          </article>
          <article>
            <h2 className="text-2xl font-bold text-primary">Our Vision</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">Our vision is to be a trusted ready-mix concrete partner in Mahabubnagar District and nearby areas, recognised for product quality, responsible service and lasting customer relationships. We aim to earn that trust through clear communication, practical technical guidance and a continued focus on reliable supply.</p>
          </article>
        </div>
      </section>
      <section className="container-x grid gap-12 py-20 lg:grid-cols-[0.8fr_1.2fr]">
        <div><Eyebrow>Our values</Eyebrow><h2 className="mt-4 text-4xl font-bold text-primary">What we stand for</h2></div>
        <div className="space-y-5 leading-relaxed text-muted-foreground">
          <p><strong className="text-primary">Quality first.</strong> Every batch is controlled, tested and recorded, because the strength of a building begins with the strength of its concrete.</p>
          <p><strong className="text-primary">Integrity.</strong> Honest quantities, correct grades and transparent billing — our customers always know exactly what they are getting.</p>
          <p><strong className="text-primary">Partnership and responsibility.</strong> We plan alongside contractors rather than simply delivering to them, and we produce responsibly with dust control and reduced site waste. These values have helped us complete many projects and earn lasting trust.</p>
        </div>
      </section>
      <section className="border-y border-border py-20">
        <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Eyebrow>Good to know</Eyebrow>
            <h2 className="mt-4 text-4xl font-bold leading-tight text-primary">How we work, and what you can expect from us.</h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">The important things about our company, in plain words, so you know exactly who is supplying your concrete.</p>
          </div>
          <div className="divide-y divide-border">
            {facts.map(([title, ...paras], i) => (
              <article key={title} className="py-9 first:pt-0 last:pb-0">
                <p className="font-display text-sm font-semibold tracking-[0.2em] text-accent">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-2 text-[clamp(1.5rem,3vw,1.875rem)] font-bold tracking-tight text-primary">{title}</h3>
                <span className="mt-4 block h-0.5 w-12 bg-accent" />
                {paras.map((t) => (
                  <p key={t} className="mt-4 leading-[1.75] text-muted-foreground">{t}</p>
                ))}
              </article>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
