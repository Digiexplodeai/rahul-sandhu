import React from "react";
import {
  DOCTOR_CREDENTIALS,
  SHALBY_LOCATION,
  UMEED_LOCATION,
} from "@/lib/locations";

export default function DoctorSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Physician",
        "@id": "https://drrahulsandhu.com/#physician",
        name: DOCTOR_CREDENTIALS.name,
        jobTitle: DOCTOR_CREDENTIALS.designation,
        description:
          "Lt Col (Dr) Rahul Sandhu is a Consultant General and Laparoscopic Surgeon and Surgical Oncologist with over 15 years of experience in clinical surgery, military medicine, and advanced cancer procedures. Former Armed Forces Surgical Specialist and Fellowship trained at Homi Bhabha Cancer Hospital & Research Centre (Tata Memorial Centre). Practising at Shalby Hospital, Mohali and Umeed Clinic, Phase 11, Mohali.",
        image: "https://drrahulsandhu.com/images/Dr-Rahul-Sandhu-original.jpeg",
        telephone: DOCTOR_CREDENTIALS.phone,
        email: DOCTOR_CREDENTIALS.email,
        url: "https://drrahulsandhu.com",
        medicalSpecialty: [
          "Surgical Oncology",
          "General and Laparoscopic Surgery",
          "Oncoplastic Breast Surgery",
          "Gastrointestinal Surgery",
          "Minimally Invasive Surgery",
        ],
        alumniOf: [
          {
            "@type": "EducationalOrganization",
            name: "Armed Forces Medical College (AFMC), Pune",
          },
          {
            "@type": "EducationalOrganization",
            name: "Indira Gandhi Medical College (IGMC), Shimla",
          },
          {
            "@type": "EducationalOrganization",
            name: "Homi Bhabha Cancer Hospital and Research Centre (HBCHRC), Punjab",
          },
        ],
        workLocation: [
          {
            "@type": "Hospital",
            name: SHALBY_LOCATION.name,
            telephone: SHALBY_LOCATION.phone,
            address: {
              "@type": "PostalAddress",
              streetAddress: SHALBY_LOCATION.streetAddress,
              addressLocality: SHALBY_LOCATION.addressLocality,
              addressRegion: SHALBY_LOCATION.addressRegion,
              postalCode: SHALBY_LOCATION.postalCode,
              addressCountry: "IN",
            },
            openingHoursSpecification: [
              {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: [
                  "Monday",
                  "Tuesday",
                  "Wednesday",
                  "Thursday",
                  "Friday",
                  "Saturday",
                ],
                opens: "09:00",
                closes: "17:00",
              },
            ],
          },
          {
            "@type": "MedicalClinic",
            name: UMEED_LOCATION.name,
            alternateName: "Umeed Clinic (ਉਮੀਦ)",
            slogan: UMEED_LOCATION.englishTagline,
            telephone: UMEED_LOCATION.phone,
            address: {
              "@type": "PostalAddress",
              streetAddress: UMEED_LOCATION.streetAddress,
              addressLocality: UMEED_LOCATION.addressLocality,
              addressRegion: UMEED_LOCATION.addressRegion,
              postalCode: UMEED_LOCATION.postalCode,
              addressCountry: "IN",
            },
            openingHoursSpecification: [
              {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: [
                  "Monday",
                  "Tuesday",
                  "Wednesday",
                  "Thursday",
                  "Friday",
                  "Saturday",
                ],
                opens: "17:00",
                closes: "20:00",
              },
              {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: ["Sunday"],
                opens: "10:00",
                closes: "13:00",
              },
            ],
          },
        ],
      },
      {
        "@type": "MedicalClinic",
        "@id": "https://drrahulsandhu.com/#umeed-clinic",
        name: UMEED_LOCATION.name,
        alternateName: "Umeed Clinic",
        description:
          "Umeed Clinic in Phase 11, Mohali — Complete Healthcare & Cancer Care by Lt Col (Dr) Rahul Sandhu.",
        telephone: UMEED_LOCATION.phone,
        url: "https://drrahulsandhu.com/contact?location=umeed",
        address: {
          "@type": "PostalAddress",
          streetAddress: UMEED_LOCATION.streetAddress,
          addressLocality: UMEED_LOCATION.addressLocality,
          addressRegion: UMEED_LOCATION.addressRegion,
          postalCode: UMEED_LOCATION.postalCode,
          addressCountry: "IN",
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
            ],
            opens: "17:00",
            closes: "20:00",
          },
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Sunday"],
            opens: "10:00",
            closes: "13:00",
          },
        ],
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
