import { createFileRoute } from "@tanstack/react-router";
import pour from "@/assets/pour.jpg";
import slab from "@/assets/slab.jpg";
import pumpFrame from "@/assets/pump_frame.jpg";
import industrialFloor from "@/assets/industrial_floor.jpg";
import concreteRoad from "@/assets/concrete_road.jpg";
import truckDischarge from "@/assets/truck_discharge.jpg";
import { PageHero, Eyebrow } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";
import { listDetail, pageHead, siteUrl, stepsDetail } from "@/lib/site";

export const Route = createFileRoute("/projects")({
  staticData: { sitemap: true },
  head: () => pageHead("Projects & Gallery", "The kinds of work Shree Rama Ready Mix Concrete supplies: homes, commercial buildings, multi-storey frames, industrial floors and concrete roads in Mahabubnagar District and nearby areas.", "/projects", {
    // Described for search engines; nothing here is shown to visitors.
    details: [
      {
        key: "work-we-supply",
        node: {
          "@type": "ItemList",
          name: "The work we supply, sector by sector",
          numberOfItems: sectors.length,
          itemListElement: sectors.map((sector, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: `${sector.c}: ${sector.t}`,
            description: `${sector.d} Typical grades: ${sector.g}.`,
            image: `${siteUrl}${sector.img}`,
          })),
        },
      },
      stepsDetail("how-we-support-a-pour", "How we support a pour", steps.map(({ t, d }) => ({ name: t, description: d }))),
    ],
    photos: sectors.map((sector) => ({ src: sector.img, caption: sector.t })),
  }),
  component: Projects,
});

const sectors = [
  { img: pour, c: "Residential", t: "Homes and apartment blocks", d: "Footings, columns, beams and roof slabs for individual houses and apartment buildings, delivered in step with your crew.", g: "M20 – M25" },
  { img: slab, c: "Commercial", t: "Commercial floor slabs", d: "Large slab pours for shops, offices and complexes, supplied truck after truck so the slab sets as one piece.", g: "M25 – M35" },
  { img: pumpFrame, c: "Multi-storey", t: "Building frames and upper floors", d: "Pumped concrete placed directly on upper floors, with the pour kept continuous from the first truck to the last.", g: "M25 – M40" },
  { img: industrialFloor, c: "Industrial", t: "Warehouses and factory floors", d: "Dense, even mixes for heavily loaded floors, sheds and machine foundations that need a level, hard-wearing finish.", g: "M30 – M35" },
  { img: concreteRoad, c: "Infrastructure", t: "Concrete roads and pavements", d: "Consistent mixes for roads, pavements, drains and public works, with deliveries planned along the length of the job.", g: "M30 – M40" },
  { img: truckDischarge, c: "On site", t: "Delivery and pumping", d: "Our transit mixers and pumps work together on site, so concrete is placed fresh and exactly where it is needed.", g: "All grades" },
];

const steps = [
  { t: "Mix planning", d: "We study your structure and schedule, then recommend the right grade and mix before you order." },
  { t: "Scheduled dispatch", d: "Trucks leave the plant in the right order and at the right gap, so your crew is never left waiting." },
  { t: "Pumping and placement", d: "Our pumps place concrete on upper floors, deep foundations and hard-to-reach corners of the site." },
  { t: "Testing and reports", d: "Every batch is checked at the plant, and test reports are shared whenever you need them." },
];

function Projects() {
  return (
    <>
      <PageHero eyebrow="Projects" title="Concrete behind projects of every size." text="From a single house slab to roads and multi-storey frames, we plan and supply concrete for every kind of site in and around Mahabubnagar." image={pumpFrame} />

      <section className="container-x py-14 md:py-20">
        <div className="grid gap-5 lg:grid-cols-2 lg:items-end lg:gap-16">
          <div>
            <Eyebrow>Where our concrete goes</Eyebrow>
            <h2 className="mt-4 text-2xl font-bold leading-snug text-primary md:text-3xl">The work we supply, sector by sector.</h2>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground md:text-base">Each kind of structure asks for a different grade, a different delivery rhythm and a different way of placing the concrete. These are the applications we supply most often.</p>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {sectors.map((s) => (
            <article key={s.t} className="flex flex-col overflow-hidden rounded-lg border border-border bg-card">
              <img src={s.img} alt={s.t} loading="lazy" width={1200} height={900} className="aspect-[4/3] w-full object-cover" />
              <div className="flex flex-1 flex-col p-5 md:p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">{s.c}</p>
                <h3 className="mt-2 font-display text-lg font-bold text-primary">{s.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.d}</p>
                <p className="mt-auto pt-5 text-sm text-muted-foreground"><span className="block border-t border-border pt-4">Typical grades: <span className="font-semibold text-primary">{s.g}</span></span></p>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-6 text-xs text-muted-foreground">Photographs are representative of the applications we supply.</p>
      </section>

      <section className="border-y border-border bg-card py-14 md:py-20">
        <div className="container-x">
          <Eyebrow>How we support every project</Eyebrow>
          <h2 className="mt-4 text-2xl font-bold leading-snug text-primary md:text-3xl">The same care on every pour.</h2>
          <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.t} className="border-t-2 border-accent pt-4">
                <p className="text-xs font-semibold tracking-[0.16em] text-muted-foreground">0{i + 1}</p>
                <h3 className="mt-2 font-display text-lg font-bold text-primary">{s.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand showProducts={false} flush />
    </>
  );
}
