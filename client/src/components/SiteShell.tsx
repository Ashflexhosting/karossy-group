/** Global Exchange system component: shared Karossy Group navigation, footer and responsive action controls. */
/** Karossy Group shared shell: persistent navigation, contact pathways and a discreet design credit in the global footer. */
import { ArrowUpRight, ChevronRight, Menu, X } from "lucide-react";
import { Link, useLocation } from "wouter";
import { useEffect, useState, type ReactNode } from "react";
import { CONTACT } from "@/lib/contact";

const navItems = [
  { label: "Real Estate", href: "/real-estate" }, { label: "Properties", href: "/properties" },
  { label: "Karossy Foods", href: "/foods" }, { label: "About", href: "/about" },
  { label: "Insights", href: "/insights" }, { label: "Contact", href: "/contact" },
];

export function ExchangeMark() {
  return <Link href="/" className="brand-mark" aria-label="Karossy Group home"><img className="official-brand-logo" src="/manus-storage/karossy-group-official-logo_2e7cdcb0.webp" alt="Karossy Group Ltd — your peace is our goal" /></Link>;
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false); const [scrolled, setScrolled] = useState(false); const [location] = useLocation();
  useEffect(() => { const update = () => setScrolled(window.scrollY > 20); update(); window.addEventListener("scroll", update, { passive: true }); return () => window.removeEventListener("scroll", update); }, []);
  useEffect(() => setMenuOpen(false), [location]);
  useEffect(() => { document.body.classList.toggle("mobile-nav-open", menuOpen); return () => document.body.classList.remove("mobile-nav-open"); }, [menuOpen]);
  return <>
    <div className="announcement"><div className="shell announcement-inner"><span>Karossy Group Ltd</span><span className="announcement-rule" /><span>UK Real Estate + International Food Sourcing</span><a href={CONTACT.phoneHref} className="announcement-link">{CONTACT.phoneDisplay} <ArrowUpRight size={13} /></a></div></div>
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}><div className="shell header-inner"><ExchangeMark /><nav className="desktop-nav" aria-label="Primary navigation">{navItems.map((item) => <Link key={item.href} href={item.href} className={location === item.href ? "active" : ""}>{item.label}</Link>)}</nav><div className="header-actions"><Link href="/properties" className="text-action">Find a property</Link><Link href="/quote" className="button button-brass">Request a quote <ArrowUpRight size={15} /></Link></div><button className="menu-trigger" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen}>{menuOpen ? <X size={22} /> : <Menu size={22} />}</button></div></header>
    <div className={`mobile-menu ${menuOpen ? "open" : ""}`} aria-hidden={!menuOpen}><div className="mobile-menu-links">{navItems.map((item, index) => <Link key={item.href} href={item.href} style={{ transitionDelay: `${index * 35}ms` }}>{item.label}<ChevronRight size={18} /></Link>)}</div><div className="mobile-menu-actions"><Link href="/properties" className="button button-outline">Browse properties</Link><Link href="/quote" className="button button-brass">Request a quote <ArrowUpRight size={15} /></Link></div></div>
  </>;
}

function Footer() {
  return <footer className="site-footer"><div className="shell footer-top"><div className="footer-brand"><ExchangeMark /><p>Building value across property and international food supply, with considered support at every exchange.</p><div className="footer-direct"><a href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a><a href={CONTACT.emailHref}>{CONTACT.email}</a><span>{CONTACT.address}</span></div><Link href="/contact" className="footer-contact-link">Start a conversation <ArrowUpRight size={15} /></Link></div><div className="footer-links"><div><p className="footer-label">Real Estate</p><Link href="/properties">Property search</Link><Link href="/services/buy">Buy property</Link><Link href="/services/sell">Sell property</Link><Link href="/services/short-let">Short stays</Link><Link href="/services/invest">Property investment</Link></div><div><p className="footer-label">Karossy Foods</p><Link href="/catalogue">Product catalogue</Link><Link href="/foods#bulk">Wholesale & bulk supply</Link><Link href="/foods#private-label">Private label</Link><Link href="/foods#logistics">Export & logistics</Link><Link href="/quote">Request a food quote</Link></div><div><p className="footer-label">Group</p><Link href="/about">About Karossy Group</Link><Link href="/insights">Insights</Link><Link href="/contact">Contact</Link><a href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a><a href={CONTACT.emailHref}>{CONTACT.email}</a></div></div></div><div className="shell footer-bottom"><p>© {new Date().getFullYear()} Karossy Group Ltd. All rights reserved.</p><div><Link href="/legal/privacy">Privacy</Link><Link href="/legal/terms">Terms</Link><Link href="/legal/cookies">Cookies</Link></div><div className="footer-meta"><p className="launch-note">Published contact details are reflected on this site.</p><a className="design-credit" href="https://ashflexwebdesign.com/" target="_blank" rel="noopener noreferrer">Built by Ashflex <ArrowUpRight size={12} /></a></div></div></footer>;
}

function MobileActionBar() { return <div className="mobile-action-bar" aria-label="Quick contact actions"><a href={CONTACT.phoneHref}>Call us</a><a href={CONTACT.emailHref}>Email us</a><Link href="/quote" className="mobile-action-primary">Enquire</Link></div>; }
function ScrollToTop() {
  const [location] = useLocation();
  useEffect(() => { const frame = window.requestAnimationFrame(() => window.scrollTo({ top: 0, left: 0, behavior: "auto" })); return () => window.cancelAnimationFrame(frame); }, [location]);
  return null;
}
function ScrollReveal() {
  const [location] = useLocation();
  useEffect(() => { let observer: IntersectionObserver | undefined; const frame = window.requestAnimationFrame(() => { document.documentElement.classList.add("scroll-enhanced"); const sections = Array.from(document.querySelectorAll<HTMLElement>("main > section")); sections.forEach((section, index) => { section.classList.add("reveal-section"); section.style.setProperty("--reveal-delay", `${Math.min(index * 35, 175)}ms`); }); observer = new IntersectionObserver((entries) => { entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer?.unobserve(entry.target); } }); }, { threshold: 0.08, rootMargin: "0px 0px -8% 0px" }); sections.forEach((section) => observer?.observe(section)); }); return () => { window.cancelAnimationFrame(frame); observer?.disconnect(); }; }, [location]);
  return null;
}
export function PageFrame({ children }: { children: ReactNode }) { return <><ScrollToTop /><Header /><ScrollReveal /><main>{children}</main><Footer /><MobileActionBar /></>; }
export function Eyebrow({ children, tone = "brass" }: { children: ReactNode; tone?: "brass" | "estate" | "foods" }) { return <p className={`eyebrow eyebrow-${tone}`}><span />{children}</p>; }
export function PageIntro({ label, title, intro, tone = "brass", children }: { label: string; title: string; intro: string; tone?: "brass" | "estate" | "foods"; children?: ReactNode }) { return <section className={`page-intro page-intro-${tone}`}><div className="shell page-intro-grid"><div><Eyebrow tone={tone}>{label}</Eyebrow><h1>{title}</h1></div><div className="page-intro-copy"><p>{intro}</p>{children}</div></div></section>; }
export function SectionHeading({ label, title, copy, tone = "brass", action }: { label: string; title: string; copy?: string; tone?: "brass" | "estate" | "foods"; action?: ReactNode }) { return <div className="section-heading"><div><Eyebrow tone={tone}>{label}</Eyebrow><h2>{title}</h2>{copy && <p>{copy}</p>}</div>{action}</div>; }
export function ArrowLink({ href, children }: { href: string; children: ReactNode }) { return <Link href={href} className="arrow-link">{children}<ArrowUpRight size={16} /></Link>; }
