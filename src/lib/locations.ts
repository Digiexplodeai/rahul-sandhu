export interface LocationTiming {
  days: string;
  hours: string;
}

export interface PracticeLocation {
  id: "shalby" | "umeed";
  name: string;
  selectValue: string;
  shortName: string;
  departmentOrPositioning: string;
  address: string;
  shortAddress: string;
  streetAddress: string;
  addressLocality: string;
  addressRegion: string;
  postalCode: string;
  timings: LocationTiming[];
  timingsSummary: string;
  phone: string;
  phoneHref: string;
  whatsapp: string;
  whatsappMessage: string;
  mapsQuery: string;
  mapsDirectionsUrl: string;
  mapsEmbedUrl: string;
  badge: string;
  isNew?: boolean;
  punjabiName?: string;
  punjabiTagline?: string;
  englishTagline?: string;
  services?: string[];
}

export const ONLINE_CONSULTATION_OPTION = "Online / Video Consultation";

export const DOCTOR_CREDENTIALS = {
  name: "Lt Col (Dr) Rahul Sandhu",
  degrees: "MBBS, MS (AFMC Pune), DNB, Fellowship in Surgical Oncology from TMH, FIAGES, FMAS, DMAS",
  designation: "Consultant General and Laparoscopic Surgeon and Oncosurgeon",
  email: "drsand.rahul@gmail.com",
  phone: "+91 98889 70519",
  phoneHref: "tel:+919888970519",
  whatsappNumber: "919888970519",
};

export const PRACTICE_LOCATIONS: PracticeLocation[] = [
  {
    id: "shalby",
    name: "Shalby Hospital, Mohali",
    selectValue: "Shalby Hospital, Mohali",
    shortName: "Shalby Hospital, Mohali",
    departmentOrPositioning: "Department of Surgical Oncology",
    address: "Mohali Stadium Road, Near PCA Stadium, Phase 9, Sector 63, SAS Nagar, Punjab 160062",
    shortAddress: "Phase 9, Sector 63, SAS Nagar",
    streetAddress: "Mohali Stadium Rd, near PCA Stadium, Phase 9, Sector 63",
    addressLocality: "Sahibzada Ajit Singh Nagar, Mohali",
    addressRegion: "Punjab",
    postalCode: "160062",
    timings: [
      { days: "Monday – Saturday", hours: "9:00 AM – 5:00 PM" },
    ],
    timingsSummary: "Mon – Sat: 9:00 AM – 5:00 PM",
    phone: "+91 98889 70519",
    phoneHref: "tel:+919888970519",
    whatsapp: "https://wa.me/919888970519?text=Hello%20Dr.%20Rahul%20Sandhu,%20I%20would%20like%20to%20enquire%20about%20a%20cancer%20consultation%20at%20Shalby%20Hospital.",
    whatsappMessage: "Hello Dr. Rahul Sandhu, I would like to enquire about a cancer consultation at Shalby Hospital.",
    mapsQuery: "Shalby+Hospital+Mohali",
    mapsDirectionsUrl: "https://maps.google.com/?q=Shalby+Hospital+Mohali",
    mapsEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3430.730248430634!2d76.73264637651034!3d30.697858088924043!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390fee7bf568dc65%3A0x64e03507dcb0653c!2sShalby%20Hospital%20Mohali!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin",
    badge: "Verified Facility",
    isNew: false,
  },
  {
    id: "umeed",
    name: "Umeed Clinic, Phase 11, Mohali",
    selectValue: "Umeed Clinic, Phase 11, Mohali",
    shortName: "Umeed Clinic, Phase 11",
    departmentOrPositioning: "Complete Healthcare & Cancer Care",
    address: "Umeed Clinic, 640 A HIG, Phase 11, Tarf Kumbra, Sahibzada Ajit Singh Nagar, Punjab 160062",
    shortAddress: "640 A HIG, Phase 11, Tarf Kumbra, SAS Nagar",
    streetAddress: "Umeed Clinic, 640 A HIG, Phase 11, Tarf Kumbra",
    addressLocality: "Sahibzada Ajit Singh Nagar",
    addressRegion: "Punjab",
    postalCode: "160062",
    timings: [
      { days: "Monday – Saturday", hours: "5:00 PM – 8:00 PM" },
      { days: "Sunday", hours: "10:00 AM – 1:00 PM" },
    ],
    timingsSummary: "Mon–Sat: 5:00 PM – 8:00 PM | Sun: 10:00 AM – 1:00 PM",
    phone: "+91 98889 70519",
    phoneHref: "tel:+919888970519",
    whatsapp: "https://wa.me/919888970519?text=Hello%20Dr%20Rahul%20Sandhu,%20I%20would%20like%20to%20book%20an%20appointment%20at%20Umeed%20Clinic,%20Phase%2011,%20Mohali.",
    whatsappMessage: "Hello Dr Rahul Sandhu, I would like to book an appointment at Umeed Clinic, Phase 11, Mohali.",
    mapsQuery: "30.680400715783684,76.74562089766546",
    mapsDirectionsUrl: "https://www.google.com/maps?cid=13377986693851943835",
    mapsEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1715.675468476833!2d76.74562089766546!3d30.680400715783684!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390fed48301a5c03%3A0xb9a82804b8f2939b!2sUmeed%20clinic!5e0!3m2!1sen!2sin!4v1796285817707!5m2!1sen!2sin",
    badge: "New",
    isNew: true,
    punjabiName: "ਉਮੀਦ",
    punjabiTagline: "ਇੱਕ ਨਵੀਂ ਉਮੀਦ, ਤੰਦਰੁਸਤੀ ਵੱਲ",
    englishTagline: "Compassionate Care. Better Health. Happier You.",
    services: [
      "Cancer Care & Support",
      "General Healthcare",
      "Wellness & Preventive Care",
      "Expert Consultation",
    ],
  },
];

export const SHALBY_LOCATION = PRACTICE_LOCATIONS[0];
export const UMEED_LOCATION = PRACTICE_LOCATIONS[1];

export function getLocationByValue(value?: string): PracticeLocation | undefined {
  if (!value) return undefined;
  const normalized = value.toLowerCase();
  if (normalized.includes("umeed")) return UMEED_LOCATION;
  if (normalized.includes("shalby")) return SHALBY_LOCATION;
  return undefined;
}

export function getLocationTimingsHelper(locationValue: string): string {
  if (locationValue === ONLINE_CONSULTATION_OPTION) {
    return "Flexible online slots arranged by coordinator (Mon – Sun)";
  }
  const loc = getLocationByValue(locationValue);
  if (!loc) return SHALBY_LOCATION.timingsSummary;
  if (loc.id === "umeed") {
    return "Mon–Sat 5–8 PM, Sun 10 AM–1 PM";
  }
  return "Mon–Sat 9 AM–5 PM";
}

export function isSundayDate(dateStr?: string): boolean {
  if (!dateStr) return false;
  const parsed = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return false;
  return parsed.getDay() === 0;
}

export function getTimeSlotsForLocation(locationValue: string, dateStr?: string): {
  slots: string[];
  isClosedOnSelectedDate: boolean;
  closedMessage?: string;
} {
  if (locationValue === ONLINE_CONSULTATION_OPTION) {
    return {
      slots: [
        "Morning (10:00 AM – 1:00 PM)",
        "Afternoon (2:00 PM – 5:00 PM)",
        "Evening (5:00 PM – 8:00 PM)",
      ],
      isClosedOnSelectedDate: false,
    };
  }

  const loc = getLocationByValue(locationValue) || SHALBY_LOCATION;
  const sunday = isSundayDate(dateStr);

  if (loc.id === "shalby") {
    if (sunday) {
      return {
        slots: [],
        isClosedOnSelectedDate: true,
        closedMessage:
          "Shalby Hospital OPD is closed on Sundays (Mon–Sat 9 AM–5 PM). Please select Monday–Saturday, or choose Umeed Clinic for Sunday morning (10 AM–1 PM).",
      };
    }
    return {
      slots: [
        "09:00 AM – 11:00 AM",
        "11:00 AM – 01:00 PM",
        "01:00 PM – 03:00 PM",
        "03:00 PM – 05:00 PM",
      ],
      isClosedOnSelectedDate: false,
    };
  }

  // Umeed Clinic
  if (sunday) {
    return {
      slots: [
        "10:00 AM – 11:00 AM (Sunday)",
        "11:00 AM – 12:00 PM (Sunday)",
        "12:00 PM – 01:00 PM (Sunday)",
      ],
      isClosedOnSelectedDate: false,
    };
  }

  return {
    slots: [
      "05:00 PM – 06:00 PM",
      "06:00 PM – 07:00 PM",
      "07:00 PM – 08:00 PM",
    ],
    isClosedOnSelectedDate: false,
  };
}
