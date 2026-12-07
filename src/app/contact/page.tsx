"use client";

import React, { useState } from "react";
import {
  Mail,
  Phone,
  MessageCircle,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  ArrowUpRight,
  HardDrive,
  CloudUpload,
  Loader2,
  AlertCircle,
} from "lucide-react";
import { LiquidGlassCard } from "@/components/ui/LiquidGlassCard";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ScrollReveal, TimecodeHUD } from "@/components/ui/MotionPrimitives";
import { CONTACT_INFO } from "@/data/studio";

interface FormErrors {
  name?: string;
  phone?: string;
  message?: string;
}

export default function ContactPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("Bengali Wedding");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = "Please enter your name (at least 2 characters).";
    }
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 10) {
      nextErrors.phone = "Please enter a valid 10-digit phone or WhatsApp number.";
    }
    if (!message.trim() || message.trim().length < 10) {
      nextErrors.message = "Please add a short project note (at least 10 characters).";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot) return;
    if (!validate()) return;

    setIsSubmitting(true);
    const text = encodeURIComponent(
      `Hi Timeliners Kolkata!\nName: ${name.trim()}\nPhone: ${phone.trim()}\nProject Type: ${service}\nDetails: ${message.trim()}`
    );

    setTimeout(() => {
      window.open(`${CONTACT_INFO.whatsappUrl}?text=${text}`, "_blank", "noopener,noreferrer");
      setIsSubmitting(false);
      setSubmitted(true);
    }, 350);
  };

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-14 px-4 pb-16 pt-6 sm:px-6 lg:px-8">
      {/* Header */}
      <ScrollReveal className="space-y-5">
        <TimecodeHUD />
        <h1 className="font-display text-4xl font-extrabold tracking-[-0.03em] text-[#faf8f5] sm:text-6xl">
          Get in touch.
        </h1>
        <p className="max-w-2xl text-base text-white/65">
          Reach out on WhatsApp for the fastest response, email us for detailed
          project discussions, or schedule an appointment to drop off footage at
          our Baguiati editing studio.
        </p>
      </ScrollReveal>

      {/* Two-Column Architectural Layout */}
      <div className="grid gap-8 lg:grid-cols-12">
        {/* Left: Unified Studio Directory Sheet */}
        <div className="lg:col-span-5">
          <ScrollReveal>
            <LiquidGlassCard className="divide-y divide-white/10 p-6 sm:p-8">
              {/* WhatsApp */}
              <div className="pb-6 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-300">
                    <MessageCircle className="h-4 w-4" />
                    {CONTACT_INFO.whatsappLabel}
                  </span>
                </div>
                <p className="text-sm text-white/65">{CONTACT_INFO.whatsappNote}</p>
                <a
                  href={CONTACT_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400 px-4 py-2 text-xs font-semibold text-black transition-transform hover:scale-[1.02]"
                >
                  <span>{CONTACT_INFO.whatsappSub}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>

              {/* Phone */}
              <div className="py-6 space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-white/50">
                  <Phone className="h-3.5 w-3.5 text-amber-300" />
                  <span>Call Us</span>
                </div>
                <a
                  href="tel:+919330346178"
                  className="block font-mono text-lg font-semibold text-white hover:text-amber-300 transition-colors"
                >
                  {CONTACT_INFO.phone}
                </a>
                <p className="text-xs text-white/55">{CONTACT_INFO.phoneNote}</p>
              </div>

              {/* Emails */}
              <div className="py-6 space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-white/50">
                  <Mail className="h-3.5 w-3.5 text-indigo-300" />
                  <span>Email Us</span>
                </div>
                <div className="space-y-1 text-sm break-all">
                  {CONTACT_INFO.emails.map((email) => (
                    <a
                      key={email}
                      href={`mailto:${email}`}
                      className="block text-white/85 hover:text-white transition-colors"
                    >
                      {email}
                    </a>
                  ))}
                </div>
                <p className="text-xs text-white/55">{CONTACT_INFO.emailNote}</p>
              </div>

              {/* Address */}
              <div className="py-6 space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-white/50">
                  <MapPin className="h-3.5 w-3.5 text-cyan-300" />
                  <span>Visit Us</span>
                </div>
                <p className="text-sm leading-relaxed text-white/80">
                  {CONTACT_INFO.address}
                </p>
                <p className="font-mono text-xs text-amber-300">
                  {CONTACT_INFO.addressNote}
                </p>
              </div>

              {/* Working Hours */}
              <div className="pt-6 space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-white/50">
                  <Clock className="h-3.5 w-3.5 text-white/60" />
                  <span>Working Hours</span>
                </div>
                <div className="space-y-2 text-xs">
                  {CONTACT_INFO.hours.map((item) => (
                    <div key={item.day} className="flex justify-between">
                      <span className="text-white/65">{item.day}</span>
                      <span className="font-mono text-white">{item.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </LiquidGlassCard>
          </ScrollReveal>
        </div>

        {/* Right: Quick Project Brief Form + Footage Sharing Info */}
        <div className="space-y-8 lg:col-span-7">
          <ScrollReveal delay={0.08}>
            <LiquidGlassCard className="p-6 sm:p-9">
              <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
                Send a project brief
              </h2>
              <p className="mt-1.5 text-sm text-white/60">
                Fill in your details and send directly to our WhatsApp desk.
              </p>

              <form onSubmit={handleWhatsAppSubmit} noValidate className="mt-7 space-y-5">
                {/* Spam Protection Honeypot */}
                <div className="sr-only" aria-hidden="true">
                  <label htmlFor="company-website">Website</label>
                  <input
                    id="company-website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-2 block text-xs font-medium text-white/75"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors({ ...errors, name: undefined });
                      }}
                      placeholder="Aarav Sen"
                      aria-invalid={Boolean(errors.name)}
                      className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-base text-white placeholder:text-white/35 focus:border-amber-300/70 focus:outline-none"
                    />
                    {errors.name && (
                      <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-300">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="mb-2 block text-xs font-medium text-white/75"
                    >
                      Phone / WhatsApp
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (errors.phone) setErrors({ ...errors, phone: undefined });
                      }}
                      placeholder="+91 98300 XXXXX"
                      aria-invalid={Boolean(errors.phone)}
                      className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-base text-white placeholder:text-white/35 focus:border-amber-300/70 focus:outline-none"
                    />
                    {errors.phone && (
                      <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-300">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-service"
                    className="mb-2 block text-xs font-medium text-white/75"
                  >
                    Project Category
                  </label>
                  <select
                    id="contact-service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-[#0c0c10] px-4 py-3 text-base text-white focus:border-amber-300/70 focus:outline-none"
                  >
                    <option value="Bengali Wedding">Bengali Wedding</option>
                    <option value="Non-Bengali Wedding">Non-Bengali Wedding</option>
                    <option value="Reels Editing">Reels Editing</option>
                    <option value="Corporate Event">Corporate Event</option>
                    <option value="Commercial / Brand Film">
                      Commercial / Brand Film
                    </option>
                    <option value="Narrative Short Film / Documentary">
                      Narrative Short Film / Documentary
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-details"
                    className="mb-2 block text-xs font-medium text-white/75"
                  >
                    Project Details
                  </label>
                  <textarea
                    id="contact-details"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message) setErrors({ ...errors, message: undefined });
                    }}
                    placeholder="Tell us about your footage size, camera setup, event date, reference links, or desired turnaround..."
                    aria-invalid={Boolean(errors.message)}
                    className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-base text-white placeholder:text-white/35 focus:border-amber-300/70 focus:outline-none"
                  />
                  {errors.message && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-300">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <MagneticButton type="submit" variant="amber" size="lg">
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Preparing WhatsApp...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        <span>Send via WhatsApp</span>
                      </>
                    )}
                  </MagneticButton>
                  {submitted && (
                    <span
                      role="status"
                      className="inline-flex items-center gap-1.5 text-xs text-emerald-300"
                    >
                      <CheckCircle2 className="h-4 w-4" />
                      Opening WhatsApp with your brief.
                    </span>
                  )}
                </div>
              </form>
            </LiquidGlassCard>
          </ScrollReveal>

          {/* How to Share Footage Strip */}
          <ScrollReveal delay={0.12}>
            <LiquidGlassCard className="grid divide-y divide-white/10 p-6 sm:grid-cols-2 sm:divide-x sm:divide-y-0 sm:p-7">
              <div className="space-y-2 pb-5 sm:pb-0 sm:pr-6">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cyan-300">
                  <CloudUpload className="h-4 w-4" />
                  <span>Cloud Transfer</span>
                </div>
                <p className="text-sm text-white/70">
                  Upload raw clips to Google Drive, Dropbox, or WeTransfer and
                  paste the shareable folder link on WhatsApp or email.
                </p>
              </div>
              <div className="space-y-2 pt-5 sm:pl-6 sm:pt-0">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-300">
                  <HardDrive className="h-4 w-4" />
                  <span>Studio Drive Drop-Off</span>
                </div>
                <p className="text-sm text-white/70">
                  Working with large 4K wedding drives? Book an appointment to
                  drop off your SSD or HDD directly at our Baguiati studio.
                </p>
              </div>
            </LiquidGlassCard>
          </ScrollReveal>
        </div>
      </div>
    </div>
  );
}
