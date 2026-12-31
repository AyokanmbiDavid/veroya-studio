
import { useState } from "react";
import toast from "react-hot-toast";
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
  Send,
  Sparkles,
} from "lucide-react";
import Container from "../components/common/Container";
import SectionHeading from "../components/common/SectionHeading";
import Reveal from "../components/effects/Reveal";
import Button from "../components/common/Button";

const initialForm = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const socialLinks = [
  {
    label: "Email",
    value: "ayokanmbid@gmail.com",
    href: "mailto:ayokanmbid@gmail.com",
    icon: Mail,
  },
  {
    label: "WhatsApp",
    value: "+234 902 457 2602",
    href: "https://wa.me/2349024572602",
    icon: MessageCircle,
  },
  {
    label: "GitHub",
    value: "github.com/AyokanmbiDavid",
    href: "https://github.com/AyokanmbiDavid",
    icon: Github,
  },
  {
    label: "LinkedIn",
    value: "David Ayokanmbi",
    href: "https://www.linkedin.com/in/david-ayokanmbi-3b7633313",
    icon: Linkedin,
  },
];

export default function Contact() {
  const [form, setForm] = useState(initialForm);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      toast.error("Please complete all required fields.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      toast.error("Please enter a valid email address.");
      return;
    }

    const subject = encodeURIComponent(
      form.subject.trim() || "Website enquiry"
    );

    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );

    window.location.href =
      `mailto:ayokanmbid@gmail.com?subject=${subject}&body=${body}`;

    toast.success("Opening your email application.");
  };

  return (
    <>
      <section className="relative overflow-hidden border-b border-border py-20 sm:py-28">
        <div className="pointer-events-none absolute inset-0 bg-tech-grid opacity-30" />
        <div className="pointer-events-none absolute right-0 top-0 h-72 w-72 rounded-full bg-gold/10 blur-[110px]" />

        <Container className="relative">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/25 bg-gold/5 px-3 py-2 text-[10px] uppercase tracking-widest text-gold">
              <Sparkles size={13} />
              Let's connect
            </span>

            <h1 className="mt-7 max-w-4xl font-display text-5xl leading-[1.1] tracking-[-0.05em] sm:text-6xl lg:text-7xl">
              Have something
              <br />
              <span className="gold-text italic">in mind?</span>
            </h1>

            <p className="mt-7 max-w-xl text-sm leading-8 text-muted sm:text-base">
              Have a project idea, a question or simply want to connect?
              Reach out and let's start a conversation.
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="section-space">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr]">
            <div>
              <Reveal>
                <SectionHeading
                  eyebrow="Connect with the studio"
                  title="Let's start a"
                  highlight="conversation."
                  description="You can reach out directly through any of our contact channels or send an enquiry using the form."
                />
              </Reveal>

              <div className="mt-8 space-y-3">
                {socialLinks.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <Reveal key={item.label} delay={index * 0.06}>
                      <a
                        href={item.href}
                        target={item.href.startsWith("mailto:") ? undefined : "_blank"}
                        rel={item.href.startsWith("mailto:") ? undefined : "noreferrer"}
                        className="group flex items-center gap-4 rounded-2xl border border-border bg-surface p-5 transition hover:border-gold/40"
                      >
                        <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gold/10 text-gold">
                          <Icon size={19} />
                        </div>

                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-semibold">
                            {item.label}
                          </p>
                          <p className="mt-1 truncate text-xs text-muted">
                            {item.value}
                          </p>
                        </div>

                        <ArrowUpRight
                          size={16}
                          className="text-muted transition group-hover:text-gold"
                        />
                      </a>
                    </Reveal>
                  );
                })}
              </div>

              <Reveal delay={0.25}>
                <div className="mt-4 rounded-2xl border border-gold/20 bg-gold/5 p-5">
                  <div className="flex items-center gap-2 text-gold">
                    <MessageCircle size={17} />
                    <span className="text-xs font-semibold">
                      Prefer WhatsApp?
                    </span>
                  </div>

                  <p className="mt-3 text-xs leading-7 text-muted">
                    Chat directly with Veyora Studio on WhatsApp for enquiries
                    and project discussions.
                  </p>

                  <a
                    href="https://wa.me/2349024572602"
                    target="_blank"
                    rel="noreferrer"
                    className="mt-5 inline-flex items-center gap-2 rounded-full bg-gold px-5 py-3 text-xs font-semibold text-[#17191D] transition hover:bg-gold-light"
                  >
                    Chat on WhatsApp
                    <ArrowUpRight size={15} />
                  </a>
                </div>
              </Reveal>
            </div>

            <Reveal direction="left">
              <form
                onSubmit={handleSubmit}
                className="rounded-2xl border border-border bg-surface p-5 sm:p-8"
              >
                <div className="mb-7 flex items-center justify-between">
                  <div>
                    <p className="text-[9px] uppercase tracking-[0.2em] text-gold">
                      Contact form
                    </p>
                    <h2 className="mt-2 font-display text-2xl">
                      Send an enquiry
                    </h2>
                  </div>

                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-surface-secondary text-gold">
                    <Send size={19} />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-2 block text-xs font-medium"
                    >
                      Your name *
                    </label>

                    <input
                      id="contact-name"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      autoComplete="name"
                      placeholder="Enter your name"
                      required
                      className="w-full rounded-xl border border-border bg-surface-secondary/60 px-4 py-3 text-sm outline-none transition placeholder:text-muted/60 focus:border-gold"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-2 block text-xs font-medium"
                    >
                      Email address *
                    </label>

                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      autoComplete="email"
                      placeholder="you@example.com"
                      required
                      className="w-full rounded-xl border border-border bg-surface-secondary/60 px-4 py-3 text-sm outline-none transition placeholder:text-muted/60 focus:border-gold"
                    />
                  </div>
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="contact-subject"
                    className="mb-2 block text-xs font-medium"
                  >
                    Subject
                  </label>

                  <input
                    id="contact-subject"
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="What is your enquiry about?"
                    className="w-full rounded-xl border border-border bg-surface-secondary/60 px-4 py-3 text-sm outline-none transition placeholder:text-muted/60 focus:border-gold"
                  />
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="contact-message"
                    className="mb-2 block text-xs font-medium"
                  >
                    Your message *
                  </label>

                  <textarea
                    id="contact-message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us about your idea..."
                    rows={6}
                    required
                    className="w-full resize-y rounded-xl border border-border bg-surface-secondary/60 px-4 py-3 text-sm outline-none transition placeholder:text-muted/60 focus:border-gold"
                  />
                </div>

                <div className="mt-6">
                  <Button
                    type="submit"
                    fullWidth
                    iconRight={ArrowUpRight}
                  >
                    Continue with email
                  </Button>
                </div>

                <p className="mt-4 text-center text-[10px] leading-5 text-muted">
                  Your email application will open with your enquiry
                  prepared for Veyora Studio.
                </p>
              </form>
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
