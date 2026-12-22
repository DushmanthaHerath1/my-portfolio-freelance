import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, Send } from "lucide-react";
import { SITE } from "../../data/site";
import {
  Button,
  Container,
  Input,
  Reveal,
  SectionHeader,
  Textarea,
} from "../ui";

const INITIAL_FORM = { name: "", email: "", message: "" };
const TURNSTILE_SITE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY;

export function ContactSection() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: "idle", message: "" });
  const [turnstileToken, setTurnstileToken] = useState("");
  const [copied, setCopied] = useState(false);

  const copyTimerRef = useRef(null);
  const turnstileRef = useRef(null);
  const widgetIdRef = useRef(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    let pollTimer = null;

    const mountWidget = () => {
      if (
        cancelled ||
        !TURNSTILE_SITE_KEY ||
        !turnstileRef.current ||
        !window.turnstile
      ) {
        return false;
      }
      if (widgetIdRef.current !== null) return true;

      try {
        widgetIdRef.current = window.turnstile.render(turnstileRef.current, {
          sitekey: TURNSTILE_SITE_KEY,
          theme: "light",
          callback: (token) => {
            setTurnstileToken(token);
            setErrors((prev) =>
              prev.turnstile ? { ...prev, turnstile: "" } : prev,
            );
          },
          "expired-callback": () => {
            setTurnstileToken("");
          },
          "error-callback": () => {
            setTurnstileToken("");
          },
        });
      } catch {
        return false;
      }
      return true;
    };

    if (!mountWidget()) {
      let attempts = 0;
      pollTimer = setInterval(() => {
        attempts += 1;
        if (mountWidget() || attempts >= 35) {
          clearInterval(pollTimer);
        }
      }, 150);
    }

    return () => {
      cancelled = true;
      if (pollTimer) clearInterval(pollTimer);
      if (widgetIdRef.current !== null && window.turnstile) {
        try {
          window.turnstile.remove(widgetIdRef.current);
        } catch {
          // Ignore cleanup error if widget was already unmounted
        }
        widgetIdRef.current = null;
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard?.writeText(SITE.email);
      setCopied(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopied(false), 2500);
    } catch {
      window.location.href = `mailto:${SITE.email}`;
    }
  };

  const handleChange = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = "Please enter your name.";
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!form.message.trim()) nextErrors.message = "Please enter a message.";
    if (!turnstileToken) {
      nextErrors.turnstile = "Please complete the verification check.";
    }
    return nextErrors;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setStatus({ type: "submitting", message: "" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          "cf-turnstile-response": turnstileToken,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data.message || "Unable to send message right now.");
      }

      setStatus({
        type: "success",
        message: data.message || "Message sent — thank you for reaching out!",
      });
      setForm(INITIAL_FORM);
    } catch (err) {
      setStatus({
        type: "error",
        message:
          err.message ||
          `Could not send message. You can email ${SITE.email} directly.`,
      });
    } finally {
      setTurnstileToken("");
      if (widgetIdRef.current !== null && window.turnstile) {
        window.turnstile.reset(widgetIdRef.current);
      }
    }
  };

  const isSubmitting = status.type === "submitting";
  const isVerificationConfigured = Boolean(TURNSTILE_SITE_KEY);
  const isFormDisabled = isSubmitting || !isVerificationConfigured;

  return (
    <section
      id="contact"
      className="py-section-sm md:py-section-lg bg-light-surface"
    >
      <Container>
        <Reveal>
          <div className="rounded-xl bg-linear-to-br from-light-primary via-light-primary-container to-light-primary text-light-on-primary p-gutter-xl md:p-section-sm grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start shadow-lg">
            {/* Left Column */}
            <div className="lg:col-span-6 flex flex-col gap-gutter-md">
              <SectionHeader
                tone="dark"
                eyebrow="Get in Touch"
                title="Let's build something reliable together."
                description="Have a project idea, engineering role, or collaboration in mind? Drop a message here or reach out directly via email, GitHub, or LinkedIn."
              />

              <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
                <Button
                  variant="onDark"
                  size="md"
                  leftIcon={copied ? Check : Copy}
                  onClick={handleCopyEmail}
                >
                  {copied ? "Email Copied" : "Copy Email"}
                </Button>

                <Button
                  variant="outlineOnDark"
                  size="md"
                  href={SITE.github}
                  rightIcon={ArrowUpRight}
                >
                  GitHub
                </Button>

                <Button
                  variant="outlineOnDark"
                  size="md"
                  href={SITE.linkedin}
                  rightIcon={ArrowUpRight}
                >
                  LinkedIn
                </Button>
              </div>
            </div>

            {/* Right Column: Contact Form */}
            <div className="lg:col-span-6">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="p-gutter-lg rounded-lg bg-light-surface-container-lowest text-light-on-surface flex flex-col gap-gutter-md shadow-xl"
              >
                <Input
                  label="Name"
                  name="name"
                  required
                  placeholder="Your name"
                  value={form.name}
                  onChange={handleChange("name")}
                  error={errors.name}
                  disabled={isFormDisabled}
                />

                <Input
                  label="Email"
                  name="email"
                  type="email"
                  required
                  placeholder="you@company.com"
                  value={form.email}
                  onChange={handleChange("email")}
                  error={errors.email}
                  disabled={isFormDisabled}
                />

                <Textarea
                  label="Message"
                  name="message"
                  rows={3}
                  required
                  placeholder="Internship role, team, or project details..."
                  value={form.message}
                  onChange={handleChange("message")}
                  error={errors.message}
                  disabled={isFormDisabled}
                />

                {/* Cloudflare Turnstile Widget (fail-closed if key is missing) */}
                <div className="flex flex-col gap-gutter-xs">
                  {isVerificationConfigured ? (
                    <div ref={turnstileRef} />
                  ) : (
                    <p
                      role="status"
                      className="font-label text-label-sm text-light-on-surface-variant"
                    >
                      Contact verification is temporarily unavailable. Please use
                      Copy Email to reach out directly.
                    </p>
                  )}
                  {errors.turnstile && (
                    <p
                      role="alert"
                      className="font-label text-label-sm text-light-error"
                    >
                      {errors.turnstile}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-xs">
                  <Button
                    type="submit"
                    variant="primary"
                    size="sm"
                    rightIcon={Send}
                    disabled={isFormDisabled}
                  >
                    {isSubmitting ? "Sending..." : "Send Message"}
                  </Button>

                  {status.message && (
                    <p
                      role="status"
                      className={
                        status.type === "error"
                          ? "font-label text-label-md text-light-error"
                          : "font-label text-label-md text-light-primary"
                      }
                    >
                      {status.message}
                    </p>
                  )}
                </div>
              </form>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
