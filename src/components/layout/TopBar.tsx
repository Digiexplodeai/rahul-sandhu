"use client";

import React from "react";
import { MapPin, Phone, Clock } from "lucide-react";
import {
  PRACTICE_LOCATIONS,
  SHALBY_LOCATION,
  UMEED_LOCATION,
  DOCTOR_CREDENTIALS,
} from "@/lib/locations";

interface TopBarProps {
  location?: string;
  phone?: string;
  hours?: string;
}

export default function TopBar({
  location,
  phone = DOCTOR_CREDENTIALS.phone,
  hours,
}: TopBarProps) {
  const combinedLocation =
    location && location !== SHALBY_LOCATION.name
      ? location
      : `${SHALBY_LOCATION.shortName} | ${UMEED_LOCATION.name}`;

  const combinedHours =
    hours && hours !== SHALBY_LOCATION.timingsSummary
      ? hours
      : `Shalby: 9 AM–5 PM | Umeed: 5–8 PM (Sun 10 AM–1 PM)`;

  return (
    <div className="bg-[#142B3D] text-[#D6DFE4] text-[11px] sm:text-xs py-2 px-4 border-b border-white/10 font-sans tracking-wide">
      <div className="max-w-[1240px] mx-auto flex items-center justify-between gap-4">
        {/* Left: Practice Locations & Direct Call */}
        <div className="flex items-center gap-3 sm:gap-5 min-w-0">
          <div className="flex items-center gap-1.5 text-[#D6DFE4]/90 min-w-0">
            <MapPin className="w-3.5 h-3.5 text-[#45DDC8] shrink-0" />
            <span className="hidden sm:inline truncate">{combinedLocation}</span>
            <span className="sm:hidden flex flex-col leading-tight">
              <span className="truncate">{PRACTICE_LOCATIONS[0].shortName}</span>
              <span className="text-[10px] text-[#45DDC8] truncate">{PRACTICE_LOCATIONS[1].name}</span>
            </span>
          </div>

          <span className="hidden sm:inline text-white/20">|</span>

          <a
            href={`tel:${phone.replace(/\s+/g, "")}`}
            className="hidden sm:flex items-center gap-1.5 text-[#D6DFE4]/90 hover:text-white transition-colors shrink-0"
          >
            <Phone className="w-3.5 h-3.5 text-[#45DDC8] shrink-0" />
            <span className="font-medium">{phone}</span>
          </a>
        </div>

        {/* Right: Clinic Hours */}
        <div className="hidden lg:flex items-center gap-1.5 text-[#D6DFE4]/80 text-[11px] shrink-0">
          <Clock className="w-3.5 h-3.5 text-[#45DDC8] shrink-0" />
          <span>{combinedHours}</span>
        </div>
      </div>
    </div>
  );
}
