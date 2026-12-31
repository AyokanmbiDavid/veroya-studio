
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Sparkles,
} from "lucide-react";
import Container from "../common/Container";
import ThemeToggle from "../common/ThemeToggle";

const footerGroups = [
  {
    title: "Explore",
    links: [
      { label: "Home", to: "/" },
      { label: "Shop", to: "/shop" },
      { label: "Projects", to: "/projects" },
      { label: "Journal", to: "/journal" },
    ],
  },
  {
    title: "Studio",
    links: [
      { label: "About", to: "/about" },
      { label: "Tools", to: "/tools" },
      { label: "Contact", to: "/contact" },
      { label: "FAQs", to: "/faq" },
    ],
  },
  {
    title: "Information",
    links: [
      { label: "Licensing", to: "/licensing" },
      { label: "Privacy policy", to: "/privacy" },
      { label: "Terms", to: "/terms" },
    ],
  },
];

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/AyokanmbiDavid",
    icon: Github,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/david-ayokanmbi-3b7633313",
    icon: Linkedin,
  },
  {
    label: "Email",
    href: "mailto:ayokanmbid@gmail.com",
    icon: Mail,
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-border bg-surface-secondary/40">
      <Container className="py-12 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <Link to="/" className="inline-flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl border border-gold/25 bg-gold/10 font-display text-lg text-gold">
                V.
              </span>
              <span>
                <span className="block font-display text-lg leading-none">
                  Veyora Studio
                </span>
                <span className="mt-1 block text-[9px] uppercase tracking-[0.18em] text-muted">
                  Digital creative studio
                </span>
              </span>
            </Link>

            <p className="mt-5 max-w-xs text-xs leading-7 text-muted">
              Crafting digital experiences through thoughtful design,
              creative direction and modern development.
            </p>

            <a
              href="mailto:ayokanmbid@gmail.com"
              className="mt-5 inline-flex items-center gap-2 text-xs font-medium text-gold hover:text-gold-light"
            >
              ayokanmbid@gmail.com
              <ArrowUpRight size={13} />
            </a>

            <div className="mt-6 flex items-center gap-2">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target={social.href.startsWith("mailto:") ? undefined : "_blank"}
                    rel={social.href.startsWith("mailto:") ? undefined : "noreferrer"}
                    aria-label={social.label}
                    title={social.label}
                    className="grid h-9 w-9 place-items-center rounded-xl border border-border bg-surface text-muted transition hover:border-gold/40 hover:text-gold"
                  >
                    <Icon size={15} />
                  </a>
                );
              })}
            </div>
          </div>

          {footerGroups.map((group) => (
            <div key={group.title}>
              <h3 className="mb-5 text-[10px] font-semibold uppercase tracking-[0.18em] text-gold">
                {group.title}
              </h3>

              <ul className="space-y-3">
                {group.links.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-xs text-muted transition hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-5 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[10px] text-muted">
            © {new Date().getFullYear()} Veyora Studio. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-2 text-[9px] text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Creative workspace
            </span>
            <ThemeToggle compact />
          </div>
        </div>
      </Container>
    </footer>
  );
}
