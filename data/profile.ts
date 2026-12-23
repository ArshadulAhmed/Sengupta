export const doctor = {
  name: "Dr. Soumik Sengupta",
  degrees: "MBBS, MD (Psychiatry)",
  title: "Psychiatrist",
  location: "Assam, India",
  about:
    "Dr. Soumik Sengupta is a psychiatrist, medical educator and researcher with a documented academic career in psychiatry spanning more than a decade. His work brings together clinical practice, postgraduate medical education and research into mental health.",
  medicityProfile:
    "https://medicityguwahatihospital.com/doctors/60ac0f54-2d1f-4d2c-ae1d-d6e61d342ca1",
  appointmentPhone: "+91 84864 83479",
  appointmentNumber: "+918486483479",
} as const;

export const institutions = [
  {
    name: "LGB Regional Institute of Mental Health",
    shortName: "LGBRIMH",
    location: "Tezpur, Assam",
    description:
      "Documented as Associate Professor of Psychiatry and Academic In-charge in an institutional office order dated 19 May 2025.",
    role: "Academic affiliation",
    url: "https://www.lgbrimh.gov.in/",
    source: "https://www.lgbrimh.gov.in/resources/2025/notification/leave_cancellation.pdf",
  },
  {
    name: "Medicity Guwahati",
    shortName: "Medicity",
    location: "Guwahati, Assam",
    description:
      "Listed by the hospital as a Senior Consultant in its Department of Psychiatry.",
    role: "Clinical affiliation",
    url: doctor.medicityProfile,
    source: doctor.medicityProfile,
  },
  {
    name: "Bodoland Regional Institute of Medical Sciences & Research Centre",
    shortName: "BRIMS & RC",
    location: "Rowta, Udalguri, Assam",
    description:
      "Listed in the institute’s doctors directory as a psychiatrist with MBBS and MD (Psychiatry) qualifications.",
    role: "Clinical affiliation",
    url: "https://brimsrc.org/doctors/",
    source: "https://brimsrc.org/doctors/",
  },
] as const;

export const milestones = [
  {
    year: "2015",
    title: "Assistant Professor, Psychiatry",
    description: "Published clinical research while affiliated with LGBRIMH, Tezpur.",
    source: "https://www.ojpas.com/2015_6_62-64_fulltext.html",
  },
  {
    year: "2022",
    title: "Nodal Officer, MD Psychiatry admissions",
    description: "Coordinated postgraduate admission activities in psychiatry at LGBRIMH.",
    source: "https://lgbrimh.gov.in/resources/2022/admission/MDnotification_2022.pdf",
  },
  {
    year: "2023",
    title: "Community mental health research",
    description: "Co-authored a study on district-level patterns of mental and substance use disorders in Assam.",
    source: "https://pubmed.ncbi.nlm.nih.gov/38298868/",
  },
  {
    year: "2025",
    title: "Associate Professor & Academic In-charge",
    description: "Documented academic responsibilities in an official LGBRIMH office order.",
    source: "https://www.lgbrimh.gov.in/resources/2025/notification/leave_cancellation.pdf",
  },
] as const;
