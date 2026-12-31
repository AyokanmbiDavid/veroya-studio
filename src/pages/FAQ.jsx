
import { useState } from "react";
import { ChevronDown, HelpCircle, Mail, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import Container from "../components/common/Container";
import SectionHeading from "../components/common/SectionHeading";
import Reveal from "../components/effects/Reveal";

const faqGroups = [
  {
    title: "Products and templates",
    items: [
      {
        question: "What does Veyora Studio offer?",
        answer:
          "Veyora Studio focuses on premium website templates and reusable React source-code products. Each product is intended to provide a strong starting point for building a professional digital experience.",
      },
      {
        question: "Are the templates built with React?",
        answer:
          "Our planned template collection uses modern frontend technologies, including React and Tailwind CSS. The exact technology stack and requirements will be listed on each product page.",
      },
      {
        question: "Can I customize the templates?",
        answer:
          "The templates are intended to be customizable. You can adapt supported layouts, content, styling and components to suit your project, subject to the applicable product licence.",
      },
      {
        question: "Are all templates available now?",
        answer:
          "Not yet. Some items may be displayed as concepts or upcoming products. Availability is shown on each product page.",
      },
    ],
  },
  {
    title: "Purchasing and licensing",
    items: [
      {
        question: "How do I purchase a template?",
        answer:
          "When a product becomes available, its product page will provide the relevant purchase information and access instructions.",
      },
      {
        question: "Can I use a template for client projects?",
        answer:
          "Permitted usage depends on the licence attached to the specific product. Review the licensing information before using a template for personal, commercial or client work.",
      },
      {
        question: "Can I redistribute or resell the source code?",
        answer:
          "Do not redistribute, resell or publicly share purchased source code unless the applicable product licence explicitly permits it.",
      },
    ],
  },
  {
    title: "Support and enquiries",
    items: [
      {
        question: "How can I contact Veyora Studio?",
        answer:
          "You can reach us at ayokanmbid@gmail.com or use the contact page to submit an enquiry.",
      },
      {
        question: "Can I request a custom website?",
        answer:
          "You can contact the studio to discuss your requirements. Any custom project availability and scope will need to be discussed directly.",
      },
    ],
  },
];

function FAQItem({ item, open, onClick }) {
  return (
    <div className="border-b border-border last:border-0">
      <button
        type="button"
        onClick={onClick}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-5 py-5 text-left"
      >
        <span className="text-sm font-medium transition hover:text-gold">
          {item.question}
        </span>
        <span
          className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border border-border text-muted transition ${
            open ? "rotate-180 border-gold text-gold" : ""
          }`}
        >
          <ChevronDown size={16} />
        </span>
      </button>

      {open && (
        <div className="pb-5 pr-10">
          <p className="text-xs leading-7 text-muted">{item.answer}</p>
        </div>
      )}
    </div>
  );
}

export default function FAQ() {
  const [activeItem, setActiveItem] = useState("0-0");

  return (
    <>
      <section className="relative overflow-hidden border-b border-border py-20 sm:py-28">
        <div className="pointer-events-none absolute inset-0 bg-tech-grid opacity-30" />

        <Container className="relative">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/25 bg-gold/5 px-3 py-2 text-[10px] uppercase tracking-widest text-gold">
              <HelpCircle size={13} />
              Help centre
            </span>

            <h1 className="mt-7 max-w-4xl font-display text-5xl leading-[1.1] tracking-[-0.05em] sm:text-6xl lg:text-7xl">
              Questions?
              <br />
              <span className="gold-text italic">We've got answers.</span>
            </h1>

            <p className="mt-7 max-w-xl text-sm leading-8 text-muted">
              Find information about our products, templates, licensing and
              how to get in touch with the studio.
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="section-space">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.65fr_1.35fr]">
            <Reveal>
              <SectionHeading
                eyebrow="Frequently asked questions"
                title="Everything you"
                highlight="need to know."
                description="Browse the topics below to find useful information about Veyora Studio."
              />

              <div className="mt-8 rounded-2xl border border-gold/20 bg-gold/5 p-5">
                <Sparkles className="mb-4 text-gold" size={21} />
                <h3 className="font-display text-xl">
                  Still have questions?
                </h3>
                <p className="mt-3 text-xs leading-7 text-muted">
                  Send us a message and we'll be happy to hear from you.
                </p>
                <a
                  href="mailto:ayokanmbid@gmail.com"
                  className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-gold"
                >
                  <Mail size={14} />
                  Email the studio
                </a>
              </div>
            </Reveal>

            <div className="space-y-8">
              {faqGroups.map((group, groupIndex) => (
                <Reveal key={group.title} delay={groupIndex * 0.06}>
                  <div className="rounded-2xl border border-border bg-surface px-5 sm:px-7">
                    <h2 className="border-b border-border py-5 font-display text-xl">
                      {group.title}
                    </h2>

                    {group.items.map((item, itemIndex) => {
                      const key = `${groupIndex}-${itemIndex}`;

                      return (
                        <FAQItem
                          key={key}
                          item={item}
                          open={activeItem === key}
                          onClick={() =>
                            setActiveItem((current) =>
                              current === key ? "" : key
                            )
                          }
                        />
                      );
                    })}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="pb-20">
        <Container>
          <div className="rounded-2xl border border-border bg-surface-secondary/50 p-7 text-center">
            <h2 className="font-display text-2xl">Need more information?</h2>
            <p className="mt-3 text-xs text-muted">
              Visit our contact page to send a more detailed enquiry.
            </p>
            <Link
              to="/contact"
              className="mt-6 inline-flex items-center gap-2 text-xs font-semibold text-gold hover:text-gold-light"
            >
              Contact Veyora Studio
              <Mail size={14} />
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
