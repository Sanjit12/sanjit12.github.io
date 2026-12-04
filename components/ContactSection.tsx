"use client";

import { useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { PROFILE } from "@/lib/portfolio-data";
import {
  buildMailtoHref,
  validateContactInput,
  type ContactSubmissionInput,
} from "@/lib/portfolio-utils";

const CONTACT_ENDPOINT = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT || "";

export default function ContactSection() {
  const [formState, setFormState] = useState<ContactSubmissionInput>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [fieldErrors, setFieldErrors] = useState<
    Partial<Record<keyof ContactSubmissionInput, string>>
  >({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "sent" | "prepared" | "error"
  >("idle");
  const [serverError, setServerError] = useState("");
  const [preparedMailto, setPreparedMailto] = useState("");
  const [preparedText, setPreparedText] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleCopyPreparedMessage = async () => {
    try {
      await navigator.clipboard.writeText(preparedText);
      setCopiedMessage(true);
      setTimeout(() => setCopiedMessage(false), 2200);
    } catch {
      setCopiedMessage(false);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setServerError("");

    const validation = validateContactInput(formState);
    if (!validation.valid) {
      setFieldErrors(validation.errors);
      setStatus("idle");
      return;
    }

    setFieldErrors({});
    const mailtoHref = buildMailtoHref(PROFILE.email, validation.sanitized);
    const formattedSummary = [
      `To: ${PROFILE.email}`,
      `Subject: ${
        validation.sanitized.subject ||
        `Portfolio Inquiry from ${validation.sanitized.name}`
      }`,
      `From: ${validation.sanitized.name} <${validation.sanitized.email}>`,
      "",
      validation.sanitized.message,
    ].join("\n");

    setPreparedMailto(mailtoHref);
    setPreparedText(formattedSummary);

    if (!CONTACT_ENDPOINT) {
      setStatus("prepared");
      setFormState({ name: "", email: "", subject: "", message: "" });
      return;
    }

    setStatus("submitting");

    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify(validation.sanitized),
      });

      if (!response.ok) {
        setServerError(
          "Unable to deliver through the form endpoint right now. You can send via email directly below."
        );
        setStatus("error");
        return;
      }

      setStatus("sent");
      setFormState({ name: "", email: "", subject: "", message: "" });
    } catch {
      setServerError(
        "Network error while sending your message. You can reach me directly via email."
      );
      setStatus("error");
    }
  };

  return (
    <section
      id="contact"
      className="border-t border-zinc-200 dark:border-zinc-800 bg-[#FAFAFA] dark:bg-[#090B10] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Direct Contact & Profiles */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-medium text-[#1D4ED8] dark:text-[#60A5FA]">
              05. Contact
            </p>
            <h2
              style={{ textWrap: "balance" }}
              className="mt-3 font-display text-3xl font-bold tracking-tight text-[#0F1419] dark:text-white sm:text-4xl"
            >
              Let&rsquo;s discuss engineering architecture, systems, or
              collaboration.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
              Open to technical conversations on .NET, Angular, system design,
              performance engineering, and senior technical leadership roles.
            </p>

            {/* Direct Channels */}
            <div className="mt-8 space-y-4 border-t border-zinc-200 dark:border-zinc-800 pt-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2.5 text-sm font-medium text-[#0F1419] dark:text-white hover:text-[#1D4ED8] dark:hover:text-[#60A5FA] transition-colors"
                >
                  <Mail className="h-4 w-4 text-zinc-500" aria-hidden="true" />
                  <span className="font-mono">{PROFILE.email}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#11141D] px-3 py-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-200 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check
                        className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400"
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

              <a
                href={`tel:${PROFILE.phoneHref}`}
                className="flex items-center gap-2.5 text-sm font-medium text-[#0F1419] dark:text-white hover:text-[#1D4ED8] dark:hover:text-[#60A5FA] transition-colors"
              >
                <Phone className="h-4 w-4 text-zinc-500" aria-hidden="true" />
                <span className="font-mono tabular-nums">{PROFILE.phone}</span>
              </a>

              <div className="flex items-center gap-2.5 text-sm text-zinc-600 dark:text-zinc-400">
                <MapPin className="h-4 w-4 text-zinc-500" aria-hidden="true" />
                <span>{PROFILE.location} (UTC+6)</span>
              </div>

              <a
                href={PROFILE.resumePdfUrl}
                download={PROFILE.resumePdfFilename}
                className="inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-[#1D4ED8] dark:text-[#60A5FA] hover:underline underline-offset-4"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Official CV (PDF)</span>
              </a>
            </div>

            {/* Online Profiles Directory */}
            <div className="mt-8 border-t border-zinc-200 dark:border-zinc-800 pt-6">
              <p className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                Engineering Profiles
              </p>
              <ul className="mt-3 divide-y divide-zinc-200/70 dark:divide-zinc-800/70">
                {PROFILE.socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-h-[44px] items-center justify-between py-2 text-sm text-zinc-700 dark:text-zinc-200 hover:text-[#1D4ED8] dark:hover:text-[#60A5FA] transition-colors"
                    >
                      <span className="font-medium">{social.label}</span>
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                        <span>{social.handle}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column: Validated Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#11141D] p-6 sm:p-8">
              <h3 className="font-display text-xl font-bold text-[#0F1419] dark:text-white">
                Send a Message
              </h3>
              <p className="mt-1.5 text-sm text-zinc-600 dark:text-zinc-400">
                Share a brief note about your project, team, or question.
              </p>

              {status === "sent" ? (
                <div
                  role="status"
                  className="mt-6 rounded-xl border border-emerald-200 dark:border-emerald-900/70 bg-emerald-50/70 dark:bg-emerald-950/30 p-6"
                >
                  <p className="font-display text-base font-bold text-emerald-900 dark:text-emerald-200">
                    Message sent
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-emerald-800 dark:text-emerald-300">
                    Thank you for reaching out. Your note has been delivered. For
                    time-sensitive discussions, you can also email{" "}
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="underline font-medium"
                    >
                      {PROFILE.email}
                    </a>{" "}
                    directly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-4 inline-flex min-h-[40px] items-center justify-center rounded-lg border border-emerald-300 dark:border-emerald-800 bg-white dark:bg-[#11141D] px-4 py-2 text-xs font-medium text-emerald-900 dark:text-emerald-200 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 transition-colors cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : status === "prepared" ? (
                <div
                  role="status"
                  className="mt-6 rounded-xl border border-emerald-200 dark:border-emerald-900/70 bg-emerald-50/70 dark:bg-emerald-950/30 p-6"
                >
                  <p className="font-display text-base font-bold text-emerald-900 dark:text-emerald-200">
                    Message ready to send
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-emerald-800 dark:text-emerald-300">
                    Your inquiry is validated and pre-filled for{" "}
                    <span className="font-mono font-medium">{PROFILE.email}</span>.
                    Open it directly in your email app or copy the formatted
                    message below.
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <a
                      href={preparedMailto}
                      className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-lg bg-[#1D4ED8] dark:bg-[#3B82F6] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1E40AF] dark:hover:bg-[#2563EB] transition-colors"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Open in Email Client</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyPreparedMessage}
                      className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg border border-emerald-300 dark:border-emerald-800 bg-white dark:bg-[#11141D] px-4 py-2 text-xs font-medium text-emerald-900 dark:text-emerald-200 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 transition-colors cursor-pointer"
                    >
                      {copiedMessage ? (
                        <>
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy Message</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setStatus("idle");
                        setCopiedMessage(false);
                      }}
                      className="inline-flex min-h-[40px] items-center justify-center px-3 py-2 text-xs font-medium text-emerald-900 dark:text-emerald-200 hover:underline underline-offset-4 cursor-pointer"
                    >
                      Write Another
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="mt-6 space-y-5"
                >
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        value={formState.name}
                        onChange={(e) => {
                          setFormState((s) => ({ ...s, name: e.target.value }));
                          if (fieldErrors.name) {
                            setFieldErrors((err) => ({ ...err, name: undefined }));
                          }
                        }}
                        aria-invalid={Boolean(fieldErrors.name)}
                        placeholder="Your full name"
                        className="mt-1.5 h-11 w-full rounded-lg border border-zinc-300 dark:border-zinc-700 bg-[#FAFAFA] dark:bg-[#0D1017] px-3.5 text-sm text-[#0F1419] dark:text-white placeholder:text-zinc-400 focus:border-[#1D4ED8] dark:focus:border-[#3B82F6] focus:outline-none"
                      />
                      {fieldErrors.name && (
                        <p
                          role="alert"
                          className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400"
                        >
                          {fieldErrors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) => {
                          setFormState((s) => ({ ...s, email: e.target.value }));
                          if (fieldErrors.email) {
                            setFieldErrors((err) => ({
                              ...err,
                              email: undefined,
                            }));
                          }
                        }}
                        aria-invalid={Boolean(fieldErrors.email)}
                        placeholder="you@company.com"
                        className="mt-1.5 h-11 w-full rounded-lg border border-zinc-300 dark:border-zinc-700 bg-[#FAFAFA] dark:bg-[#0D1017] px-3.5 text-sm text-[#0F1419] dark:text-white placeholder:text-zinc-400 focus:border-[#1D4ED8] dark:focus:border-[#3B82F6] focus:outline-none"
                      />
                      {fieldErrors.email && (
                        <p
                          role="alert"
                          className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400"
                        >
                          {fieldErrors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300"
                    >
                      Subject (Optional)
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      value={formState.subject}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, subject: e.target.value }))
                      }
                      placeholder="Architecture inquiry, role opportunity, or technical discussion"
                      className="mt-1.5 h-11 w-full rounded-lg border border-zinc-300 dark:border-zinc-700 bg-[#FAFAFA] dark:bg-[#0D1017] px-3.5 text-sm text-[#0F1419] dark:text-white placeholder:text-zinc-400 focus:border-[#1D4ED8] dark:focus:border-[#3B82F6] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      required
                      value={formState.message}
                      onChange={(e) => {
                        setFormState((s) => ({ ...s, message: e.target.value }));
                        if (fieldErrors.message) {
                          setFieldErrors((err) => ({
                            ...err,
                            message: undefined,
                          }));
                        }
                      }}
                      aria-invalid={Boolean(fieldErrors.message)}
                      placeholder="Tell me a little about what you are building or how I can help..."
                      className="mt-1.5 w-full rounded-lg border border-zinc-300 dark:border-zinc-700 bg-[#FAFAFA] dark:bg-[#0D1017] p-3.5 text-sm text-[#0F1419] dark:text-white placeholder:text-zinc-400 focus:border-[#1D4ED8] dark:focus:border-[#3B82F6] focus:outline-none resize-y"
                    />
                    {fieldErrors.message && (
                      <p
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400"
                      >
                        {fieldErrors.message}
                      </p>
                    )}
                  </div>

                  {serverError && (
                    <div
                      role="alert"
                      className="rounded-lg border border-rose-200 dark:border-rose-900 bg-rose-50 dark:bg-rose-950/40 px-4 py-3 text-xs font-medium text-rose-700 dark:text-rose-300"
                    >
                      <p>{serverError}</p>
                      {preparedMailto && (
                        <a
                          href={preparedMailto}
                          className="mt-2 inline-flex items-center gap-1.5 underline font-semibold"
                        >
                          <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Open pre-filled email instead</span>
                        </a>
                      )}
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <button
                      type="submit"
                      disabled={status === "submitting"}
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#1D4ED8] dark:bg-[#3B82F6] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#1E40AF] dark:hover:bg-[#2563EB] disabled:opacity-60 transition-colors cursor-pointer"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>
                        {status === "submitting" ? "Sending..." : "Send Message"}
                      </span>
                    </button>

                    <span className="text-xs text-zinc-500 dark:text-zinc-400">
                      Usually responds within 24–48 hours
                    </span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
