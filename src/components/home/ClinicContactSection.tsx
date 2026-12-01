"use client";

import React, { useState, useEffect } from "react";
import {
  Phone,
  MapPin,
  Clock,
  MessageCircle,
  Navigation,
  CheckCircle2,
  Loader2,
  Calendar,
  AlertCircle,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import {
  PRACTICE_LOCATIONS,
  SHALBY_LOCATION,
  UMEED_LOCATION,
  ONLINE_CONSULTATION_OPTION,
  DOCTOR_CREDENTIALS,
  getLocationByValue,
  getLocationTimingsHelper,
  getTimeSlotsForLocation,
} from "@/lib/locations";

interface ClinicContactSectionProps {
  settings?: Record<string, string>;
}

export default function ClinicContactSection({ settings }: ClinicContactSectionProps) {
  const shouldReduceMotion = useReducedMotion();
  const luxuryEase = [0.22, 1, 0.36, 1] as const;

  const [selectedTabId, setSelectedTabId] = useState<"shalby" | "umeed">("shalby");

  const activeLocation =
    PRACTICE_LOCATIONS.find((l) => l.id === selectedTabId) || SHALBY_LOCATION;

  const displayAddress =
    selectedTabId === "shalby" && settings?.clinic1_address
      ? settings.clinic1_address
      : activeLocation.address;

  const displayMapUrl =
    selectedTabId === "shalby" && settings?.clinic1_map_url
      ? settings.clinic1_map_url
      : activeLocation.mapsEmbedUrl;

  const directPhone = settings?.topbar_phone || DOCTOR_CREDENTIALS.phone;

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [submittedSummary, setSubmittedSummary] = useState<{
    location: string;
    timings: string;
  } | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);

  const [form, setForm] = useState({
    patient_name: "",
    phone: "",
    email: "",
    preferred_location: SHALBY_LOCATION.selectValue,
    preferred_date: "",
    preferred_time: "",
    cancer_type: "General Cancer Consultation",
    message: "",
  });

  // Sync URL ?location=umeed and custom events from location cards
  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const locParam = params.get("location")?.toLowerCase();
      if (locParam === "umeed") {
        queueMicrotask(() => {
          setSelectedTabId("umeed");
          setForm((prev) => ({
            ...prev,
            preferred_location: UMEED_LOCATION.selectValue,
            preferred_time: "",
          }));
        });
      }

      const handleSelectLocation = (event: Event) => {
        const customEvent = event as CustomEvent<{ location?: string }>;
        const locValue = customEvent.detail?.location;
        if (!locValue) return;
        const matched = getLocationByValue(locValue);
        if (matched) {
          setSelectedTabId(matched.id);
          setForm((prev) => ({
            ...prev,
            preferred_location: matched.selectValue,
            preferred_time: "",
          }));
        }
      };

      window.addEventListener("select-practice-location", handleSelectLocation);
      return () => {
        window.removeEventListener("select-practice-location", handleSelectLocation);
      };
    }
  }, []);

  const slotInfo = getTimeSlotsForLocation(form.preferred_location, form.preferred_date);
  const timingsHelper = getLocationTimingsHelper(form.preferred_location);

  const handleLocationChange = (newLocation: string) => {
    setValidationError(null);
    setForm((prev) => ({
      ...prev,
      preferred_location: newLocation,
      preferred_time: "",
    }));
    const matched = getLocationByValue(newLocation);
    if (matched) {
      setSelectedTabId(matched.id);
    }
  };

  const handleDateChange = (newDate: string) => {
    setValidationError(null);
    setForm((prev) => ({
      ...prev,
      preferred_date: newDate,
      preferred_time: "",
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError(null);

    if (slotInfo.isClosedOnSelectedDate) {
      setValidationError(
        slotInfo.closedMessage ||
          "Selected clinic is closed on this date. Please choose another date or clinic."
      );
      return;
    }

    setIsSubmitting(true);
    const chosenLocation = form.preferred_location;
    const chosenTimings = getLocationTimingsHelper(chosenLocation);

    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          source: "home-contact-section",
        }),
      });
      if (res.ok) {
        setSubmittedSummary({
          location: chosenLocation,
          timings: chosenTimings,
        });
        setIsSent(true);
        setForm({
          patient_name: "",
          phone: "",
          email: "",
          preferred_location: chosenLocation,
          preferred_date: "",
          preferred_time: "",
          cancer_type: "General Cancer Consultation",
          message: "",
        });
      } else {
        const errData = await res.json().catch(() => null);
        setValidationError(
          errData?.error || "Submission error. Please call +91 98889 70519 directly."
        );
      }
    } catch {
      setValidationError("Submission error. Please call +91 98889 70519 directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-16 lg:py-24 bg-[#142B3D] text-[#D5E4E9] border-b border-white/10 relative overflow-hidden dark-section"
    >
      {/* Ambient background glow */}
      <div
        className="absolute inset-0 pointer-events-none opacity-35"
        style={{
          backgroundImage: `
            radial-gradient(circle at 80% 20%, rgba(23, 102, 95, 0.35) 0%, transparent 50%),
            radial-gradient(circle at 20% 80%, rgba(23, 102, 95, 0.25) 0%, transparent 45%)
          `,
        }}
      />

      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.55, ease: luxuryEase }}
          className="max-w-2xl mb-12"
        >
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#45DDC8] mb-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#45DDC8]" />
            Consultation &amp; Practice Locations
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#FFFFFF] tracking-tight">
            Schedule a Confidential Consultation
          </h2>
          <p className="text-sm text-[#D5E4E9] mt-2 font-sans leading-relaxed">
            Meet with Lt Col (Dr) Rahul Sandhu for clinical diagnosis, treatment planning, or an informed second surgical opinion at Shalby Hospital or Umeed Clinic, Mohali.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Interactive Location Selector + Details (5 Cols) */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.65, ease: luxuryEase }}
            className="lg:col-span-5 space-y-5"
          >
            {/* Location Toggle Tabs */}
            <div
              role="tablist"
              aria-label="Practice locations"
              className="grid grid-cols-2 gap-2 p-1.5 rounded-xl bg-[#102A3B] border border-white/15"
            >
              {PRACTICE_LOCATIONS.map((loc) => {
                const isSelected = loc.id === selectedTabId;
                return (
                  <button
                    key={loc.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedTabId(loc.id)}
                    className={`px-3 py-2.5 rounded-lg text-xs font-semibold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                      isSelected
                        ? "bg-[#17665F] text-white shadow-sm"
                        : "text-[#D5E4E9]/80 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    <span className="truncate">
                      {loc.id === "shalby" ? "Shalby Hospital" : "Umeed Clinic"}
                    </span>
                    {loc.isNew && (
                      <span className="px-1.5 py-0.5 rounded bg-[#45DDC8]/20 text-[#45DDC8] text-[9px] font-bold uppercase tracking-wider shrink-0">
                        New
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Active Practice Facility Card */}
            <div className="bg-[#1A3449] p-6 rounded-2xl border border-white/15 space-y-4 shadow-xl">
              <div className="flex items-start justify-between gap-2 pb-3 border-b border-white/10">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-serif font-bold text-xl text-[#FFFFFF]">
                      {activeLocation.name}
                    </h3>
                    {activeLocation.punjabiName && (
                      <span className="font-gurmukhi text-sm text-[#45DDC8]">
                        ({activeLocation.punjabiName})
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-[#45DDC8] font-medium mt-0.5">
                    {activeLocation.departmentOrPositioning}
                  </p>
                  {activeLocation.punjabiTagline && (
                    <p className="font-gurmukhi text-[11px] text-[#D5E4E9]/85 mt-1">
                      {activeLocation.punjabiTagline}
                    </p>
                  )}
                </div>
                <span className="px-2.5 py-1 rounded-full bg-[#17665F]/40 border border-[#45DDC8]/30 text-[#45DDC8] text-[10px] font-semibold uppercase tracking-wider shrink-0">
                  {activeLocation.badge}
                </span>
              </div>

              <p className="text-xs text-[#D5E4E9] flex items-start gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#45DDC8] shrink-0 mt-0.5" />
                <span>{displayAddress}</span>
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#D5E4E9] pt-1">
                <div className="flex items-start gap-2 bg-[#142B3D] p-3 rounded-lg border border-white/10">
                  <Clock className="w-3.5 h-3.5 text-[#45DDC8] shrink-0 mt-0.5" />
                  <div className="space-y-0.5">
                    {activeLocation.timings.map((t) => (
                      <p key={t.days} className="leading-snug">
                        <span className="font-medium text-white">{t.days}:</span> {t.hours}
                      </p>
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-2 bg-[#142B3D] p-3 rounded-lg border border-white/10">
                  <Phone className="w-3.5 h-3.5 text-[#45DDC8] shrink-0" />
                  <a
                    href={`tel:${directPhone.replace(/\s+/g, "")}`}
                    className="hover:text-[#FFFFFF] text-[#D5E4E9] font-medium transition-colors"
                  >
                    {directPhone}
                  </a>
                </div>
              </div>

              {/* Google Map Embed */}
              <div className="w-full h-44 rounded-xl overflow-hidden border border-white/15">
                <iframe
                  key={activeLocation.id}
                  src={displayMapUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title={`${activeLocation.name} Location Map`}
                />
              </div>

              <div className="flex items-center gap-4 pt-1">
                <a
                  href={activeLocation.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#45DDC8] hover:text-[#FFFFFF] transition-colors"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>Get Driving Directions &rarr;</span>
                </a>
              </div>
            </div>

            {/* Quick Contact Options */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={activeLocation.phoneHref}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#17665F] hover:bg-[#124F4A] text-[#FFFFFF] text-xs font-semibold uppercase tracking-wider transition-all duration-200 shadow-md"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call {directPhone}</span>
              </a>

              <a
                href={activeLocation.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/15 text-[#FFFFFF] border border-white/20 text-xs font-semibold uppercase tracking-wider transition-all duration-200"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#45DDC8]" />
                <span>WhatsApp ({activeLocation.id === "shalby" ? "Shalby" : "Umeed Clinic"})</span>
              </a>
            </div>
          </motion.div>

          {/* Right: Functional Appointment Request Form (7 Cols) */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.65, ease: luxuryEase }}
            className="lg:col-span-7 bg-[#1A3449] p-7 sm:p-8 rounded-2xl border border-white/15 shadow-xl"
          >
            <div className="mb-6">
              <h3 className="font-serif font-bold text-xl sm:text-2xl text-[#FFFFFF]">
                Request an Appointment
              </h3>
              <p className="text-xs sm:text-sm text-[#D5E4E9] mt-1 leading-relaxed">
                Fill out the details below. Our clinical coordinator will confirm your appointment within 2 working hours.
              </p>
            </div>

            {isSent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-6 rounded-xl bg-[#142B3D] border border-[#17665F]/40 text-center space-y-3"
              >
                <div className="w-12 h-12 rounded-full bg-[#17665F] text-white mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6 text-[#45DDC8]" />
                </div>
                <h4 className="font-serif font-bold text-lg text-[#FFFFFF]">
                  Consultation Request Received
                </h4>
                <p className="text-xs sm:text-sm text-[#D5E4E9] max-w-md mx-auto leading-relaxed">
                  Thank you. Your enquiry has been registered in our clinical schedule
                  {submittedSummary ? (
                    <>
                      {" "}
                      for <strong className="text-white">{submittedSummary.location}</strong> (
                      <span className="text-[#45DDC8]">{submittedSummary.timings}</span>)
                    </>
                  ) : null}
                  . Our team will contact you shortly to confirm your consultation timing.
                </p>
                <button
                  type="button"
                  onClick={() => setIsSent(false)}
                  className="mt-2 text-xs font-semibold text-[#45DDC8] hover:text-[#FFFFFF] underline cursor-pointer"
                >
                  Send another enquiry
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {validationError && (
                  <div className="p-3 rounded-xl bg-amber-500/15 border border-amber-400/40 text-amber-200 text-xs flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-amber-300" />
                    <span>{validationError}</span>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#FFFFFF] mb-1.5">
                    Patient Full Name <span className="text-[#45DDC8]">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={form.patient_name}
                    onChange={(e) => setForm({ ...form, patient_name: e.target.value })}
                    placeholder="e.g. Ramesh Kumar"
                    className="w-full px-4 py-3 rounded-xl border border-white/20 bg-[#102E3D] text-sm text-[#FFFFFF] placeholder-[#AEC8CF]/60 focus:outline-none focus:border-[#45DDC8] focus:ring-2 focus:ring-[#45DDC8]/20 transition-all"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#FFFFFF] mb-1.5">
                      Phone Number <span className="text-[#45DDC8]">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="w-full px-4 py-3 rounded-xl border border-white/20 bg-[#102E3D] text-sm text-[#FFFFFF] placeholder-[#AEC8CF]/60 focus:outline-none focus:border-[#45DDC8] focus:ring-2 focus:ring-[#45DDC8]/20 transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#FFFFFF] mb-1.5">
                      Email Address (Optional)
                    </label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="patient@email.com"
                      className="w-full px-4 py-3 rounded-xl border border-white/20 bg-[#102E3D] text-sm text-[#FFFFFF] placeholder-[#AEC8CF]/60 focus:outline-none focus:border-[#45DDC8] focus:ring-2 focus:ring-[#45DDC8]/20 transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#FFFFFF] mb-1.5">
                      Preferred Location <span className="text-[#45DDC8]">*</span>
                    </label>
                    <select
                      value={form.preferred_location}
                      onChange={(e) => handleLocationChange(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-white/20 bg-[#102E3D] text-sm text-[#FFFFFF] focus:outline-none focus:border-[#45DDC8] transition-all cursor-pointer"
                    >
                      <option value={SHALBY_LOCATION.selectValue} className="bg-[#102E3D] text-white">
                        {SHALBY_LOCATION.selectValue}
                      </option>
                      <option value={UMEED_LOCATION.selectValue} className="bg-[#102E3D] text-white">
                        {UMEED_LOCATION.selectValue}
                      </option>
                      <option value={ONLINE_CONSULTATION_OPTION} className="bg-[#102E3D] text-white">
                        {ONLINE_CONSULTATION_OPTION}
                      </option>
                    </select>
                    <p className="text-[11px] text-[#45DDC8] mt-1.5">{timingsHelper}</p>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#FFFFFF] mb-1.5">
                      Condition / Concern
                    </label>
                    <select
                      value={form.cancer_type}
                      onChange={(e) => setForm({ ...form, cancer_type: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-white/20 bg-[#102E3D] text-sm text-[#FFFFFF] focus:outline-none focus:border-[#45DDC8] transition-all cursor-pointer"
                    >
                      <option value="General Cancer Consultation" className="bg-[#102E3D] text-white">
                        General Cancer Consultation
                      </option>
                      <option value="Breast Cancer Surgery" className="bg-[#102E3D] text-white">
                        Breast Cancer Surgery
                      </option>
                      <option value="Colorectal & GI Surgery" className="bg-[#102E3D] text-white">
                        Colorectal &amp; GI Surgery
                      </option>
                      <option value="Head & Neck Oncology" className="bg-[#102E3D] text-white">
                        Head &amp; Neck Oncology
                      </option>
                      <option value="Liver or Pancreatic Tumor" className="bg-[#102E3D] text-white">
                        Liver or Pancreatic Tumor
                      </option>
                      <option value="Desarda / Inguinal Hernia Consultation" className="bg-[#102E3D] text-white">
                        Desarda / Inguinal Hernia Consultation
                      </option>
                      <option value="Second Opinion / Reports Review" className="bg-[#102E3D] text-white">
                        Second Opinion / Reports Review
                      </option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#FFFFFF] mb-1.5">
                      Preferred Date (Optional)
                    </label>
                    <input
                      type="date"
                      value={form.preferred_date}
                      onChange={(e) => handleDateChange(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-white/20 bg-[#102E3D] text-sm text-[#FFFFFF] focus:outline-none focus:border-[#45DDC8] transition-all"
                    />
                    {slotInfo.isClosedOnSelectedDate && (
                      <p className="text-[11px] text-amber-300 mt-1.5">{slotInfo.closedMessage}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#FFFFFF] mb-1.5">
                      Preferred Time Slot (Optional)
                    </label>
                    <select
                      value={form.preferred_time}
                      disabled={slotInfo.isClosedOnSelectedDate}
                      onChange={(e) => setForm({ ...form, preferred_time: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-white/20 bg-[#102E3D] text-sm text-[#FFFFFF] focus:outline-none focus:border-[#45DDC8] transition-all cursor-pointer disabled:opacity-50"
                    >
                      <option value="" className="bg-[#102E3D] text-white">
                        Select time slot (Optional)
                      </option>
                      {slotInfo.slots.map((slot) => (
                        <option key={slot} value={slot} className="bg-[#102E3D] text-white">
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#FFFFFF] mb-1.5">
                    Medical Summary or Query
                  </label>
                  <textarea
                    rows={3}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Briefly describe symptoms, stage, prior treatments, or specific questions..."
                    className="w-full px-4 py-3 rounded-xl border border-white/20 bg-[#102E3D] text-sm text-[#FFFFFF] placeholder-[#AEC8CF]/60 focus:outline-none focus:border-[#45DDC8] focus:ring-2 focus:ring-[#45DDC8]/20 transition-all"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting || slotInfo.isClosedOnSelectedDate}
                  className="w-full bg-[#17665F] hover:bg-[#124F4A] text-[#FFFFFF] py-3.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer active:scale-98 disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-[#45DDC8]" />
                      <span>Registering Consultation...</span>
                    </>
                  ) : (
                    <>
                      <Calendar className="w-4 h-4 text-[#45DDC8]" />
                      <span>Submit Appointment Request</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
