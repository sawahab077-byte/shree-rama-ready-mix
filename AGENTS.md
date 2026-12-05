<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- Shared header/footer live in src/components/site and wrap <Outlet /> in __root.tsx — one layout for all pages.
- The mobile side menu is rendered outside <header>: the header's backdrop-blur would otherwise trap the fixed drawer inside it.
- Site-wide content (nav, contact details, grades) lives in src/lib/site.ts so pages stay in sync; phone and email links are built with telHref/mailHref there so every number is tap-to-call.
- Buttons use the btn/btn-* utilities in src/styles.css for one consistent style (softly rounded rectangle, flat, no glow or lift) — restyle there, not per page.
- The home hero follows the owner's reference design: on lg+ the photo sits on the right clipped with a slanted edge (clip-path) beside the text; below lg the close-up version of the same scene (mixer_truck_silos.webp) shows uncropped (object-contain, natural aspect) under the text, because the owner wants a large, full photo on phones; lg+ uses the zoomed-out mixer_truck_silos_wide.webp so the slanted edge never cuts the lead truck's lettering. On phones the photo's top edge dissolves into the hero background (hero-blend mask, pulled up under the text) because the owner does not want it to look like a box. No dark shadows.
- Headings use the --font-display token and body --font-sans (src/styles.css, loaded in __root.tsx) — change typefaces there only.
- Images and logos are real files in src/assets imported directly (no .asset.json CDN pointers), because the owner wants every image stored in the GitHub code.
- The footer uses its own dark-background logo file (the header logo with its dark lettering turned white) with the logo-3d utility; the header logo stays the original with no effects, because the owner wants depth only on the dark footer.
- The moving truck band (src/components/site/TruckBand.tsx) is small, above "About ready-mix concrete"; home How we work is pure white with no backdrop, while Services and Testimonials keep PhotoBackdrop; inline SVG uses the truck-* utilities with a reduced-motion still — no video or JS timers.
- Mix-design figures and supply terms shown with the quote details live in src/lib/site.ts (mixDesign, supplyTerms); no prices or rates are published, because the owner wants them kept off the site.
- The hero background (--gradient-hero in src/styles.css) is white fading to light sky blue that flows into the photo sky, because the owner found plain grey dull and rejected a yellow/warm tint; keep it light, never dark.
- The hero carries no decorative shapes or patterns beside the heading on phones (only the gradient), because the owner rejected circles, dots and lines there and wants it simple and professional.
- The home "Ready to start your project?" box and the Visit our plant box are light (bg-sky-soft in src/styles.css) with compact text; the home one is a full-width band, not a rounded box, with a small btn-sm quote button and an arrow after the Google Maps link, as the owner asked; contact details there are plain contact-line text links with small icons, not boxed buttons, because the owner rejected the dark box and large button rows.
- No scroll-reveal animations (reveal-up removed at the owner's request); alternate white sections with light sky-tinted bands (bg-sky-soft) — the owner wants professional, uncrowded colour, not all-white; the home Completed projects section stays plain white (bg-card) with simple bordered photo cards, no tint or hover zoom.
- The home hero photos are warmed in the background from __root.tsx on every page and carry no fade-in animation, because the owner saw the photo arrive late when returning to Home; keep the phone photo file small (about 1200px wide).
- The footer keeps its curved top (curve-top) and is pulled up 3rem (-mt-12) over the last section, which carries 3rem extra bottom padding, because the owner wants the curve but no empty strip above it; a flat-topped footer was rejected. The home Get in touch band and CtaBand are light full-width bands with TouchBackdrop (skyline photo under the light touch-wash), because the owner wants colour with a background image there but not a dark box.
- Contact page details are compact text rows (small uppercase label, base/lg value with a small icon), not large type or buttons, because the owner asked for them smaller and more formal.
- SEO in site.ts; leaf-only pageHead prevents identity conflicts.
- The two photos beside the home Company introduction (intro_plant.jpg, intro_pour.jpg) and the Contact Us top photo (fleet_light.jpg) are their own files, so restyling them never changes the other pages that use pour.jpg, lab.jpg or fleet.jpg.
- Photos in src/assets are kept at most about 1400px wide (JPEG ~80 quality) and the logo PNGs about 768px wide, because the owner wants every page to open fast on every device; resize new images before adding them.
- Get in touch bands have no WhatsApp button (FAB keeps it); About Good to know + Products mix/services boxes use bg-paper-soft (owner).
- Contact business card (business_card.jpg) stays full size, exempt from the 1400px rule, so downloads are HD.
