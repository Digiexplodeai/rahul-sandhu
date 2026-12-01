"use client";

import React from "react";
import { MapPin, Clock, Phone, MessageCircle, Navigation, Calendar, Building2 } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { PRACTICE_LOCATIONS } from "@/lib/locations";

export default function PracticeLocationsSection() {
  const shouldReduceMotion = useReducedMotion();
  const luxuryEase = [0.22, 1, 0.36, 1] as const;

  const handleBookAtLocation = (locationSelectValue: string) => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("select-practice-location", { detail: { location: locationSelectValue } })
      );
      const contactEl = document.getElementById("contact");
      if (contactEl) {
        contactEl.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <section
      id="practice-locations"
      className="py-16 lg:py-20 bg-[#FAFBF9] border-t border-[#E2E7E4]"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.55, ease: luxuryEase }}
          className="max-w-2xl mb-10"
        >
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#17665F] mb-2">
            <Building2 className="w-3.5 h-3.5" />
            <span>Two Locations in Mohali</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#142B3D] tracking-tight">
            Our Practice Locations
          </h2>
          <p className="text-sm text-[#5C707A] mt-2 font-sans leading-relaxed">
            Consult with Lt Col (Dr) Rahul Sandhu at Shalby Hospital during daytime OPD hours or at Umeed Clinic in Phase 11 during evening &amp; Sunday hours.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {PRACTICE_LOCATIONS.map((loc, idx) => (
            <motion.div
              key={loc.id}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.55, delay: idx * 0.08, ease: luxuryEase }}
              className="bg-white rounded-2xl border border-[#E2E7E4] hover:border-[#17665F]/40 p-6 sm:p-7 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between space-y-5"
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3 pb-4 border-b border-[#E2E7E4]">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#142B3D]">
                        {loc.name}
                      </h3>
                      {loc.punjabiName && (
                        <span className="font-gurmukhi text-sm font-semibold text-[#17665F]">
                          ({loc.punjabiName})
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[#17665F] font-semibold mt-1">
                      {loc.departmentOrPositioning}
                    </p>
                    {loc.punjabiTagline && (
                      <p className="font-gurmukhi text-xs text-[#5C707A] mt-1">
                        {loc.punjabiTagline}
                      </p>
                    )}
                  </div>
                  <span
                    className={`px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider shrink-0 ${
                      loc.isNew
                        ? "bg-[#17665F] text-white"
                        : "bg-[#EEF2F1] text-[#17665F] border border-[#E2E7E4]"
                    }`}
                  >
                    {loc.badge}
                  </span>
                </div>

                <div className="space-y-3 text-xs sm:text-sm text-[#283941]">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#17665F] shrink-0 mt-0.5" />
                    <span>{loc.address}</span>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <Clock className="w-4 h-4 text-[#17665F] shrink-0 mt-0.5" />
                    <div className="space-y-0.5">
                      {loc.timings.map((t) => (
                        <p key={t.days} className="text-xs text-[#283941]">
                          <span className="font-semibold text-[#142B3D]">{t.days}:</span> {t.hours}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#E2E7E4] flex flex-wrap items-center gap-2.5">
                <a
                  href={loc.phoneHref}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#17665F] hover:bg-[#124F4A] text-white text-xs font-semibold uppercase tracking-wider transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call</span>
                </a>

                <a
                  href={loc.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#25D366] hover:bg-[#20ba5a] text-white text-xs font-semibold uppercase tracking-wider transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </a>

                <a
                  href={loc.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#142B3D]/25 hover:border-[#142B3D] text-[#142B3D] text-xs font-semibold uppercase tracking-wider transition-colors"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>Get Directions</span>
                </a>

                <button
                  type="button"
                  onClick={() => handleBookAtLocation(loc.selectValue)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#EEF2F1] hover:bg-[#E2E7E4] text-[#142B3D] text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
                >
                  <Calendar className="w-3.5 h-3.5 text-[#17665F]" />
                  <span>Book Consultation</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
