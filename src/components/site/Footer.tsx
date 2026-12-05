import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import logo from "@/assets/shree-rama-footer-logo.png";
import { baseLocation, contact, locationUrl, mailHref, navigation, telHref } from "@/lib/site";

export function Footer() {
  return (
    <footer className="curve-top relative -mt-12 bg-primary text-primary-foreground">
      <div className="container-x grid gap-10 pb-10 pt-20 md:grid-cols-[1.3fr_1fr_1fr_1.2fr] md:gap-12">
        <div>
          <img src={logo} alt="Shree Rama Ready Mix Concrete" width={1536} height={549} className="logo-3d h-20 w-auto" loading="lazy" />
          <p className="mt-6 max-w-xs text-sm leading-relaxed opacity-80">
            Quality ready-mix concrete, engineered mixes and dependable delivery for homes, businesses and infrastructure. Based in {baseLocation}, we serve sites across the district and the nearby areas.
          </p>
        </div>
        <div>
          <h3 className="footer-h">Company</h3>
          <ul className="mt-5 grid gap-3 text-sm">
            {navigation.map((n) => <li key={n.to}><Link to={n.to} className="opacity-80 hover:text-accent hover:opacity-100">{n.label}</Link></li>)}
          </ul>
        </div>
        <div>
          <h3 className="footer-h">Products &amp; Services</h3>
          <ul className="mt-5 grid gap-3 text-sm opacity-80">
            <li>Standard grades M10 – M25</li><li>High strength M30 – M40</li><li>Customised grades</li><li>Concrete pumping</li><li>Dispatch services</li><li>Mix consultation</li>
          </ul>
        </div>
        <div>
          <h3 className="footer-h">Get in touch</h3>
          <ul className="mt-5 grid gap-4 text-sm">
            {contact.phones.map((p) => (
              <li key={p}><a href={telHref(p)} className="flex gap-3 hover:text-accent"><Phone className="size-4 shrink-0 text-accent" />{p}</a></li>
            ))}
            <li><a href={mailHref} className="flex gap-3 break-all hover:text-accent"><Mail className="size-4 shrink-0 text-accent" />{contact.email}</a></li>
            <li><a href={locationUrl} target="_blank" rel="noopener noreferrer" className="flex gap-3 hover:text-accent"><MapPin className="size-4 shrink-0 text-accent" />View plant on Google Maps <ArrowUpRight className="size-4" /></a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10">
        <div className="container-x flex flex-wrap justify-between gap-3 py-6 text-xs opacity-70">
          <span>GSTIN: {contact.gst}</span>
          <span>© {new Date().getFullYear()} Shree Rama Ready Mix Concrete. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}
