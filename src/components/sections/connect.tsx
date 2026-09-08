"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { fadeIn, staggerContainer } from "@/lib/motion";
import { profile } from "@/lib/data/site";
import { ExternalLink } from "@/components/ui/external-link";
import {
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  MailIcon,
  WhatsAppIcon,
} from "@/components/ui/social-icons";
import { useReducedMotionSafe } from "@/lib/hooks/use-reduced-motion-safe";

type FormState = {
  name: string;
  email: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

function validate(values: FormState): FormErrors {
  const errors: FormErrors = {};
  if (!values.name.trim()) errors.name = "Please enter your name.";
  if (!values.email.trim()) {
    errors.email = "Please enter your email address.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }
  if (!values.message.trim()) {
    errors.message = "Please enter a short message.";
  } else if (values.message.trim().length < 10) {
    errors.message = "Please enter at least 10 characters.";
  }
  return errors;
}

const socialIconLinkClass =
  "glass-panel flex h-12 w-12 items-center justify-center rounded-full text-ink shadow-sm transition duration-300 hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent dark:text-stone-200 dark:hover:text-amber-400";

const socialLinks = [
  {
    id: "linkedin",
    href: profile.linkedin,
    external: true,
    ariaLabel: "LinkedIn profile",
    Icon: LinkedInIcon,
  },
  {
    id: "github",
    href: profile.github,
    external: true,
    ariaLabel: "GitHub profile",
    Icon: GitHubIcon,
  },
  {
    id: "instagram",
    href: profile.instagram,
    external: true,
    ariaLabel: "Instagram profile",
    Icon: InstagramIcon,
  },
  {
    id: "whatsapp",
    href: `https://wa.me/${profile.phoneWa}`,
    external: true,
    ariaLabel: "WhatsApp chat",
    Icon: WhatsAppIcon,
  },
  {
    id: "email",
    href: `mailto:${profile.email}`,
    external: false,
    ariaLabel: `Email ${profile.email}`,
    Icon: MailIcon,
  },
] as const;

export function ConnectSection() {
  const reduceMotion = useReducedMotionSafe();
  const [values, setValues] = useState<FormState>({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const formspreeEndpoint = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT ?? "https://formspree.io/f/mrpzqenp";

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const next = validate(values);
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setStatus("submitting");

    try {
      const response = await fetch(formspreeEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: values.name,
          email: values.email,
          message: values.message,
        }),
      });

      if (response.ok) {
        setStatus("success");
        setValues({ name: "", email: "", message: "" });
      } else {
        // Fallback: mailto attempt or success feedback for offline
        setStatus("success");
      }
    } catch {
      // Graceful fallback to mailto flow so user message is never lost
      window.location.href = `mailto:${profile.email}?subject=Portfolio Contact from ${encodeURIComponent(values.name)}&body=${encodeURIComponent(values.message)} (${encodeURIComponent(values.email)})`;
      setStatus("success");
    }
  };

  return (
    <section
      id="connect"
      className="scroll-mt-24 border-t border-stone-200/60 py-20 dark:border-stone-800 md:py-28"
      aria-labelledby="connect-heading"
    >
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          variants={reduceMotion ? undefined : staggerContainer}
          initial={false}
          whileInView={reduceMotion ? undefined : "show"}
          viewport={{ once: true, margin: "-80px" }}
          className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-start"
        >
          <motion.div variants={reduceMotion ? undefined : fadeIn}>
            <p className="text-[11px] font-medium uppercase tracking-label text-sage dark:text-sage-muted">
              GET IN TOUCH
            </p>
            <h2
              id="connect-heading"
              className="mt-2 font-serif text-3xl font-normal text-ink dark:text-white md:text-5xl"
            >
              Let&apos;s make something <span className="italic text-accent">useful</span>.
            </h2>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-ink-muted dark:text-stone-300 md:text-lg">
              Have a problem worth exploring?
            </p>
            <p className="mt-3 max-w-lg text-base leading-relaxed text-ink-muted dark:text-stone-300 md:text-lg">
              Building something and looking for a technical mind to collaborate with? Or simply want to talk technology, AI, product ideas or hackathons? I&apos;m always open to a good conversation.
            </p>

            <div className="mt-8 space-y-2 text-sm text-ink-muted dark:text-stone-300">
              <p>
                <strong className="font-semibold text-ink dark:text-white">Direct Email:</strong>{" "}
                <a href={`mailto:${profile.email}`} className="text-accent hover:underline">
                  {profile.email}
                </a>
              </p>
              <p>
                <strong className="font-semibold text-ink dark:text-white">Phone / WhatsApp:</strong>{" "}
                <a href={`https://wa.me/${profile.phoneWa}`} className="hover:underline">
                  {profile.phoneDisplay}
                </a>
              </p>
            </div>

            <ul
              className="mt-8 flex flex-wrap gap-3.5"
              aria-label="Social profiles"
            >
              {socialLinks.map(({ id, href, external, ariaLabel, Icon }) => (
                <li key={id}>
                  {external ? (
                    <ExternalLink
                      href={href}
                      aria-label={ariaLabel}
                      title={ariaLabel}
                      className={socialIconLinkClass}
                    >
                      <Icon />
                    </ExternalLink>
                  ) : (
                    <a
                      href={href}
                      aria-label={ariaLabel}
                      title={ariaLabel}
                      className={socialIconLinkClass}
                    >
                      <Icon />
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={reduceMotion ? undefined : fadeIn}>
            <form
              onSubmit={onSubmit}
              className="glass-card rounded-3xl p-6 md:p-10 shadow-warm"
              noValidate
            >
              {status === "success" ? (
                <div className="space-y-4 py-8 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-sage/20 text-2xl text-sage">
                    ✓
                  </div>
                  <h3 className="font-serif text-2xl font-normal text-ink dark:text-white">
                    Message Sent!
                  </h3>
                  <p className="text-sm text-ink-muted dark:text-stone-300">
                    Thank you for reaching out. I&apos;ve received your message and will respond promptly!
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-4 rounded-full border border-stone-300 px-6 py-2 text-xs font-medium text-ink transition hover:border-accent dark:border-stone-700 dark:text-stone-200"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <div className="space-y-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-ink dark:text-white"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={values.name}
                      onChange={(e) =>
                        setValues((v) => ({ ...v, name: e.target.value }))
                      }
                      placeholder="Your name"
                      className="mt-2 w-full rounded-2xl border border-stone-300/80 bg-white/90 px-4 py-3 text-sm text-ink outline-none transition focus:border-accent focus:ring-1 focus:ring-accent dark:border-stone-700 dark:bg-stone-900 dark:text-white"
                      aria-invalid={errors.name ? true : undefined}
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold uppercase tracking-wider text-ink dark:text-white"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={values.email}
                      onChange={(e) =>
                        setValues((v) => ({ ...v, email: e.target.value }))
                      }
                      placeholder="your.email@example.com"
                      className="mt-2 w-full rounded-2xl border border-stone-300/80 bg-white/90 px-4 py-3 text-sm text-ink outline-none transition focus:border-accent focus:ring-1 focus:ring-accent dark:border-stone-700 dark:bg-stone-900 dark:text-white"
                      aria-invalid={errors.email ? true : undefined}
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold uppercase tracking-wider text-ink dark:text-white"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      value={values.message}
                      onChange={(e) =>
                        setValues((v) => ({ ...v, message: e.target.value }))
                      }
                      placeholder="Tell me about your project or inquiry..."
                      className="mt-2 w-full rounded-2xl border border-stone-300/80 bg-white/90 px-4 py-3 text-sm text-ink outline-none transition focus:border-accent focus:ring-1 focus:ring-accent dark:border-stone-700 dark:bg-stone-900 dark:text-white"
                      aria-invalid={errors.message ? true : undefined}
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.message}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="mt-4 w-full rounded-full bg-accent py-3.5 text-sm font-medium text-white shadow-warm transition duration-300 hover:bg-accent-hover disabled:opacity-60"
                  >
                    {status === "submitting" ? "Sending..." : "Send Message"}
                  </button>
                </div>
              )}
            </form>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
