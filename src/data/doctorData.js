export const DOCTOR_PROFILE = {
  name: 'Dr. Pallavi Mittal',
  credentials: 'BDS, PGDHHM, PGDMLS, FAGE',
  fellowship: 'Fellowship in Implantology (Nagpur)',
  title: 'Dentist • Implantologist • Smile Design Specialist',
  experienceYears: 18,
  recommendationPercent: 99,
  recommendedCount: 848,
  totalResponses: 856,
  writtenStoriesCount: 87,
  clinicRating: 5,
  clinicRecommendations: 2025,
  consultationFee: 600,
  registration: {
    number: 'A18506',
    council: 'Maharashtra State Dental Council',
    year: '2010',
    verified: true,
  },
  membership: 'Indian Dental Association (IDA)',
  languages: ['English', 'Hindi', 'Bengali'],
  practoUrl: 'https://www.practo.com/kolkata/doctor/dr-pallavi-mittal-dentist/info',
  clinicPractoUrl:
    'https://www.practo.com/kolkata/clinic/holistic-ent-and-dental-superspeciality-clinic-lake-town',
  portraitPrimary: '/images/doctor-media-1.png',
  portraitSecondary: '/images/doctor-profile.jpg',
  portraitWide: '/images/doctor-media-2.jpg',
  bio: `Dr. Pallavi Mittal is a highly respected Dentist in Lake Town, Kolkata with 18 years of overall clinical experience. A dynamic practitioner well-regarded among her peer group, she combines precision dental care with a warm, reassuring chairside approach.`,
  bioExtended: `She completed her BDS from Vidya Shikshan Prasarak Mandal's Dental College & Research Centre (Lata Mangeshkar Medical College, Nagpur) under Nashik University, followed by a Fellowship in Implantology from Nagpur and FAGE from Manipal University. She also holds specialized postgraduate diplomas in Hospital & Healthcare Management (PGDHHM) and Medico-Legal Systems (PGDMLS) from Symbiosis Institute of Health Sciences, Pune, and brings rich clinical experience from private practices across Mangalore, Pune, and Kolkata.`,
  clinic: {
    name: 'Holistic ENT & Dental Superspeciality Clinic',
    shortName: 'Holistic Dental Clinic',
    addressLine: '#223, 147/1A, 1st Floor, Sananda Apartment, Block B',
    locality: 'Lake Town, Kolkata, West Bengal',
    fullAddress:
      '#223, 147/1A, 1st Floor, Sananda Apartment, Block B, Lake Town, Kolkata, West Bengal',
    coordinates: { lat: 22.6020364625585, lng: 88.40571641921997 },
    doctorTimings: 'Mon – Sat • 10:00 AM – 7:00 PM',
    clinicTimings: 'Mon – Sat • 10:00 AM – 8:00 PM',
    videoConsultAvailable: true,
  },
}

export const CREDENTIALS_INFO = {
  education: [
    {
      degree: 'BDS (Bachelor of Dental Surgery)',
      institution:
        "Vidya Shikshan Prasarak Mandal's Dental College & Research Centre (Lata Mangeshkar Medical College, Nagpur — Nashik University)",
      year: '2008',
      verified: true,
    },
    {
      degree: 'Post Graduate Diploma in Hospital & Healthcare Management',
      institution: 'Symbiosis Institute of Health Sciences, Pune',
      year: '2011',
      verified: true,
    },
    {
      degree: 'PGDMLS (Post Graduate Diploma in Medico-Legal Systems)',
      institution: 'Symbiosis Institute of Health Sciences, Pune',
      year: '2011',
      verified: true,
    },
    {
      degree: 'Fellowship in Implantology & FAGE',
      institution: 'Nagpur (Implantology) & Manipal University (FAGE)',
      year: 'Post-BDS Fellowship',
      verified: false,
    },
  ],
  awards: [
    {
      title: 'Gold Medal in Physiology',
      detail: 'Awarded under Nashik University for academic excellence',
      year: '2005',
    },
    {
      title: 'Best Publisher Award',
      detail: 'Recognized for scholarly & clinical publication excellence',
      year: '2012',
    },
  ],
  experience: [
    {
      role: 'Owner & Prime Consultant',
      organization: 'Holistic Dental Clinic / Holistic ENT & Dental Superspeciality Clinic, Kolkata',
      period: 'Dec 2012 – Present',
      highlight: true,
    },
    {
      role: 'Dental Consultant',
      organization: 'Private Dental Practices (Mangalore & Pune)',
      period: 'Sep 2011 – Sep 2012',
      highlight: false,
    },
    {
      role: 'Consultant Dentist',
      organization: "Dr. Agrawal's Dental Clinic",
      period: 'Dec 2009 – Sep 2011',
      highlight: false,
    },
  ],
}

export const TREATMENTS = [
  // Smile & Cosmetic
  {
    name: 'Smile Design',
    category: 'Cosmetic & Smile',
    storiesCount: 1,
    featured: true,
    description:
      'Custom digital & aesthetic smile transformations tailored to facial proportions, tooth shade, and natural harmony.',
  },
  {
    name: 'Cosmetic / Aesthetic Dentistry',
    category: 'Cosmetic & Smile',
    storiesCount: 5,
    featured: true,
    description:
      'All-ceramic veneers, aesthetic crowns, bonding, and tooth contouring for natural, confident smiles.',
  },
  {
    name: 'Invisible / Clear Braces',
    category: 'Cosmetic & Smile',
    storiesCount: 1,
    featured: true,
    description:
      'Discreet orthodontic aligners to straighten teeth comfortably without visible metal brackets.',
  },
  {
    name: 'Scaling & Polishing',
    category: 'Cosmetic & Smile',
    storiesCount: 0,
    featured: false,
    description:
      'Ultrasonic plaque & tartar removal with gentle enamel polishing for bright, healthy gums.',
  },
  // Implants & Prosthodontics
  {
    name: 'Dental Implant Fixing',
    category: 'Implants & Dentures',
    storiesCount: 2,
    featured: true,
    description:
      'Permanent, biocompatible titanium implants that look, feel, and function just like natural teeth.',
  },
  {
    name: 'Crowns & Bridges Fixing',
    category: 'Implants & Dentures',
    storiesCount: 2,
    featured: true,
    description:
      'Lifelike full-ceramic and zirconia crowns & bridges engineered for durability and natural translucency.',
  },
  {
    name: 'Artificial Teeth',
    category: 'Implants & Dentures',
    storiesCount: 20,
    featured: true,
    description:
      'Precision-fitted partial and full prosthetic replacements restoring comfortable chewing and natural aesthetics.',
  },
  {
    name: 'BPS Dentures Fixing',
    category: 'Implants & Dentures',
    storiesCount: 0,
    featured: false,
    description:
      'Biofunctional Prosthetic System dentures crafted for superior suction, comfort, and lifelike appearance.',
  },
  {
    name: 'Complete / Partial Dentures Fixing',
    category: 'Implants & Dentures',
    storiesCount: 1,
    featured: false,
    description:
      'Custom full-arch and removable partial dentures designed for natural bite alignment.',
  },
  {
    name: 'Flexible Partial / Complete Denture',
    category: 'Implants & Dentures',
    storiesCount: 0,
    featured: false,
    description:
      'Lightweight, metal-free flexible dentures that adapt comfortably to oral contours.',
  },
  {
    name: 'Cast Partial Denture',
    category: 'Implants & Dentures',
    storiesCount: 1,
    featured: false,
    description:
      'High-strength precision cast framework dentures offering long-term stability.',
  },
  {
    name: 'Acrylic Partial Denture',
    category: 'Implants & Dentures',
    storiesCount: 0,
    featured: false,
    description:
      'Reliable, cost-effective acrylic partial prosthetics for missing teeth.',
  },
  {
    name: 'Immediate Dentures',
    category: 'Implants & Dentures',
    storiesCount: 0,
    featured: false,
    description:
      'Same-day temporary prosthetics placed right after extraction so you never leave without a smile.',
  },
  {
    name: 'Maxillo Facial Prosthodontics',
    category: 'Implants & Dentures',
    storiesCount: 0,
    featured: false,
    description:
      'Specialized prosthetic rehabilitation restoring oral and maxillofacial function and form.',
  },
  // Restorative & Endodontics
  {
    name: 'Conservative Dentistry & RCT',
    category: 'Restorative & RCT',
    storiesCount: 4,
    featured: true,
    description:
      'Painless, often single-sitting Root Canal Treatments focused on preserving your natural tooth structure.',
  },
  {
    name: 'Dental Fillings',
    category: 'Restorative & RCT',
    storiesCount: 4,
    featured: true,
    description:
      'Tooth-coloured composite restorations that seamlessly repair cavities with zero metallic visibility.',
  },
  {
    name: 'Tooth Extraction',
    category: 'Restorative & RCT',
    storiesCount: 1,
    featured: false,
    description:
      'Gentle, minimally traumatic extractions performed under effective local anaesthesia.',
  },
  {
    name: 'Impaction / Impacted Tooth Extraction',
    category: 'Restorative & RCT',
    storiesCount: 0,
    featured: false,
    description:
      'Safe surgical removal of impacted wisdom teeth with careful post-operative recovery protocols.',
  },
  // Laser & Oral Surgery
  {
    name: 'Laser Gum Surgery',
    category: 'Laser & Surgery',
    storiesCount: 0,
    featured: true,
    description:
      'Minimally invasive laser periodontal therapy with minimal bleeding, faster healing, and high precision.',
  },
  {
    name: 'Laser Surgery',
    category: 'Laser & Surgery',
    storiesCount: 0,
    featured: false,
    description:
      'Modern soft-tissue dental laser procedures for comfortable, suture-free care.',
  },
  {
    name: 'Gum Disease Treatment / Surgery',
    category: 'Laser & Surgery',
    storiesCount: 0,
    featured: false,
    description:
      'Comprehensive periodontal care to arrest bleeding gums, bone loss, and infection.',
  },
  {
    name: 'Flap Surgery',
    category: 'Laser & Surgery',
    storiesCount: 0,
    featured: false,
    description:
      'Deep periodontal pocket cleaning and regenerative gum surgery for long-term tooth support.',
  },
  {
    name: 'Orthognathic Surgery',
    category: 'Laser & Surgery',
    storiesCount: 0,
    featured: false,
    description:
      'Corrective jaw alignment planning and surgical coordination for balanced bite and facial symmetry.',
  },
  {
    name: 'Dentofacial Orthopedics',
    category: 'Laser & Surgery',
    storiesCount: 0,
    featured: false,
    description:
      'Guided jaw growth and skeletal harmony management for children, teens, and adults.',
  },
]

export const PATIENT_TOPIC_COUNTS = [
  { label: 'Artificial Teeth', count: 20 },
  { label: 'Cosmetic / Aesthetic Dentistry', count: 5 },
  { label: 'Dental Fillings', count: 3 },
  { label: 'Aesthetic Dentistry', count: 3 },
  { label: 'Dental Implant Fixing', count: 2 },
  { label: 'RCT - Root Canal', count: 2 },
  { label: 'Post and Core', count: 2 },
  { label: 'Conservative Dentistry', count: 2 },
]

export const PATIENT_REVIEWS = [
  {
    id: 3116173,
    patientName: 'Verified Patient',
    date: 'Oct 2026',
    treatment: 'Dental Consultation',
    category: 'Care & Clarity',
    recommends: true,
    text: 'I am satisfied with my consultation with Pallavi Mittal. She explained everything properly and clearly.',
  },
  {
    id: 3071415,
    patientName: 'Verified Patient',
    date: 'Sep 2026',
    treatment: 'Comprehensive Exam',
    category: 'Care & Clarity',
    recommends: true,
    text: 'Dr. Pallavi Mittal examines patients thoroughly and provides the right treatment.',
  },
  {
    id: 2456572,
    patientName: 'Indranil Sen',
    date: 'Oct 2024',
    treatment: 'Treatment of Orofacial Pain',
    category: 'Care & Clarity',
    recommends: true,
    text: "My first experience with Dr. P. Mittal was very excellent. She looked into the issue carefully, explained the problem and planned the solution. One noticeable point I observed is her helping attitude towards patient's cost saving. Doctor's behavior is like a friend and a guide.",
  },
  {
    id: 242412,
    patientName: 'Sanjay Kumar Yadav',
    date: 'Verified Story',
    treatment: 'Full Ceramic Crowns',
    category: 'Smile & Crowns',
    recommends: true,
    text: 'I had metal ceramic crowns for my front teeth which looked very artificial, so I consulted Dr. Mittal and she suggested full ceramic crowns. Now no one can ever know my front teeth have artificial crowns — they look too real to believe. Thank you Dr. Mittal for bringing my confidence back when I smile.',
  },
  {
    id: 336337,
    patientName: 'Paramjeet Kaur',
    date: 'Verified Story',
    treatment: 'Implant Rehabilitation',
    category: 'Implants & Dentures',
    recommends: true,
    text: 'I fell down from my staircase and lost my front tooth so I immediately consulted Dr. Mittal and was adamant that I am not leaving the clinic without the tooth. She did a wonderful job and I left the clinic with a tooth. Thank you so much Dr. Mittal.',
  },
  {
    id: 353015,
    patientName: 'J K Paul',
    date: 'Verified Story',
    treatment: 'Implant Retained Dentures',
    category: 'Implants & Dentures',
    recommends: true,
    text: 'I lost all my teeth at an early age of 45 and wanted a permanent solution, so I contacted Dr. Mittal and she suggested implant-supported full teeth. First I was a little hesitant, but later I trusted her decision and went ahead — and now I think that was the best decision.',
  },
  {
    id: 235666,
    patientName: 'Shinjeeta Das',
    date: 'Verified Story',
    treatment: 'Root Canal & Artificial Teeth',
    category: 'Root Canal (RCT)',
    recommends: true,
    text: 'When I visited Dr. Pallavi she advised root canal treatment for my tooth. Within one sitting pain was all gone and RCT completed. The clinic maintains high hygiene and the quality of service delivered by her is far better than my previous dentist. Thanks a lot.',
  },
  {
    id: 231269,
    patientName: 'Kanchan Shah',
    date: 'Verified Story',
    treatment: 'Root Canal Treatment (RCT)',
    category: 'Root Canal (RCT)',
    recommends: true,
    text: 'When I visited Dr. Mittal she advised root canal for my tooth. Within one sitting pain was all gone and RCT completed. The clinic maintains good hygiene and the quality of service delivered by her is far better than my previous experience. Thanks to you doctor for your golden touch.',
  },
  {
    id: 665701,
    patientName: 'Dev Nathani',
    date: 'Verified Story',
    treatment: 'Painless Dental Care',
    category: 'Care & Clarity',
    recommends: true,
    tags: ['Doctor friendliness', 'Explanation of the health issue'],
    text: 'Very professional and experienced doctor. Makes the treatment pain free. Has a very friendly and smart way of treatment.',
  },
]

export const CLINIC_GALLERY = [
  {
    id: 'operatory-1',
    src: '/images/clinic-12-clinic.jpg',
    title: 'Dual-Chair Modern Dental Operatory',
    category: 'Operatory & Equipment',
    caption: 'Ergonomic dental chairs with shadowless LED lighting & patient-friendly ambiance',
  },
  {
    id: 'reception-main',
    src: '/images/clinic-3-reception.jpg',
    title: 'Holistic Clinic Reception & Lounge',
    category: 'Reception & Lounge',
    caption: 'Warm wood-accented front desk & comfortable patient waiting area in Lake Town',
  },
  {
    id: 'doctor-portrait',
    src: '/images/doctor-media-1.png',
    title: 'Dr. Pallavi Mittal',
    category: 'Doctor',
    caption: 'Lead Dentist & Implantologist — 18+ years experience, 99% patient recommendation',
  },
  {
    id: 'operatory-2',
    src: '/images/clinic-11-clinic.jpg',
    title: 'Sterile Dental Treatment Bay',
    category: 'Operatory & Equipment',
    caption: 'Equipped for Implantology, Single-Sitting RCT, Smile Design & Laser procedures',
  },
  {
    id: 'consultation-cabin',
    src: '/images/clinic-5-clinic.jpg',
    title: 'Private Consultation & Diagnostics Cabin',
    category: 'Operatory & Equipment',
    caption: 'Dedicated consultation suite for treatment planning and transparent cost discussions',
  },
  {
    id: 'surgical-suite',
    src: '/images/clinic-6-opd-ward.jpg',
    title: 'Minor Surgical & Procedure Suite',
    category: 'Operatory & Equipment',
    caption: 'Sterile OT setup for surgical extractions, flap surgeries & implant placements',
  },
  {
    id: 'clinic-branding',
    src: '/images/clinic-10-clinic.jpg',
    title: 'Holistic ENT & Dental Superspeciality',
    category: 'Reception & Lounge',
    caption: 'Sananda Apartment, Block B, Lake Town, Kolkata',
  },
  {
    id: 'waiting-desk',
    src: '/images/clinic-8-waiting-area.jpg',
    title: 'Clinic Corridor & Care Desk',
    category: 'Reception & Lounge',
    caption: 'Clean, calm clinical environment rated 5.0/5.0 for appointment experience',
  },
  {
    id: 'waiting-seating',
    src: '/images/clinic-2-clinic.jpg',
    title: 'Patient Waiting Seating',
    category: 'Reception & Lounge',
    caption: 'Spacious cushioned seating for patients and accompanying family members',
  },
  {
    id: 'doctor-consult-photo',
    src: '/images/doctor-media-2.jpg',
    title: 'Dr. Pallavi Mittal in Clinic',
    category: 'Doctor',
    caption: 'Trusted by 856+ patients on Practo with 99% recommendation',
  },
]

export const CONSULT_QA = [
  {
    id: 'q1',
    question: 'Where does Dr. Pallavi Mittal practice?',
    answer:
      'Dr. Pallavi Mittal practices at Holistic ENT & Dental Superspeciality Clinic, located at #223, 147/1A, 1st Floor, Sananda Apartment, Block B, Lake Town, Kolkata. She also offers online video consultations through Practo.',
  },
  {
    id: 'q2',
    question: 'What are the consultation fees and clinic timings?',
    answer:
      'In-clinic consultation fee is ₹600. Dr. Pallavi Mittal is available Monday to Saturday from 10:00 AM to 7:00 PM (the clinic remains open until 8:00 PM).',
  },
  {
    id: 'q3',
    question: 'What procedures do patients most frequently visit Dr. Mittal for?',
    answer:
      'Patients frequently visit her for Artificial Teeth, Dental Implants & Implant-Retained Dentures, Full Ceramic Crowns & Bridges, Cosmetic Smile Design, Single-Sitting Root Canal Treatment (RCT), Tooth-Coloured Fillings, Clear Braces, and Laser Gum Surgery.',
  },
  {
    id: 'q4',
    question: 'What are Dr. Pallavi Mittal’s qualifications and registration details?',
    answer:
      'She holds a BDS (2008, VSPM Dental College / Lata Mangeshkar Medical College, Nagpur under Nashik University), Post Graduate Diploma in Hospital & Healthcare Management (Symbiosis, 2011), PGDMLS (Symbiosis, 2011), Fellowship in Implantology (Nagpur), and FAGE (Manipal University). She is registered with the Maharashtra State Dental Council (Reg. No. A18506) and is a member of the Indian Dental Association.',
  },
  {
    id: 'q5',
    question: 'Do you offer painless or single-sitting Root Canal Treatments?',
    answer:
      'Yes. Multiple verified patients on Practo highlight painless Root Canal Treatment (RCT) completed comfortably—even within a single sitting when clinically suitable—under strict clinical hygiene.',
  },
  {
    id: 'q6',
    question: 'Can broken or missing front teeth be restored quickly?',
    answer:
      'Yes! From Immediate Dentures to full-ceramic crowns and Dental Implant Rehabilitation, Dr. Mittal customizes restorative plans so patients regain natural aesthetics and biting confidence without prolonged gaps.',
  },
  {
    id: 'q7',
    question: 'What do patients say about Dr. Pallavi Mittal on Practo?',
    answer:
      'Dr. Pallavi Mittal holds a 99% Patient Recommendation score (848 out of 856 patient responses) and 87 detailed patient stories, alongside a 5.0/5.0 Clinic Appointment Experience rating at Holistic ENT & Dental Superspeciality Clinic.',
  },
]

