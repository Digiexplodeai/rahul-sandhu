"use client";

import React, { useState } from "react";
import { Phone, MessageCircle, Calendar, MapPin, Navigation, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { PRACTICE_LOCATIONS, DOCTOR_CREDENTIALS } from "@/lib/locations";

export default function FloatingMobileBar() {
  const [isLocationSheetOpen, setIsLocationSheetOpen] = useState(false);

  const openAppointmentModal = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("open-appointment-modal"));
    }
  };

  return (
    <>
      <AnimatePresence>
        {isLocationSheetOpen && (
          <div className="md:hidden fixed inset-0 z-50 flex items-end justify-center">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsLocationSheetOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            />
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 300 }}
              className="relative w-full bg-[#142B3D] text-[#FAFBF9] rounded-t-2xl border-t border-white/15 p-5 pb-7 shadow-2xl z-10 space-y-3"
            >
              <div className="flex items-center justify-between pb-2 border-b border-white/10">
                <div>
                  <h3 className="font-serif text-base font-bold text-white">
                    Choose Practice Location
                  </h3>
                  <p className="text-[11px] text-[#D6DFE4]/75">
                    Select a clinic to open driving directions
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsLocationSheetOpen(false)}
                  aria-label="Close location chooser"
                  className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-[#D6DFE4] hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-2.5">
                {PRACTICE_LOCATIONS.map((loc) => (
                  <a
                    key={loc.id}
                    href={loc.mapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setIsLocationSheetOpen(false)}
                    className="flex items-start justify-between gap-3 p-3.5 rounded-xl bg-[#1A3449] border border-white/15 hover:border-[#45DDC8]/50 transition-colors"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-sm text-white">{loc.name}</span>
                        {loc.isNew && (
                          <span className="px-1.5 py-0.5 rounded bg-[#17665F] text-[#45DDC8] text-[9px] font-semibold uppercase tracking-wider">
                            {loc.badge}
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-[#D6DFE4]/80">{loc.address}</p>
                      <p className="text-[11px] text-[#45DDC8] font-medium">{loc.timingsSummary}</p>
                    </div>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-[#17665F] text-white text-[10px] font-semibold uppercase tracking-wider shrink-0 mt-1">
                      <Navigation className="w-3 h-3" />
                      <span>Directions</span>
                    </span>
                  </a>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#142B3D]/98 backdrop-blur-md border-t border-white/10 px-3 py-2 shadow-2xl safe-area-inset-bottom">
        <div className="grid grid-cols-4 gap-2 text-center">
          {/* Call */}
          <a
            href={DOCTOR_CREDENTIALS.phoneHref}
            id="mobile-action-call"
            aria-label="Call Dr Rahul Sandhu"
            className="flex flex-col items-center justify-center py-1 text-[#D6DFE4] hover:text-white transition-colors"
          >
            <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-[#FAFBF9] mb-1">
              <Phone className="w-4 h-4" />
            </div>
            <span className="text-[10px] font-medium tracking-wide">Call</span>
          </a>

          {/* WhatsApp */}
          <a
            href={`https://wa.me/${DOCTOR_CREDENTIALS.whatsappNumber}?text=Hello%20Dr.%20Rahul%20Sandhu,%20I%20would%20like%20to%20enquire%20about%20a%20consultation.`}
            target="_blank"
            rel="noopener noreferrer"
            id="mobile-action-whatsapp"
            aria-label="WhatsApp Consultation"
            className="flex flex-col items-center justify-center py-1 text-[#D6DFE4] hover:text-white transition-colors"
          >
            <div className="w-8 h-8 rounded-full bg-[#25D366]/20 flex items-center justify-center text-[#25D366] mb-1">
              <MessageCircle className="w-4 h-4" />
            </div>
            <span className="text-[10px] font-medium tracking-wide">WhatsApp</span>
          </a>

          {/* Appointment */}
          <button
            type="button"
            onClick={openAppointmentModal}
            id="mobile-action-appointment"
            aria-label="Book Consultation"
            className="flex flex-col items-center justify-center py-1 text-[#FAFBF9] hover:text-white transition-colors cursor-pointer"
          >
            <div className="w-8 h-8 rounded-full bg-[#17665F] flex items-center justify-center text-white mb-1 shadow-xs">
              <Calendar className="w-4 h-4" />
            </div>
            <span className="text-[10px] font-semibold text-[#EEF2F1] tracking-wide">Book</span>
          </button>

          {/* Location Chooser */}
          <button
            type="button"
            onClick={() => setIsLocationSheetOpen(true)}
            id="mobile-action-location"
            aria-label="Choose Practice Location"
            className="flex flex-col items-center justify-center py-1 text-[#D6DFE4] hover:text-white transition-colors cursor-pointer"
          >
            <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-[#FAFBF9] mb-1">
              <MapPin className="w-4 h-4" />
            </div>
            <span className="text-[10px] font-medium tracking-wide">Location</span>
          </button>
        </div>
      </div>
    </>
  );
}
