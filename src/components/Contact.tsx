"use client";

import { useEffect, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useTheme } from "next-themes";
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Check,
  CheckCircle2,
  Copy,
  Eye,
  EyeOff,
  Loader2,
  Mail,
  MapPin,
  Phone,
  X,
} from "lucide-react";
import { contactData } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function Contact() {
  const { resolvedTheme } = useTheme();
  const [copied, setCopied] = useState(false);
  const [showPhone, setShowPhone] = useState(false);
  const [calModalOpen, setCalModalOpen] = useState(false);
  const [calLoading, setCalLoading] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    if (!calModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setCalModalOpen(false);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [calModalOpen]);

  const openCalModal = () => {
    setCalLoading(true);
    setCalModalOpen(true);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactData.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${contactData.email}`;
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (name.trim().length < 2) {
      next.name = "Please enter your name (at least 2 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (subject.trim().length < 2) {
      next.subject = "Please enter a subject.";
    }
    if (message.trim().length < 10) {
      next.message = "Please enter a message (at least 10 characters).";
    }
    return next;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setToast(null);

    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const formData = new FormData();
    formData.append("access_key", contactData.web3formsAccessKey);
    formData.append("title", 'New Message from "Personal Portfolio"');
    formData.append("from_name", `${name.trim()} [Portfolio]`);
    formData.append("subject", `${subject.trim()} has sent you a message`);
    formData.append("name", name.trim());
    formData.append("email", email.trim());
    formData.append("message", message.trim());

    try {
      setSubmitting(true);
      const response = await fetch(contactData.web3formsEndpoint, {
        method: "POST",
        body: formData,
      });
      const res = (await response.json()) as {
        success?: boolean;
        message?: string;
      };

      if (res.success) {
        setToast({
          type: "success",
          text: "I received your message! I’ll get back to you soon.",
        });
        setName("");
        setEmail("");
        setSubject("");
        setMessage("");
      } else {
        setToast({
          type: "error",
          text: res.message || "Something went wrong. Please try again.",
        });
      }
    } catch {
      setToast({
        type: "error",
        text: `Submission failed. Please try again later or email ${contactData.email}.`,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const calEmbedUrl = `${contactData.calUrl}?embed=true&theme=${
    resolvedTheme === "light" ? "light" : "dark"
  }`;

  return (
    <section
      id="contact"
      className="scroll-mt-24 px-4 pb-3 pt-12 sm:px-6 md:pt-24"
    >
      <div className="mx-auto max-w-[1240px] space-y-3">
        {/* Top Banner Tile (12 cols) */}
        <Reveal>
          <div className="bento-tile bento-dots flex flex-col justify-between gap-6 p-6 sm:p-10 lg:flex-row lg:items-center">
            <div className="max-w-xl space-y-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-raised px-3 py-1 font-mono text-[11px] text-foreground">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                </span>
                Available for freelance &amp; full-time roles
              </span>

              <h2 className="text-3xl font-bold tracking-[-0.03em] text-foreground sm:text-5xl">
                Let&apos;s build something together.
              </h2>

              <p className="text-sm text-muted sm:text-base">
                Skip the back-and-forth — book a quick 15-minute call directly on
                my calendar, or write a message below.
              </p>
            </div>

            <div className="flex shrink-0 flex-col items-stretch gap-2 sm:items-start lg:items-end">
              <button
                type="button"
                onClick={openCalModal}
                className="group inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-[14px] bg-accent px-7 py-3.5 text-sm font-semibold text-accent-ink transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                <span>Schedule a call</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>
              <span className="text-center font-mono text-[11px] text-muted sm:text-left lg:text-right">
                15-min intro · Instant Cal.com booking
              </span>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
            {/* Direct Channels Tile (5 cols) */}
            <div className="bento-tile flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
              <div className="space-y-3">
                <p className="font-mono text-xs text-muted">Direct channels</p>

                {/* Email with Copy */}
                <div className="flex items-center justify-between gap-3 rounded-[14px] border border-border bg-raised p-4">
                  <div className="flex min-w-0 items-center gap-3.5">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border border-border bg-surface text-accent-text">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-xs text-muted">Email</p>
                      <a
                        href={`mailto:${contactData.email}`}
                        className="block truncate text-sm font-medium text-foreground underline-offset-4 hover:text-accent-text hover:underline"
                      >
                        {contactData.email}
                      </a>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-[10px] border border-btn-border bg-btn px-3 py-1.5 font-mono text-xs text-btn-ink transition-colors hover:bg-btn-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    {copied ? (
                      <>
                        <Check
                          className="h-3.5 w-3.5 text-accent-text"
                          aria-hidden="true"
                        />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Phone with Reveal Toggle */}
                <div className="flex items-center justify-between gap-3 rounded-[14px] border border-border bg-raised p-4">
                  <div className="flex min-w-0 items-center gap-3.5">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border border-border bg-surface text-accent-text">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-xs text-muted">Phone</p>
                      {showPhone ? (
                        <a
                          href={`tel:${contactData.phone.replace(/[^+\d]/g, "")}`}
                          className="text-sm font-medium text-foreground underline-offset-4 hover:underline"
                        >
                          {contactData.phone}
                        </a>
                      ) : (
                        <p className="text-sm font-medium text-muted">
                          Available on request
                        </p>
                      )}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowPhone((prev) => !prev)}
                    aria-expanded={showPhone}
                    aria-label={
                      showPhone ? "Hide phone number" : "Reveal phone number"
                    }
                    className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-[10px] border border-btn-border bg-btn px-3 py-1.5 font-mono text-xs text-btn-ink transition-colors hover:bg-btn-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    {showPhone ? (
                      <>
                        <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Hide</span>
                      </>
                    ) : (
                      <>
                        <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Reveal</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Location */}
                <div className="flex items-center gap-3.5 rounded-[14px] border border-border bg-raised p-4">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border border-border bg-surface text-accent-text">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-mono text-xs text-muted">Location</p>
                    <p className="text-sm font-medium text-foreground">
                      {contactData.location} · IST (UTC+5:30)
                    </p>
                  </div>
                </div>
              </div>

              <p className="mt-5 border-t border-border pt-4 text-xs leading-relaxed text-muted">
                {contactData.availability}
              </p>
            </div>

            {/* Form Tile (7 cols, on right on desktop) */}
            <div className="bento-tile flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
              <div>
                <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-bold tracking-[-0.02em] text-foreground">
                      Or write a message
                    </h3>
                    <p className="font-mono text-[11px] text-muted">
                      Prefer async? Send details and I&apos;ll reply within 24h
                    </p>
                  </div>
                  <span className="rounded-[8px] border border-border bg-raised px-2.5 py-1 font-mono text-[11px] text-muted">
                    Async inquiry
                  </span>
                </div>

                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block font-mono text-xs text-muted"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? "name-error" : undefined}
                        className={cn(
                          "min-h-[44px] w-full rounded-[12px] border bg-raised px-4 py-2.5 text-sm text-foreground placeholder:text-muted/60 focus:border-accent focus:outline-none",
                          errors.name ? "border-accent" : "border-border"
                        )}
                      />
                      {errors.name ? (
                        <p id="name-error" className="mt-1 text-xs text-accent-text">
                          {errors.name}
                        </p>
                      ) : null}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1.5 block font-mono text-xs text-muted"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@domain.com"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? "email-error" : undefined}
                        className={cn(
                          "min-h-[44px] w-full rounded-[12px] border bg-raised px-4 py-2.5 text-sm text-foreground placeholder:text-muted/60 focus:border-accent focus:outline-none",
                          errors.email ? "border-accent" : "border-border"
                        )}
                      />
                      {errors.email ? (
                        <p id="email-error" className="mt-1 text-xs text-accent-text">
                          {errors.email}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="mb-1.5 block font-mono text-xs text-muted"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="Project inquiry or role"
                      aria-invalid={Boolean(errors.subject)}
                      aria-describedby={
                        errors.subject ? "subject-error" : undefined
                      }
                      className={cn(
                        "min-h-[44px] w-full rounded-[12px] border bg-raised px-4 py-2.5 text-sm text-foreground placeholder:text-muted/60 focus:border-accent focus:outline-none",
                        errors.subject ? "border-accent" : "border-border"
                      )}
                    />
                    {errors.subject ? (
                      <p
                        id="subject-error"
                        className="mt-1 text-xs text-accent-text"
                      >
                        {errors.subject}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block font-mono text-xs text-muted"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell me about what you're building..."
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={
                        errors.message ? "message-error" : undefined
                      }
                      className={cn(
                        "w-full resize-none rounded-[12px] border bg-raised px-4 py-2.5 text-sm text-foreground placeholder:text-muted/60 focus:border-accent focus:outline-none",
                        errors.message ? "border-accent" : "border-border"
                      )}
                    />
                    {errors.message ? (
                      <p
                        id="message-error"
                        className="mt-1 text-xs text-accent-text"
                      >
                        {errors.message}
                      </p>
                    ) : null}
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[12px] border border-btn-border bg-btn px-6 py-2.5 text-sm font-semibold text-btn-ink transition-colors hover:bg-btn-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:opacity-60 sm:w-auto"
                  >
                    <span>{submitting ? "Sending..." : "Send message"}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Same-Page Cal.com Booking Modal */}
      <AnimatePresence>
        {calModalOpen ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setCalModalOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Schedule a 15-minute call"
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="flex w-full max-w-4xl flex-col overflow-hidden rounded-[24px] border border-border bg-surface shadow-2xl"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-3.5 sm:px-6">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-[10px] bg-accent text-accent-ink">
                    <Calendar className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-foreground">
                      Book a 15-min call
                    </p>
                    <p className="font-mono text-[11px] text-muted">
                      cal.com/gkrcoder/15min
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={contactData.calUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-[10px] border border-border bg-raised px-3 py-1.5 font-mono text-xs text-foreground transition-colors hover:border-border-hover hover:text-accent-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <span>Open in Cal.com</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={() => setCalModalOpen(false)}
                    aria-label="Close scheduling modal"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-[10px] border border-border bg-raised text-muted transition-colors hover:border-border-hover hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="relative h-[74vh] min-h-[460px] w-full bg-background">
                {calLoading ? (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-2.5 text-muted">
                    <Loader2
                      className="h-5 w-5 animate-spin text-accent-text"
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs">
                      Loading Cal.com availability...
                    </span>
                  </div>
                ) : null}

                <iframe
                  src={calEmbedUrl}
                  title="Schedule a 15-minute call with Gaurav Kesh Roushan"
                  onLoad={() => setCalLoading(false)}
                  className="relative z-10 h-full w-full border-0"
                  allow="camera; microphone; fullscreen"
                />
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Auto-dismissing 3s Toast */}
      <AnimatePresence>
        {toast ? (
          <motion.div
            key={toast.text}
            role={toast.type === "error" ? "alert" : "status"}
            aria-live="polite"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className={cn(
              "fixed bottom-5 left-4 right-4 z-50 flex items-center justify-between gap-3 rounded-[16px] border bg-surface px-4 py-3.5 shadow-[inset_0_1px_0_0_var(--tile-highlight)] sm:left-auto sm:right-6 sm:w-auto sm:max-w-md",
              toast.type === "success"
                ? "border-accent/50 text-foreground"
                : "border-red-500/50 text-foreground"
            )}
          >
            <div className="flex items-center gap-2.5">
              {toast.type === "success" ? (
                <CheckCircle2
                  className="h-4 w-4 shrink-0 text-accent-text"
                  aria-hidden="true"
                />
              ) : (
                <AlertCircle
                  className="h-4 w-4 shrink-0 text-red-400"
                  aria-hidden="true"
                />
              )}
              <p className="text-sm font-medium">{toast.text}</p>
            </div>

            <button
              type="button"
              onClick={() => setToast(null)}
              aria-label="Dismiss notification"
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-muted transition-colors hover:bg-raised hover:text-foreground"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
