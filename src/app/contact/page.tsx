"use client";

import React, { useState, useEffect } from "react";
import TopBar from "@/components/layout/TopBar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import {
  MapPin,
  Clock,
  Phone,
  Mail,
  Navigation,
  MessageCircle,
  Building2,
  ShieldCheck,
  CheckCircle2,
  Send,
  Loader2,
} from "lucide-react";
import { FadeUp } from "@/components/ui/motion";
import {
  PRACTICE_LOCATIONS,
  SHALBY_LOCATION,
  UMEED_LOCATION,
  ONLINE_CONSULTATION_OPTION,
  DOCTOR_CREDENTIALS,
  getLocationTimingsHelper,
  getTimeSlotsForLocation,
} from "@/lib/locations";

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submittedSummary, setSubmittedSummary] = useState<{
    location: string;
    timings: string;
  } | null>(null);

  const [form, setForm] = useState({
    patient_name: "",
    phone: "",
    email: "",
    preferred_location: SHALBY_LOCATION.selectValue,
    preferred_date: "",
    preferred_time: "",
    message: "",
  });

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      if (params.get("location")?.toLowerCase() === "umeed") {
        queueMicrotask(() => {
          setForm((prev) => ({
            ...prev,
            preferred_location: UMEED_LOCATION.selectValue,
            preferred_time: "",
          }));
        });
      }
    }
  }, []);

  const slotInfo = getTimeSlotsForLocation(form.preferred_location, form.preferred_date);
  const timingsHelper = getLocationTimingsHelper(form.preferred_location);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (slotInfo.isClosedOnSelectedDate) {
      setErrorMessage(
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
          patient_name: form.patient_name,
          phone: form.phone,
          email: form.email,
          preferred_location: form.preferred_location,
          preferred_date: form.preferred_date,
          preferred_time: form.preferred_time,
          cancer_type: "General Cancer Consultation",
          message: form.message,
          source: "contact-page",
        }),
      });

      if (res.ok) {
        setSubmittedSummary({ location: chosenLocation, timings: chosenTimings });
        setIsSent(true);
        setForm({
          patient_name: "",
          phone: "",
          email: "",
          preferred_location: chosenLocation,
          preferred_date: "",
          preferred_time: "",
          message: "",
        });
      } else {
        const errData = await res.json().catch(() => null);
        setErrorMessage(
          errData?.error || `Unable to submit online request. Please call ${DOCTOR_CREDENTIALS.phone} directly.`
        );
      }
    } catch {
      setErrorMessage(`Network issue occurred. Please call ${DOCTOR_CREDENTIALS.phone} directly.`);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen flex flex-col bg-[#FAFBF9]">
      <TopBar />
      <Navbar />

      {/* Compact Page Hero */}
      <section className="bg-[#142B3D] text-[#FAFBF9] py-12 lg:py-16 border-b border-white/10 overflow-hidden">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp delay={0.05}>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[#EEF2F1] text-xs font-semibold uppercase tracking-wider mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#45DDC8] animate-pulse" />
              <span>Consultation &amp; Practice Locations</span>
            </div>
          </FadeUp>
          <FadeUp delay={0.15}>
            <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-[#FAFBF9]">
              Clinic Locations &amp; Contact
            </h1>
          </FadeUp>
          <FadeUp delay={0.25}>
            <p className="text-sm sm:text-base text-[#D6DFE4]/85 max-w-2xl mt-3 font-sans leading-relaxed">
              Consult with Lt Col (Dr) Rahul Sandhu at Shalby Hospital (Phase 9) or Umeed Clinic (Phase 11), Mohali.
            </p>
          </FadeUp>
        </div>
      </section>

      {/* Main Two-Column Layout */}
      <section className="py-14 lg:py-20">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Column: Both Practice Locations & Maps */}
            <div className="lg:col-span-7 space-y-8">
              <div className="flex items-center gap-2 pb-3 border-b border-[#E2E7E4]">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#17665F]/10 text-[#17665F] text-xs font-semibold">
                  <Building2 className="w-4 h-4" />
                  <span>Practice Locations in Mohali</span>
                </div>
              </div>

              {PRACTICE_LOCATIONS.map((loc) => (
                <div key={loc.id} className="space-y-4">
                  <div className="bg-white rounded-2xl border border-[#E2E7E4] p-6 sm:p-7 shadow-xs space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-3 border-b border-[#E2E7E4]">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#142B3D]">
                            {loc.name}
                          </h2>
                          {loc.punjabiName && (
                            <span className="font-gurmukhi text-sm font-semibold text-[#17665F]">
                              ({loc.punjabiName})
                            </span>
                          )}
                          {loc.isNew && (
                            <span className="px-2 py-0.5 rounded-full bg-[#17665F] text-white text-[10px] font-semibold uppercase tracking-wider">
                              {loc.badge}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-[#17665F] font-semibold mt-0.5">
                          {loc.departmentOrPositioning}
                        </p>
                        {loc.punjabiTagline && (
                          <p className="font-gurmukhi text-xs text-[#5C707A] mt-1">
                            {loc.punjabiTagline}
                          </p>
                        )}
                      </div>

                      <a
                        href={loc.mapsDirectionsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="border border-[#142B3D]/30 hover:border-[#142B3D] text-[#142B3D] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider shrink-0 self-start sm:self-auto transition-colors"
                      >
                        <Navigation className="w-3.5 h-3.5" />
                        <span>Directions</span>
                      </a>
                    </div>

                    <div className="space-y-3 text-xs sm:text-sm text-[#283941]">
                      <div className="flex items-start gap-2.5">
                        <MapPin className="w-4 h-4 text-[#17665F] shrink-0 mt-0.5" />
                        <span>{loc.address}</span>
                      </div>

                      <div className="flex items-start gap-2.5">
                        <Clock className="w-4 h-4 text-[#17665F] shrink-0 mt-0.5" />
                        <div>
                          <p className="font-semibold text-[#142B3D]">Consultation Hours:</p>
                          {loc.timings.map((t) => (
                            <p key={t.days} className="text-xs text-[#5C707A]">
                              {t.days}: {t.hours}
                            </p>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center gap-2.5">
                        <Phone className="w-4 h-4 text-[#17665F] shrink-0" />
                        <span>Direct: </span>
                        <a href={loc.phoneHref} className="font-semibold text-[#142B3D] hover:text-[#17665F]">
                          {loc.phone}
                        </a>
                      </div>

                      <div className="flex items-center gap-2.5">
                        <Mail className="w-4 h-4 text-[#17665F] shrink-0" />
                        <span>Email: </span>
                        <a href={`mailto:${DOCTOR_CREDENTIALS.email}`} className="text-[#142B3D] hover:text-[#17665F]">
                          {DOCTOR_CREDENTIALS.email}
                        </a>
                      </div>

                      {loc.services && loc.services.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {loc.services.map((svc) => (
                            <span
                              key={svc}
                              className="px-2.5 py-1 rounded-full bg-[#EEF2F1] text-[#142B3D] text-[11px] font-medium"
                            >
                              {svc}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="pt-3 border-t border-[#E2E7E4] flex flex-wrap gap-3">
                      <a
                        href={loc.phoneHref}
                        className="bg-[#17665F] hover:bg-[#124F4A] text-white px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider flex items-center gap-2 transition-colors"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        <span>{loc.id === "shalby" ? "Call Hospital OPD" : "Call Umeed Clinic"}</span>
                      </a>

                      <a
                        href={loc.whatsapp}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-[#25D366] hover:bg-[#20ba5a] text-white px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider flex items-center gap-2 transition-colors shadow-xs"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>WhatsApp Assistant</span>
                      </a>
                    </div>
                  </div>

                  {/* Map Embed */}
                  <div className="rounded-2xl overflow-hidden border border-[#E2E7E4] h-64 bg-[#EEF2F1]">
                    <iframe
                      title={`${loc.name} Map Location`}
                      src={loc.mapsEmbedUrl}
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen={false}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Right Column: Consultation Request Form */}
            <div className="lg:col-span-5 bg-white rounded-2xl border border-[#E2E7E4] p-6 sm:p-8 shadow-xs lg:sticky lg:top-28">
              <div className="mb-6">
                <h2 className="font-serif text-2xl font-bold text-[#142B3D]">
                  Request an Appointment
                </h2>
                <p className="text-xs sm:text-sm text-[#5C707A] mt-1">
                  Submit your details and our team will get in touch to confirm your consultation slot.
                </p>
              </div>

              {isSent ? (
                <div className="py-8 text-center space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-[#17665F] mx-auto" />
                  <h3 className="font-serif text-xl font-bold text-[#142B3D]">
                    Enquiry Submitted
                  </h3>
                  <p className="text-xs text-[#5C707A] max-w-sm mx-auto leading-relaxed">
                    Thank you. Your consultation request has been routed directly to our clinic coordinator
                    {submittedSummary ? (
                      <>
                        {" "}
                        for <strong className="text-[#142B3D]">{submittedSummary.location}</strong> (
                        <span className="text-[#17665F] font-medium">{submittedSummary.timings}</span>)
                      </>
                    ) : null}
                    . We will call you shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setIsSent(false)}
                    className="border border-[#142B3D]/30 hover:border-[#142B3D] text-[#142B3D] px-6 py-2 rounded-full text-xs font-semibold uppercase tracking-wider mt-2 cursor-pointer"
                  >
                    Submit Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {errorMessage && (
                    <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 text-amber-800 text-xs font-medium">
                      {errorMessage}
                    </div>
                  )}

                  <div>
                    <label htmlFor="patient_name" className="block text-xs font-semibold text-[#142B3D] mb-1">
                      Patient Full Name <span className="text-[#17665F]">*</span>
                    </label>
                    <input
                      id="patient_name"
                      type="text"
                      required
                      value={form.patient_name}
                      onChange={(e) => setForm({ ...form, patient_name: e.target.value })}
                      placeholder="e.g. Jaswinder Singh"
                      className="form-input-luxury"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label htmlFor="phone" className="block text-xs font-semibold text-[#142B3D] mb-1">
                        Phone Number <span className="text-[#17665F]">*</span>
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+91 98889 70519"
                        className="form-input-luxury"
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-xs font-semibold text-[#142B3D] mb-1">
                        Email Address
                      </label>
                      <input
                        id="email"
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="patient@gmail.com"
                        className="form-input-luxury"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="preferred_location" className="block text-xs font-semibold text-[#142B3D] mb-1">
                      Preferred Location <span className="text-[#17665F]">*</span>
                    </label>
                    <select
                      id="preferred_location"
                      value={form.preferred_location}
                      onChange={(e) => {
                        setErrorMessage(null);
                        setForm({
                          ...form,
                          preferred_location: e.target.value,
                          preferred_time: "",
                        });
                      }}
                      className="form-input-luxury bg-white"
                    >
                      <option value={SHALBY_LOCATION.selectValue}>{SHALBY_LOCATION.selectValue}</option>
                      <option value={UMEED_LOCATION.selectValue}>{UMEED_LOCATION.selectValue}</option>
                      <option value={ONLINE_CONSULTATION_OPTION}>{ONLINE_CONSULTATION_OPTION}</option>
                    </select>
                    <p className="text-[11px] text-[#17665F] font-medium mt-1">{timingsHelper}</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label htmlFor="preferred_date" className="block text-xs font-semibold text-[#142B3D] mb-1">
                        Preferred Date (Optional)
                      </label>
                      <input
                        id="preferred_date"
                        type="date"
                        value={form.preferred_date}
                        onChange={(e) => {
                          setErrorMessage(null);
                          setForm({ ...form, preferred_date: e.target.value, preferred_time: "" });
                        }}
                        className="form-input-luxury"
                      />
                      {slotInfo.isClosedOnSelectedDate && (
                        <p className="text-[11px] text-amber-700 mt-1">{slotInfo.closedMessage}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="preferred_time" className="block text-xs font-semibold text-[#142B3D] mb-1">
                        Preferred Time Slot (Optional)
                      </label>
                      <select
                        id="preferred_time"
                        value={form.preferred_time}
                        disabled={slotInfo.isClosedOnSelectedDate}
                        onChange={(e) => setForm({ ...form, preferred_time: e.target.value })}
                        className="form-input-luxury bg-white disabled:opacity-50"
                      >
                        <option value="">Select time slot (Optional)</option>
                        {slotInfo.slots.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-xs font-semibold text-[#142B3D] mb-1">
                      Clinical Concern or Symptoms
                    </label>
                    <textarea
                      id="message"
                      rows={3}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Briefly describe your biopsy status, symptoms, or surgery questions..."
                      className="form-input-luxury"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting || slotInfo.isClosedOnSelectedDate}
                    className="w-full bg-[#17665F] hover:bg-[#124F4A] text-white h-12 rounded-xl text-xs sm:text-sm font-semibold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer mt-2 transition-colors disabled:opacity-70"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Submitting Request...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Request Consultation</span>
                      </>
                    )}
                  </button>

                  <p className="text-[11px] text-[#5C707A] text-center pt-1">
                    Need immediate scheduling? Call{" "}
                    <a href={DOCTOR_CREDENTIALS.phoneHref} className="font-bold text-[#142B3D] hover:text-[#17665F] underline">
                      {DOCTOR_CREDENTIALS.phone}
                    </a>
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Confidentiality Notice */}
      <div className="py-6 bg-white border-t border-[#E2E7E4] text-center text-xs text-[#5C707A] px-4">
        <div className="max-w-2xl mx-auto flex items-center justify-center gap-2">
          <ShieldCheck className="w-4 h-4 text-[#17665F] shrink-0" />
          <span>
            All patient enquiries and clinical details are handled with strict medical confidentiality.
          </span>
        </div>
      </div>

      <Footer />
    </main>
  );
}
