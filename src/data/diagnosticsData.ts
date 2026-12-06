import heroLabImg from '../assets/images/hero_lab_specialist_1795431666060.jpg';
import bloodLabImg from '../assets/images/blood_lab_collection_1795431668393.jpg';
import phlebotomyImg from '../assets/images/phlebotomy_care_1795431677204.jpg';
import ultrasoundImg from '../assets/images/ultrasound_studio_1795431666964.jpg';
import xrayImg from '../assets/images/xray_radiology_suite_1795431668736.jpg';
import ecgImg from '../assets/images/cardiac_ecg_suite_1795431667043.jpg';
import tmtImg from '../assets/images/cardiac_tmt_suite_1795431668274.jpg';
import preventiveImg from '../assets/images/preventive_health_editorial_1795431668548.jpg';
import receptionImg from '../assets/images/centre_reception_lounge_1795431669352.jpg';
import doctorPathologistImg from '../assets/images/doctor_pathologist_portrait_1795431668565.jpg';
import doctorRadiologistImg from '../assets/images/doctor_radiologist_portrait_1795431669135.jpg';

export const IMAGES = {
  heroLab: heroLabImg,
  bloodLab: bloodLabImg,
  phlebotomy: phlebotomyImg,
  ultrasound: ultrasoundImg,
  xray: xrayImg,
  ecg: ecgImg,
  tmt: tmtImg,
  preventive: preventiveImg,
  reception: receptionImg,
  doctorPathologist: doctorPathologistImg,
  doctorRadiologist: doctorRadiologistImg,
} as const;

export const CENTRE_CONTACT = {
  brandName: 'Serenity Diagnostics',
  address: '420 Meridian Healthcare Avenue, Suite 100, Medical District',
  cityLine: 'Bengaluru, Karnataka 560001',
  phoneDisplay: '+91 80 4120 7890',
  phoneHref: 'tel:+918041207890',
  whatsappHref: 'https://wa.me/918041207890?text=Hello%20Serenity%20Diagnostics%2C%20I%20would%20like%20to%20enquire%20about%20a%20diagnostic%20appointment.',
  email: 'appointments@serenitydiagnostics.example',
  mapsUrl: 'https://maps.google.com/?q=Serenity+Diagnostics+Medical+District',
  hours: [
    { days: 'Monday – Saturday', time: '7:00 AM – 8:00 PM' },
    { days: 'Sunday', time: '7:30 AM – 2:00 PM' },
  ],
};

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface DiagnosticServiceItem {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  path: string;
  category: string;
  tagline: string;
  summary: string;
  image: string;
  secondaryImage: string;
  imageAlt: string;
  accentColor: 'berry' | 'lavender' | 'mint' | 'rose';
  overview: string;
  testCategories: {
    title: string;
    description: string;
    examples: string[];
  }[];
  appointmentSteps: {
    step: string;
    detail: string;
  }[];
  preparationChecklist: string[];
  faqs: ServiceFAQ[];
}

export const DIAGNOSTIC_SERVICES: DiagnosticServiceItem[] = [
  {
    id: 'blood-labs',
    index: '01',
    title: 'Blood Labs & Clinical Pathology',
    shortTitle: 'Blood Labs',
    path: '/services/blood-labs',
    category: 'Laboratory Medicine',
    tagline: 'Accurate sample collection and systematic clinical laboratory investigations.',
    summary: 'Routine blood panels, preventive biomarkers, metabolic screening, and structured sample collection in a calm, sterile environment.',
    image: IMAGES.bloodLab,
    secondaryImage: IMAGES.phlebotomy,
    imageAlt: 'Automated clinical biochemistry and hematology diagnostic laboratory workstation',
    accentColor: 'berry',
    overview:
      'Our clinical laboratory supports both physician-prescribed investigations and preventive health screening. From gentle venipuncture in private phlebotomy bays to structured specimen labelling and clinical verification, every step prioritises accuracy and patient comfort.',
    testCategories: [
      {
        title: 'Routine Haematology & Blood Counts',
        description: 'Baseline cellular investigations supporting general health evaluation and follow-up.',
        examples: ['Complete Blood Count (CBC)', 'ESR & Peripheral Smear', 'Blood Grouping & Rh Typing'],
      },
      {
        title: 'Metabolic & Biochemistry Profiles',
        description: 'Investigations evaluating blood glucose, lipid balance, and organ function.',
        examples: ['Fasting & Post-Prandial Blood Glucose', 'HbA1c', 'Lipid Profile', 'Liver & Kidney Function Panels'],
      },
      {
        title: 'Endocrine & Micronutrient Testing',
        description: 'Targeted hormone and vitamin evaluations confirmed as per clinician referral.',
        examples: ['Thyroid Function Profile', 'Vitamin D & Vitamin B12', 'Iron Studies'],
      },
      {
        title: 'Preventive & Wellness Screening Panels',
        description: 'Curated multi-marker blood panels paired with health check-up packages.',
        examples: ['Annual Baseline Panel', 'Cardiac Risk Markers', 'Women’s & Senior Health Markers'],
      },
    ],
    appointmentSteps: [
      { step: 'Confirm Test List', detail: 'Share your doctor’s prescription or select a preventive screening profile when booking.' },
      { step: 'Preparation Guidance', detail: 'Receive clear instructions regarding fasting duration, hydration, and regular medication.' },
      { step: 'Calm Sample Collection', detail: 'Visit our dedicated phlebotomy bay for barcoded, sterile sample collection.' },
      { step: 'Report Delivery', detail: 'Collect digital or printed reports once clinical validation is complete.' },
    ],
    preparationChecklist: [
      'Confirm with our front desk whether your specific blood tests require 8 to 12 hours of overnight fasting.',
      'Plain drinking water is permitted during fasting unless advised otherwise by your physician.',
      'Bring your physician’s test requisition slip and a valid photo ID.',
      'Inform the phlebotomist about any blood-thinning medication or prior discomfort during blood draws.',
    ],
    faqs: [
      {
        question: 'Is fasting required for every blood test?',
        answer: 'No. While tests such as fasting glucose and certain lipid evaluations generally require fasting, many routine tests including CBC and HbA1c do not. Our team confirms exact requirements when you schedule.',
      },
      {
        question: 'Can I drink water before a fasting blood draw?',
        answer: 'Yes, drinking plain water helps maintain hydration and makes sample collection smoother. Avoid tea, coffee, milk, or sweetened beverages during the fasting window.',
      },
      {
        question: 'How do I receive my laboratory reports?',
        answer: 'Reports are shared digitally through your registered contact details and can also be collected in printed format from our reception desk.',
      },
    ],
  },
  {
    id: 'ultrasound',
    index: '02',
    title: 'Ultrasound Imaging',
    shortTitle: 'Ultrasound',
    path: '/services/ultrasound',
    category: 'Diagnostic Imaging',
    tagline: 'Radiation-free high-resolution sonography in a quiet, private suite.',
    summary: 'Non-invasive diagnostic ultrasound scans conducted with attentive patient care, clear preparation instructions, and structured reporting.',
    image: IMAGES.ultrasound,
    secondaryImage: IMAGES.reception,
    imageAlt: 'Modern diagnostic ultrasound scanning suite with warm indirect architectural lighting',
    accentColor: 'lavender',
    overview:
      'Diagnostic ultrasound uses high-frequency sound waves rather than ionising radiation to visualise internal organs and soft tissues. Our ultrasound suites are designed for privacy, warmth, and unhurried clinical evaluation.',
    testCategories: [
      {
        title: 'Abdominal & Pelvic Sonography',
        description: 'Evaluation of abdominal organs and pelvic structures as prescribed by your clinician.',
        examples: ['Whole Abdomen Ultrasound', 'KUB (Kidney, Ureter, Bladder) Scan', 'Pelvic Ultrasound'],
      },
      {
        title: 'Soft Tissue & Small Parts Imaging',
        description: 'Focused high-frequency scans for superficial and endocrine evaluations.',
        examples: ['Thyroid & Neck Ultrasound', 'Musculoskeletal Soft Tissue Scan', 'Breast Ultrasound'],
      },
      {
        title: 'Obstetric & Maternal Scans',
        description: 'Scheduled pregnancy imaging conducted in accordance with statutory medical regulations and physician referral.',
        examples: ['Routine Obstetric Scan', 'Growth & Wellbeing Assessment'],
      },
      {
        title: 'Vascular Doppler Studies',
        description: 'Assessment of blood flow dynamics where clinically indicated and confirmed at scheduling.',
        examples: ['Carotid Doppler', 'Peripheral Venous & Arterial Doppler'],
      },
    ],
    appointmentSteps: [
      { step: 'Share Referral Details', detail: 'Provide your clinician’s imaging requisition so we confirm scan availability and slot duration.' },
      { step: 'Follow Scan Preparation', detail: 'Certain scans require fasting or a comfortably full bladder; instructions are provided upfront.' },
      { step: 'Guided Examination', detail: 'Your radiologist performs the scan in a private, temperature-controlled suite.' },
      { step: 'Structured Imaging Report', detail: 'Receive your reviewed ultrasound report and images for your consulting physician.' },
    ],
    preparationChecklist: [
      'For upper abdominal scans, fasting for 6 to 8 hours is typically recommended to improve clarity.',
      'For pelvic or KUB scans, you may be advised to drink water 45 to 60 minutes prior to the scan.',
      'Wear comfortable two-piece clothing for convenient access to the examination area.',
      'Carry previous ultrasound reports or related imaging records for comparative review.',
    ],
    faqs: [
      {
        question: 'Do I need a prior appointment for an ultrasound?',
        answer: 'Scheduling an appointment in advance is strongly recommended so we can share exact preparation instructions and minimise waiting time.',
      },
      {
        question: 'Is an ultrasound scan painful or harmful?',
        answer: 'Diagnostic ultrasound is non-invasive, painless, and does not use ionising radiation. A water-based gel is applied to the skin to help transmit sound waves.',
      },
      {
        question: 'Should I bring previous medical reports?',
        answer: 'Yes. Bringing prior imaging reports helps the radiologist evaluate any interval changes accurately.',
      },
    ],
  },
  {
    id: 'x-ray',
    index: '03',
    title: 'Digital X-Ray & Radiography',
    shortTitle: 'X-Ray',
    path: '/services/x-ray',
    category: 'Diagnostic Imaging',
    tagline: 'Prompt, high-clarity digital radiography with thoughtful patient positioning.',
    summary: 'Digital X-Ray imaging for chest, orthopaedic, spine, and general clinical evaluation with streamlined turnaround and protective protocols.',
    image: IMAGES.xray,
    secondaryImage: IMAGES.ultrasound,
    imageAlt: 'Contemporary digital X-Ray radiology suite with precision ceiling-mounted imaging system',
    accentColor: 'mint',
    overview:
      'Digital radiography delivers clear diagnostic images rapidly while helping optimise radiation exposure protocols. Our radiology technicians guide patients gently through positioning for comfortable, efficient imaging.',
    testCategories: [
      {
        title: 'Chest & Thoracic Radiography',
        description: 'Standard evaluations supporting respiratory, pre-employment, and preventive assessments.',
        examples: ['Chest X-Ray PA View', 'Chest Lateral View'],
      },
      {
        title: 'Orthopaedic & Joint Views',
        description: 'Targeted bone and joint imaging requested for injury or musculoskeletal assessment.',
        examples: ['Knee, Shoulder & Wrist Views', 'Ankle & Foot Radiography', 'Pelvis & Hip Views'],
      },
      {
        title: 'Spine & Posture Imaging',
        description: 'Structured radiographic series for cervical, thoracic, or lumbar evaluation.',
        examples: ['Cervical Spine AP/Lateral', 'Lumbosacral Spine Views'],
      },
      {
        title: 'General Abdominal & Sinus Views',
        description: 'Specific plain-film studies as requested by your treating physician.',
        examples: ['KUB Plain Radiograph', 'Paranasal Sinus (PNS) View'],
      },
    ],
    appointmentSteps: [
      { step: 'Requisition Verification', detail: 'Confirm the exact views prescribed by your doctor by phone, online form, or at reception.' },
      { step: 'Brief Preparation', detail: 'Remove jewellery, metal accessories, or garments with metallic closures in the changing cubicle.' },
      { step: 'Rapid Image Capture', detail: 'Digital exposure takes only moments with calm guidance from our radiographer.' },
      { step: 'Radiologist Review', detail: 'Images are reviewed and delivered alongside a formal diagnostic report.' },
    ],
    preparationChecklist: [
      'No fasting is required for standard digital X-Ray examinations.',
      'Please inform the radiographer beforehand if you are pregnant or suspect you might be pregnant.',
      'Avoid wearing heavy metallic jewellery, belts, or clothing with metal buttons near the area being imaged.',
      'Carry your physician’s referral note specifying the required anatomical views.',
    ],
    faqs: [
      {
        question: 'How long does a routine digital X-Ray take?',
        answer: 'Most standard X-Ray sessions are completed within 10 to 15 minutes from check-in to image capture.',
      },
      {
        question: 'Do I need to fast before an X-Ray?',
        answer: 'Routine chest, limb, and spine X-Rays do not require fasting. If a specialised view requires preparation, our team will notify you in advance.',
      },
      {
        question: 'What precautions apply during pregnancy?',
        answer: 'Always alert our front desk and radiographer before entering the X-Ray room if there is any possibility of pregnancy so your doctor can be consulted.',
      },
    ],
  },
  {
    id: 'ecg',
    index: '04',
    title: 'ECG (Electrocardiogram)',
    shortTitle: 'ECG',
    path: '/services/ecg',
    category: 'Cardiac Diagnostics',
    tagline: 'Resting cardiac electrical assessment conducted in a calm clinical suite.',
    summary: 'Quick, non-invasive 12-lead ECG recording to capture heart rate, rhythm, and electrical conduction patterns for clinical evaluation.',
    image: IMAGES.ecg,
    secondaryImage: IMAGES.tmt,
    imageAlt: 'Refined cardiac ECG room with modern 12-lead electrocardiogram system',
    accentColor: 'berry',
    overview:
      'An Electrocardiogram (ECG) records the natural electrical signals generated by the heart at rest. It is a painless, rapid foundational investigation used both for preventive cardiac check-ups and physician-ordered evaluations.',
    testCategories: [
      {
        title: 'Standard 12-Lead Resting ECG',
        description: 'Comprehensive baseline trace of heart rhythm and electrical conduction while lying comfortably.',
        examples: ['Baseline Preventive ECG', 'Pre-Operative Cardiac Clearance ECG', 'Follow-Up Rhythm Assessment'],
      },
      {
        title: 'Health Package Cardiac Screening',
        description: 'Integrated seamlessly with comprehensive and senior preventive check-up packages.',
        examples: ['Executive Health Check ECG', 'Senior Wellness Cardiac Baseline'],
      },
    ],
    appointmentSteps: [
      { step: 'Book or Walk In', detail: 'Schedule a convenient slot or enquire regarding same-day resting ECG availability.' },
      { step: 'Comfortable Rest Period', detail: 'Arrive a few minutes early to rest calmly before electrode placement.' },
      { step: 'Electrode Placement & Recording', detail: 'Soft adhesive sensors are placed on the chest, wrists, and ankles; recording takes just a few minutes.' },
      { step: 'Clinical Reporting', detail: 'Receive your printed ECG tracing and physician-reviewed summary.' },
    ],
    preparationChecklist: [
      'Avoid applying thick skin lotions, oils, or powders on the chest area on the day of your test.',
      'Wear loose, comfortable two-piece attire so electrode placement is easy and discreet.',
      'Avoid vigorous exercise or heavy caffeine immediately before a resting ECG unless otherwise advised.',
      'Continue your regular prescribed medications unless your doctor has specifically instructed otherwise.',
    ],
    faqs: [
      {
        question: 'Does an ECG send electricity into the body?',
        answer: 'No. An ECG only listens to and records the tiny electrical signals naturally produced by your heart. It is completely painless.',
      },
      {
        question: 'How long does the ECG procedure take?',
        answer: 'The entire visit typically takes around 10 minutes, with the actual electrical trace captured in less than a minute while you lie still.',
      },
      {
        question: 'Can I eat before an ECG?',
        answer: 'Yes, fasting is not required for a standalone resting ECG. If you are combining it with fasting blood tests, complete the blood draw first.',
      },
    ],
  },
  {
    id: 'tmt',
    index: '05',
    title: 'TMT (Treadmill Stress Test)',
    shortTitle: 'TMT',
    path: '/services/tmt',
    category: 'Cardiac Diagnostics',
    tagline: 'Supervised exercise-based cardiac evaluation with continuous ECG monitoring.',
    summary: 'Structured treadmill exercise stress assessment measuring cardiac response, blood pressure, and rhythm under progressive exertion.',
    image: IMAGES.tmt,
    secondaryImage: IMAGES.ecg,
    imageAlt: 'Cardiac treadmill stress testing suite with continuous ECG monitoring screens',
    accentColor: 'rose',
    overview:
      'A Treadmill Test (TMT), also known as an exercise cardiac stress test, observes how the heart responds to controlled physical activity. Conducted under clinical supervision, it tracks ECG tracings and blood pressure across progressive walking stages and recovery.',
    testCategories: [
      {
        title: 'Supervised Exercise Cardiac Assessment',
        description: 'Progressive treadmill protocol monitoring heart rhythm, blood pressure, and exertional tolerance.',
        examples: ['Baseline Resting ECG Prior to Exercise', 'Staged Treadmill Monitoring', 'Post-Exercise Recovery Observation'],
      },
      {
        title: 'Preventive & Physician-Referred Evaluations',
        description: 'Scheduled with clinical screening to ensure safe participation prior to exertion.',
        examples: ['Cardiology Referral Stress Test', 'Comprehensive Heart Health Evaluation'],
      },
    ],
    appointmentSteps: [
      { step: 'Pre-Test Screening', detail: 'Confirm your physician’s recommendation and share your current medication list when scheduling.' },
      { step: 'Attire & Light Fasting Prep', detail: 'Follow pre-test instructions regarding meals, comfortable footwear, and medication guidance.' },
      { step: 'Supervised Treadmill Protocol', detail: 'Walk on the clinical treadmill at gradually increasing pace and incline while ECG and blood pressure are continuously monitored.' },
      { step: 'Recovery & Reporting', detail: 'Rest under observation until vital parameters return to baseline, followed by clinical reporting.' },
    ],
    preparationChecklist: [
      'Wear comfortable athletic or walking shoes and loose, breathable two-piece clothing.',
      'Avoid a heavy meal, caffeine, or smoking for 3 to 4 hours prior to the scheduled TMT.',
      'Ask your referring doctor whether any heart-rate-modifying medications (such as beta-blockers) should be paused or continued before the test.',
      'Inform our clinical team immediately about any chest discomfort, dizziness, or recent illness before starting.',
    ],
    faqs: [
      {
        question: 'Is prior appointment mandatory for a TMT?',
        answer: 'Yes. Because TMT requires dedicated clinical supervision, pre-test screening, and allocated suite time, advance booking is required.',
      },
      {
        question: 'What happens if I feel tired during the treadmill test?',
        answer: 'You are continuously monitored throughout the session and can communicate with the supervising clinician at any point. The test can be paused or concluded immediately whenever clinically indicated.',
      },
      {
        question: 'How long should I plan for a TMT visit?',
        answer: 'Please allow approximately 45 minutes total, including electrode preparation, baseline resting ECG, the active walking stages, and post-test recovery.',
      },
    ],
  },
  {
    id: 'health-packages',
    index: '06',
    title: 'Preventive Health Packages',
    shortTitle: 'Health Packages',
    path: '/health-packages',
    category: 'Preventive Care',
    tagline: 'Thoughtfully curated health check-ups built for every life stage.',
    summary: 'Structured preventive screening collections combining blood investigations, cardiac checks, and doctor review for proactive health clarity.',
    image: IMAGES.preventive,
    secondaryImage: IMAGES.reception,
    imageAlt: 'Doctor reviewing preventive diagnostic health check-up report with a patient',
    accentColor: 'mint',
    overview:
      'Preventive diagnostics help identify subtle health shifts early—long before symptoms appear. Our health packages organize laboratory investigations, imaging where relevant, and clinical guidance into clear, streamlined visits.',
    testCategories: [
      {
        title: 'Individual & Annual Wellness',
        description: 'Foundational screening panels suited for annual preventive monitoring.',
        examples: ['Basic Health Check-up', 'Comprehensive Health Check-up', 'Full Body Health Check-up'],
      },
      {
        title: 'Life-Stage & Family Care',
        description: 'Targeted screening options adapted to women’s health, senior care, and household planning.',
        examples: ['Women’s Health Packages', 'Senior Citizen Health Packages', 'Family Health Packages'],
      },
    ],
    appointmentSteps: [
      { step: 'Explore Package Categories', detail: 'Review available preventive categories or ask our care desk to match a package to your goals.' },
      { step: 'Confirm Inclusions & Fee', detail: 'Receive the confirmed test checklist, preparation steps, and current package tariff.' },
      { step: 'Streamlined Morning Visit', detail: 'Complete fasting blood collection and any included imaging or ECG in a coordinated visit.' },
      { step: 'Guided Report Review', detail: 'Receive structured reports with optional physician consultation to plan next steps.' },
    ],
    preparationChecklist: [
      'Overnight fasting of 10 to 12 hours is generally recommended for comprehensive health packages.',
      'Drink plain water to stay comfortably hydrated before sample collection.',
      'Carry your regular prescription list and any previous annual check-up reports.',
      'Wear comfortable clothing if ECG, Ultrasound, or X-Ray is part of your chosen package.',
    ],
    faqs: [
      {
        question: 'How do I know which health package suits me?',
        answer: 'Our care coordinators can explain the scope of each category based on your age, preventive goals, or doctor’s advice, and confirm exact test lists before booking.',
      },
      {
        question: 'Can family members book together on the same morning?',
        answer: 'Yes. We coordinate back-to-back or parallel morning appointments for couples and families to make the visit convenient.',
      },
    ],
  },
  {
    id: 'doctor-consultation',
    index: '07',
    title: 'Doctor Consultation',
    shortTitle: 'Doctor Consultation',
    path: '/doctors',
    category: 'Clinical Care',
    tagline: 'Meaningful medical conversations backed by accurate diagnostic insight.',
    summary: 'Schedule in-person consultations to review diagnostic reports, discuss preventive care, or receive specialist clinical guidance.',
    image: IMAGES.doctorPathologist,
    secondaryImage: IMAGES.preventive,
    imageAlt: 'Medical specialist standing in sunlit modern diagnostic centre corridor',
    accentColor: 'lavender',
    overview:
      'Diagnostic reports are most valuable when translated into clear medical guidance. Our doctor consultation services bridge laboratory and imaging precision with attentive physician evaluation.',
    testCategories: [
      {
        title: 'General Medicine & Preventive Review',
        description: 'Report interpretation, lifestyle guidance, and routine primary clinical consultation.',
        examples: ['Health Check-up Report Review', 'Preventive Risk Counselling', 'Routine Clinical Consultation'],
      },
      {
        title: 'Diagnostic & Specialty Consultations',
        description: 'Scheduled consultations with specialty clinicians aligned to diagnostic findings.',
        examples: ['Cardiology Consultation', 'Radiology Report Discussion', 'Clinical Pathology Guidance'],
      },
    ],
    appointmentSteps: [
      { step: 'Select Specialty or Physician', detail: 'Choose the relevant clinical department or request guidance from our appointment desk.' },
      { step: 'Schedule Your Slot', detail: 'Confirm consultation availability and preferred appointment window.' },
      { step: 'Prepare Clinical Records', detail: 'Bring your diagnostic reports, medication list, and key health questions.' },
      { step: 'Unhurried Consultation', detail: 'Meet your physician in a quiet consultation suite for clear next steps.' },
    ],
    preparationChecklist: [
      'Bring recent blood test reports, imaging films, and discharge summaries if applicable.',
      'Keep a written list of current medications, supplements, and dosages.',
      'Arrive 10 minutes ahead of your confirmed appointment time for smooth registration.',
    ],
    faqs: [
      {
        question: 'Can I book a doctor consultation to review external reports?',
        answer: 'Yes. You may bring diagnostic reports from our centre or previous clinical visits for a structured medical review.',
      },
      {
        question: 'How is doctor availability confirmed?',
        answer: 'Because specialist visiting hours vary across weekdays and weekends, our appointment team confirms exact slots immediately upon your request.',
      },
    ],
  },
];

export interface HealthPackageItem {
  id: string;
  name: string;
  category: 'Individual' | 'Comprehensive' | 'Women' | 'Senior' | 'Family';
  subtitle: string;
  description: string;
  focusAreas: string[];
  preparationNote: string;
  featuredSize: 'large' | 'tall' | 'standard';
  surfaceTone: 'lime' | 'mint' | 'lavender' | 'warm';
  image: string;
  imageAlt: string;
  pricingNote: string;
}

export const HEALTH_PACKAGES: HealthPackageItem[] = [
  {
    id: 'full-body',
    name: 'Full Body Health Check-up',
    category: 'Comprehensive',
    subtitle: 'Broad multi-system preventive screening',
    description:
      'Designed for adults seeking a thorough annual baseline across blood chemistry, metabolic markers, organ profiles, and foundational cardiac or imaging checks as confirmed at booking.',
    focusAreas: [
      'Complete Blood & Metabolic Screening',
      'Liver, Kidney & Thyroid Profiles',
      'Lipid & Glycaemic Assessment',
      'Cardiac Baseline & Physician Consultation Option',
    ],
    preparationNote: '10–12 hours overnight fasting typically required.',
    featuredSize: 'large',
    surfaceTone: 'lime',
    image: IMAGES.preventive,
    imageAlt: 'Doctor reviewing comprehensive preventive health screening results on tablet',
    pricingNote: 'Current tariff & confirmed test checklist shared upon enquiry',
  },
  {
    id: 'basic-checkup',
    name: 'Basic Health Check-up',
    category: 'Individual',
    subtitle: 'Essential annual wellness baseline',
    description:
      'A streamlined panel covering essential blood counts, glucose screening, and core organ markers for routine preventive tracking.',
    focusAreas: [
      'Complete Blood Count (CBC)',
      'Fasting Blood Glucose',
      'Core Lipid & Organ Screening',
    ],
    preparationNote: '8–10 hours fasting recommended before morning collection.',
    featuredSize: 'standard',
    surfaceTone: 'warm',
    image: IMAGES.phlebotomy,
    imageAlt: 'Calm modern blood sample collection chair in sunlit clinical room',
    pricingNote: 'Confirmed package fee provided on request',
  },
  {
    id: 'comprehensive-checkup',
    name: 'Comprehensive Health Check-up',
    category: 'Comprehensive',
    subtitle: 'Extended clinical & lifestyle profile',
    description:
      'Expands beyond routine blood tests to include micronutrient checks, thyroid evaluation, and optional ECG or ultrasound screening.',
    focusAreas: [
      'Extended Metabolic & Organ Panels',
      'Thyroid & Vitamin Screening',
      'Resting ECG Assessment Option',
      'Report Review Consultation',
    ],
    preparationNote: '10–12 hours overnight fasting; plain water permitted.',
    featuredSize: 'tall',
    surfaceTone: 'mint',
    image: IMAGES.bloodLab,
    imageAlt: 'Automated diagnostic laboratory analyzers and specimen workstation',
    pricingNote: 'Confirmed package fee provided on request',
  },
  {
    id: 'womens-health',
    name: 'Women’s Health Packages',
    category: 'Women',
    subtitle: 'Hormonal, nutritional & preventive wellness',
    description:
      'Tailored preventive profiles attentive to iron balance, thyroid health, bone nutrition, metabolic wellness, and age-appropriate screening guidance.',
    focusAreas: [
      'Haematology & Iron Balance',
      'Thyroid & Metabolic Screening',
      'Calcium & Vitamin Profiles',
      'Dedicated Ultrasound / Consultation Option',
    ],
    preparationNote: 'Morning fasting visit recommended; exact test list confirmed at booking.',
    featuredSize: 'standard',
    surfaceTone: 'lavender',
    image: IMAGES.ultrasound,
    imageAlt: 'Private diagnostic ultrasound suite with warm neutral lighting',
    pricingNote: 'Tailored by age group — details confirmed on enquiry',
  },
  {
    id: 'senior-citizen',
    name: 'Senior Citizen Health Packages',
    category: 'Senior',
    subtitle: 'Attentive care for healthy ageing',
    description:
      'Prioritised morning assistance combining cardiac rhythm checks, renal and metabolic monitoring, and bone-health markers with calm support.',
    focusAreas: [
      'Priority Seated Sample Collection',
      'Cardiac ECG & Metabolic Monitoring',
      'Renal, Liver & Bone Nutrition Profiles',
      'Physician Follow-Up Support',
    ],
    preparationNote: 'Confirm regular morning medication timing with our care team.',
    featuredSize: 'standard',
    surfaceTone: 'warm',
    image: IMAGES.ecg,
    imageAlt: 'Quiet cardiac ECG examination room',
    pricingNote: 'Senior care tariff confirmed upon enquiry',
  },
  {
    id: 'family-health',
    name: 'Family Health Packages',
    category: 'Family',
    subtitle: 'Coordinated preventive visits for households',
    description:
      'Designed for couples and multi-generational families wishing to complete annual preventive health screening in a single well-coordinated visit.',
    focusAreas: [
      'Coordinated Multi-Member Scheduling',
      'Customisable Adult & Senior Panels',
      'Consolidated Report Support',
    ],
    preparationNote: 'Flexible morning group slots available Monday to Sunday.',
    featuredSize: 'standard',
    surfaceTone: 'lime',
    image: IMAGES.reception,
    imageAlt: 'Serene diagnostic centre waiting lounge with natural daylight',
    pricingNote: 'Custom household quote confirmed on enquiry',
  },
];

export interface DepartmentItem {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  diagnosticSupport: string[];
  relatedServicePath: string;
  relatedServiceLabel: string;
  image: string;
  imageAlt: string;
}

export const DEPARTMENTS: DepartmentItem[] = [
  {
    id: 'pathology',
    name: 'Pathology & Laboratory Medicine',
    subtitle: 'Clinical biochemistry, haematology & preventive testing',
    description:
      'The analytical backbone of the diagnostic centre, focused on systematic sample tracking, automated clinical analysis, and pathologist-supervised reporting.',
    diagnosticSupport: ['Routine & Specialised Blood Investigations', 'Metabolic & Endocrine Profiles', 'Barcoded Specimen Integrity'],
    relatedServicePath: '/services/blood-labs',
    relatedServiceLabel: 'Explore Blood Labs',
    image: IMAGES.bloodLab,
    imageAlt: 'Modern clinical pathology laboratory',
  },
  {
    id: 'radiology',
    name: 'Radiology & Medical Imaging',
    subtitle: 'Diagnostic ultrasound & digital radiography',
    description:
      'Provides non-invasive anatomical visualisation through high-resolution ultrasound suites and digital X-Ray systems operated with patient-first positioning and clarity.',
    diagnosticSupport: ['Abdominal, Pelvic & Soft-Tissue Ultrasound', 'Digital Chest & Orthopaedic X-Ray', 'Radiologist-Reviewed Reporting'],
    relatedServicePath: '/services/ultrasound',
    relatedServiceLabel: 'Explore Imaging Services',
    image: IMAGES.xray,
    imageAlt: 'Digital X-Ray and medical imaging suite',
  },
  {
    id: 'cardiology',
    name: 'Cardiac Diagnostics',
    subtitle: 'Non-invasive heart rhythm & stress assessment',
    description:
      'Dedicated non-invasive cardiac testing suites supporting resting electrical tracing (ECG) and medically supervised treadmill exercise evaluation (TMT).',
    diagnosticSupport: ['12-Lead Resting ECG', 'Supervised Treadmill Stress Test (TMT)', 'Pre-Operative & Preventive Heart Checks'],
    relatedServicePath: '/services/ecg',
    relatedServiceLabel: 'Explore Cardiac Tests',
    image: IMAGES.tmt,
    imageAlt: 'Cardiac stress testing and ECG monitoring room',
  },
  {
    id: 'preventive-health',
    name: 'Preventive Health',
    subtitle: 'Proactive multi-system health screening',
    description:
      'Organises evidence-informed screening collections that make annual wellness tracking straightforward for individuals, women, seniors, and families.',
    diagnosticSupport: ['Structured Health Check-up Packages', 'Guided Pre-Test Preparation', 'Longitudinal Report Comparison'],
    relatedServicePath: '/health-packages',
    relatedServiceLabel: 'Explore Health Packages',
    image: IMAGES.preventive,
    imageAlt: 'Preventive health report review session',
  },
  {
    id: 'general-medicine',
    name: 'General Medicine',
    subtitle: 'Primary clinical evaluation & report interpretation',
    description:
      'Supports patients who wish to discuss symptoms, review completed diagnostic reports, or establish a practical preventive health plan with a physician.',
    diagnosticSupport: ['Diagnostic Report Interpretation', 'Routine Adult Consultations', 'Preventive Lifestyle Guidance'],
    relatedServicePath: '/doctors',
    relatedServiceLabel: 'Meet Our Physicians',
    image: IMAGES.reception,
    imageAlt: 'Diagnostic centre patient lounge and consultation corridor',
  },
  {
    id: 'specialist-consultation',
    name: 'Specialist Consultation',
    subtitle: 'Targeted clinical guidance aligned to diagnostics',
    description:
      'Connects diagnostic findings directly with visiting clinical specialists by scheduled appointment, reducing delays between testing and treatment clarity.',
    diagnosticSupport: ['Scheduled Specialist Appointments', 'Integrated Diagnostic Record Access', 'Coordinated Follow-Up Care'],
    relatedServicePath: '/doctors',
    relatedServiceLabel: 'Book a Consultation',
    image: IMAGES.doctorRadiologist,
    imageAlt: 'Medical specialist inside diagnostic centre corridor',
  },
];

export interface DoctorProfile {
  slug: string;
  name: string;
  credentials: string;
  specialty: string;
  department: string;
  availability: string;
  consultationType: string;
  image: string;
  imageAlt: string;
  bio: string;
  clinicalFocus: string[];
  languages: string[];
}

export const DOCTORS: DoctorProfile[] = [
  {
    slug: 'dr-meera-kulkarni',
    name: 'Dr. Meera Kulkarni',
    credentials: 'MBBS, MD (Pathology)',
    specialty: 'Clinical Pathology & Laboratory Medicine',
    department: 'Pathology',
    availability: 'Mon – Sat · 9:00 AM – 2:00 PM',
    consultationType: 'Laboratory Oversight & Report Consultation',
    image: IMAGES.doctorPathologist,
    imageAlt: 'Portrait of consultant clinical pathologist in modern laboratory hallway',
    bio: 'Leads clinical quality protocols and diagnostic report verification across haematology, clinical biochemistry, and preventive biomarker screening. Available by appointment to clarify complex laboratory findings alongside your treating physician.',
    clinicalFocus: ['Clinical Haematology Review', 'Preventive Biomarker Interpretation', 'Laboratory Quality Assurance'],
    languages: ['English', 'Hindi', 'Kannada'],
  },
  {
    slug: 'dr-david-chen',
    name: 'Dr. David Chen',
    credentials: 'MBBS, MD (Radiodiagnosis)',
    specialty: 'Diagnostic Radiology & Sonography',
    department: 'Radiology',
    availability: 'Mon – Sat · 10:00 AM – 5:00 PM',
    consultationType: 'Ultrasound Imaging & Radiology Reporting',
    image: IMAGES.doctorRadiologist,
    imageAlt: 'Portrait of consultant radiologist in modern imaging centre hallway',
    bio: 'Oversees diagnostic ultrasound and digital radiography reporting with a focus on clear clinical communication, structured comparative reporting, and calm, patient-centred scan sessions.',
    clinicalFocus: ['Abdominal & Pelvic Sonography', 'Musculoskeletal & Soft Tissue Imaging', 'Digital Radiography Interpretation'],
    languages: ['English', 'Mandarin'],
  },
  {
    slug: 'dr-claire-linden',
    name: 'Dr. Claire Linden',
    credentials: 'MBBS, MD (Internal Medicine)',
    specialty: 'Preventive Health & General Medicine',
    department: 'General Medicine',
    availability: 'Tue – Sat · 9:30 AM – 4:00 PM',
    consultationType: 'In-Person Consultation & Health Check-up Review',
    image: IMAGES.preventive,
    imageAlt: 'Physician reviewing preventive health report with patient',
    bio: 'Dedicated to unhurried preventive consultations and diagnostic report interpretation. Helps patients translate laboratory and cardiac screening results into clear, actionable everyday health steps.',
    clinicalFocus: ['Preventive Health Check-up Review', 'Metabolic & Lifestyle Screening', 'Adult Primary Consultation'],
    languages: ['English'],
  },
  {
    slug: 'dr-ananya-rao',
    name: 'Dr. Ananya Rao',
    credentials: 'MBBS, DNB (Cardiology)',
    specialty: 'Non-Invasive Cardiac Diagnostics',
    department: 'Cardiology',
    availability: 'Mon, Wed, Fri & Sat · By Appointment',
    consultationType: 'ECG, TMT Supervision & Cardiac Consultation',
    image: IMAGES.heroLab,
    imageAlt: 'Clinical specialist in modern sunlit medical diagnostic setting',
    bio: 'Focuses on non-invasive cardiac diagnostics, supervising treadmill stress assessments and providing preventive cardiovascular consultations for adults and senior patients.',
    clinicalFocus: ['Resting ECG Evaluation', 'Supervised Treadmill Stress Testing (TMT)', 'Preventive Cardiovascular Care'],
    languages: ['English', 'Kannada', 'Telugu'],
  },
];

export interface FacilityPhoto {
  id: string;
  title: string;
  area: 'Reception' | 'Laboratory' | 'Imaging' | 'Cardiac' | 'Consultation';
  caption: string;
  image: string;
  imageAlt: string;
  aspect: 'wide' | 'portrait' | 'square';
}

export const FACILITY_GALLERY: FacilityPhoto[] = [
  {
    id: 'reception',
    title: 'Reception & Patient Lounge',
    area: 'Reception',
    caption: 'Calm architectural waiting lounge designed to replace crowded clinical queues with unhurried check-in.',
    image: IMAGES.reception,
    imageAlt: 'Modern diagnostic centre reception and sunlit patient lounge',
    aspect: 'wide',
  },
  {
    id: 'phlebotomy',
    title: 'Private Blood Collection Bay',
    area: 'Laboratory',
    caption: 'Ergonomic seated phlebotomy bays prioritising hygiene, privacy, and gentle sample collection.',
    image: IMAGES.phlebotomy,
    imageAlt: 'Private blood sample collection chair in modern diagnostics room',
    aspect: 'square',
  },
  {
    id: 'pathology-lab',
    title: 'Automated Pathology Laboratory',
    area: 'Laboratory',
    caption: 'Dedicated clinical biochemistry and haematology benches with barcoded specimen workflow.',
    image: IMAGES.bloodLab,
    imageAlt: 'Automated blood pathology laboratory with diagnostic analyzers',
    aspect: 'square',
  },
  {
    id: 'ultrasound-room',
    title: 'Diagnostic Ultrasound Suite',
    area: 'Imaging',
    caption: 'Quiet, softly lit sonography suite engineered for patient comfort and clear high-resolution scanning.',
    image: IMAGES.ultrasound,
    imageAlt: 'Modern ultrasound imaging room with warm wood finishes',
    aspect: 'square',
  },
  {
    id: 'xray-room',
    title: 'Digital X-Ray Suite',
    area: 'Imaging',
    caption: 'Ceiling-mounted digital radiography room with adjacent technician control bay and private changing space.',
    image: IMAGES.xray,
    imageAlt: 'Digital X-Ray room with modern ceiling-mounted radiography unit',
    aspect: 'square',
  },
  {
    id: 'ecg-room',
    title: 'Cardiac ECG Room',
    area: 'Cardiac',
    caption: 'Serene resting ECG examination suite designed to help patients relax before cardiac rhythm capture.',
    image: IMAGES.ecg,
    imageAlt: 'Cardiac ECG room with 12-lead monitor and examination bed',
    aspect: 'square',
  },
  {
    id: 'tmt-room',
    title: 'Treadmill Stress Test (TMT) Suite',
    area: 'Cardiac',
    caption: 'Supervised exercise cardiac suite with medical-grade treadmill and dual-screen ECG telemetry.',
    image: IMAGES.tmt,
    imageAlt: 'Cardiac TMT treadmill testing suite with dual monitoring displays',
    aspect: 'square',
  },
  {
    id: 'consultation-room',
    title: 'Patient Consultation Suite',
    area: 'Consultation',
    caption: 'Private, daylight-filled consultation rooms for clear one-on-one report reviews with physicians.',
    image: IMAGES.preventive,
    imageAlt: 'Sunlit physician consultation desk reviewing digital diagnostic results',
    aspect: 'wide',
  },
];

export const HOMEPAGE_FAQS: ServiceFAQ[] = [
  {
    question: 'How can I book a diagnostic test?',
    answer: 'You can request an appointment online through our Book a Test page, call our front desk directly, or message us via WhatsApp. Our team will confirm your preferred date, time slot, and any test-specific preparation instructions.',
  },
  {
    question: 'Do I need an appointment before visiting?',
    answer: 'Walk-in visits are welcome for many routine blood investigations and resting ECGs, though booking in advance is strongly recommended for Ultrasound, TMT, Health Packages, and Doctor Consultations to ensure dedicated suite availability and minimal waiting.',
  },
  {
    question: 'What preparation is required before a blood test?',
    answer: 'Preparation depends on the exact parameters ordered. Certain tests such as fasting glucose and lipid profiles generally require 8 to 12 hours of overnight fasting with plain water permitted. We share exact preparation notes upon confirmation.',
  },
  {
    question: 'How can I schedule an ultrasound?',
    answer: 'Use our appointment booking form or call our reception with your doctor’s requisition details. Our imaging coordinator will confirm scan availability and let you know whether fasting or bladder preparation applies.',
  },
  {
    question: 'Is fasting required for all blood tests?',
    answer: 'No. Many common investigations—including Complete Blood Count (CBC), HbA1c, and thyroid screening—do not strictly require fasting unless paired with fasting-dependent panels.',
  },
  {
    question: 'How can I enquire about health packages?',
    answer: 'Explore our Health Packages page to compare categories—including Basic, Comprehensive, Full Body, Women’s, Senior Citizen, and Family check-ups—and submit an enquiry to receive the confirmed test checklist and current tariff.',
  },
  {
    question: 'How can I book a doctor consultation?',
    answer: 'Visit the Doctor Consultation directory to review available specialities and visiting schedules, then select Book a Consultation to confirm your preferred slot.',
  },
  {
    question: 'How do I receive my diagnostic reports?',
    answer: 'Once clinical validation is complete, reports are shared securely via digital delivery to your registered email or phone, and printed copies remain available for collection at our centre reception.',
  },
];

export interface BlogArticle {
  slug: string;
  title: string;
  category: 'Preparation Guide' | 'Preventive Health' | 'Diagnostic Guides' | 'Cardiac Care';
  readTime: string;
  date: string;
  author: string;
  authorRole: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  sections: {
    id: string;
    heading: string;
    paragraphs: string[];
    keyPoints?: string[];
  }[];
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: 'how-to-prepare-for-fasting-blood-tests',
    title: 'How to Prepare Properly for Fasting Blood Tests',
    category: 'Preparation Guide',
    readTime: '4 min read',
    date: 'October 2026',
    author: 'Dr. Meera Kulkarni',
    authorRole: 'Clinical Pathology & Laboratory Medicine',
    excerpt: 'Understand which blood investigations require fasting, how long to fast, and why staying hydrated with plain water helps ensure clear, reliable sample collection.',
    image: IMAGES.phlebotomy,
    imageAlt: 'Calm patient blood collection room prepared for morning testing',
    sections: [
      {
        id: 'why-fasting-matters',
        heading: 'Why Certain Blood Tests Require Fasting',
        paragraphs: [
          'When you eat or drink caloric beverages, nutrients such as glucose and lipids temporarily rise in the bloodstream. For baseline tests that measure how your body regulates sugar or fats at rest, recent meals can shift readings away from your true baseline.',
          'Fasting creates a consistent physiological baseline so your physician can interpret results accurately and compare them meaningfully across future check-ups.',
        ],
      },
      {
        id: 'which-tests-need-fasting',
        heading: 'Common Tests That Typically Require Fasting',
        paragraphs: [
          'Not every laboratory panel requires an empty stomach. Confirm your exact test list when scheduling, as combinations of tests often determine the ideal morning window.',
        ],
        keyPoints: [
          'Fasting Blood Glucose — typically 8 to 10 hours without food or caloric drinks.',
          'Lipid Profile — commonly 10 to 12 hours of overnight fasting for baseline triglycerides.',
          'Comprehensive Health Check-ups — usually scheduled first thing in the morning so fasting and non-fasting samples are collected in one visit.',
        ],
      },
      {
        id: 'water-and-medication',
        heading: 'Water, Coffee, and Daily Medications',
        paragraphs: [
          'Plain drinking water is encouraged during your fasting window. Good hydration keeps veins accessible and makes blood collection smoother and more comfortable.',
          'Avoid tea, coffee (even black coffee), chewing gum, and strenuous morning workouts prior to collection. Always check with your prescribing physician before pausing any routine daily medication.',
        ],
      },
    ],
  },
  {
    slug: 'understanding-ultrasound-vs-digital-xray',
    title: 'Ultrasound vs. Digital X-Ray: How Clinicians Choose the Right Scan',
    category: 'Diagnostic Guides',
    readTime: '5 min read',
    date: 'October 2026',
    author: 'Dr. David Chen',
    authorRole: 'Diagnostic Radiology & Sonography',
    excerpt: 'A clear, jargon-free look at how ultrasound sound waves and digital radiography complement each other in everyday medical diagnostics.',
    image: IMAGES.ultrasound,
    imageAlt: 'Modern diagnostic ultrasound suite inside Serenity Diagnostics',
    sections: [
      {
        id: 'different-ways-of-seeing',
        heading: 'Two Complementary Ways to Visualise the Body',
        paragraphs: [
          'Patients often wonder why a doctor prescribes an ultrasound for one symptom and an X-Ray for another. Although both are fast, non-invasive diagnostic imaging modalities, each excels at visualising different structures.',
        ],
      },
      {
        id: 'when-ultrasound-helps',
        heading: 'Where Diagnostic Ultrasound Excels',
        paragraphs: [
          'Ultrasound uses gentle, high-frequency sound waves rather than radiation. Because sound waves reflect clearly off fluid and soft tissue boundaries, sonography is widely chosen to assess abdominal organs, kidneys, pelvic structures, thyroid tissue, and blood flow.',
          'Because ultrasound operates in real time, the radiologist can also observe movement and adjust imaging angles immediately during the appointment.',
        ],
      },
      {
        id: 'when-xray-helps',
        heading: 'Where Digital X-Ray Excels',
        paragraphs: [
          'Digital X-Ray provides rapid, high-contrast images of dense structures such as bones and joints, as well as air-filled chest structures. It remains a primary tool for evaluating fractures, joint alignment, spine posture, and chest assessments.',
        ],
        keyPoints: [
          'Always carry your physician’s referral note so the imaging team captures the exact clinical view needed.',
          'Inform the radiology desk ahead of any X-Ray if you may be pregnant.',
          'Bring prior imaging reports whenever possible for helpful side-by-side comparison.',
        ],
      },
    ],
  },
  {
    slug: 'ecg-and-tmt-explained-for-patients',
    title: 'ECG and TMT Explained: What to Expect During Cardiac Testing',
    category: 'Cardiac Care',
    readTime: '5 min read',
    date: 'September 2026',
    author: 'Dr. Ananya Rao',
    authorRole: 'Non-Invasive Cardiac Diagnostics',
    excerpt: 'Learn the practical difference between a resting 12-lead ECG and a supervised treadmill stress test, plus simple steps to arrive prepared.',
    image: IMAGES.tmt,
    imageAlt: 'Cardiac treadmill stress testing suite with ECG monitoring',
    sections: [
      {
        id: 'resting-vs-exercise',
        heading: 'Resting Rhythm vs. Exercise Response',
        paragraphs: [
          'A resting 12-lead Electrocardiogram (ECG) captures your heart’s electrical rhythm while you lie calmly for a few minutes. It is quick, comfortable, and serves as an essential baseline.',
          'A Treadmill Test (TMT) builds on that baseline by monitoring your ECG and blood pressure while you walk on a clinical treadmill at gradually increasing speed and incline. Evaluating the heart under controlled exertion provides insight that a resting trace alone cannot always reveal.',
        ],
      },
      {
        id: 'preparing-for-tmt',
        heading: 'Simple Steps Before a Treadmill Stress Test',
        paragraphs: [
          'Arriving properly prepared makes your TMT smooth and informative. Because exercise testing requires active clinical supervision, advance scheduling is always recommended.',
        ],
        keyPoints: [
          'Wear comfortable walking shoes and loose two-piece clothing.',
          'Avoid heavy meals or caffeine for 3 to 4 hours beforehand.',
          'Confirm with your referring doctor whether routine heart medications should be taken as usual.',
        ],
      },
    ],
  },
  {
    slug: 'building-an-annual-preventive-health-routine',
    title: 'Building a Practical Annual Preventive Health Routine',
    category: 'Preventive Health',
    readTime: '4 min read',
    date: 'September 2026',
    author: 'Dr. Claire Linden',
    authorRole: 'Preventive Health & General Medicine',
    excerpt: 'Why regular baseline diagnostics and structured physician conversations help turn scattered numbers into long-term health clarity.',
    image: IMAGES.preventive,
    imageAlt: 'Physician discussing annual preventive check-up insights with patient',
    sections: [
      {
        id: 'value-of-baseline',
        heading: 'The Quiet Value of Knowing Your Baseline',
        paragraphs: [
          'Many gradual shifts in blood sugar, cholesterol, thyroid balance, or blood pressure develop quietly without obvious daily symptoms. Establishing a clear personal baseline allows you and your doctor to spot trends early.',
        ],
      },
      {
        id: 'matching-tests-to-life-stage',
        heading: 'Matching Screening to Your Life Stage',
        paragraphs: [
          'A thoughtful preventive check-up does not mean ordering every test indiscriminately. Instead, screening should reflect your age, family history, lifestyle, and physician advice.',
        ],
        keyPoints: [
          'Young adults often benefit from foundational blood counts, metabolic markers, and vitamin screening.',
          'Adults over 35–40 frequently integrate cardiac baseline assessments alongside annual metabolic panels.',
          'Senior adults benefit from coordinated renal, cardiac, metabolic, and bone-health tracking with attentive consultation.',
        ],
      },
      {
        id: 'turning-reports-into-clarity',
        heading: 'Closing the Loop With a Physician Review',
        paragraphs: [
          'Diagnostic reports are starting points for informed decisions. Pairing your health check-up with a brief physician review ensures you leave understanding what looks steady and where small adjustments can protect long-term wellbeing.',
        ],
      },
    ],
  },
];

export const PATIENT_CARE_PILLARS = [
  {
    number: '01',
    title: 'Integrated Multi-Modality Diagnostics',
    description:
      'Blood pathology, ultrasound, digital X-Ray, ECG, TMT, and doctor consultations under one calm roof—reducing fragmented trips across multiple clinics.',
  },
  {
    number: '02',
    title: 'Guided Appointment & Preparation Support',
    description:
      'Every booking includes clear pre-test preparation instructions—from fasting windows to scan readiness—so you arrive informed and unhurried.',
  },
  {
    number: '03',
    title: 'Structured Laboratory Discipline',
    description:
      'Barcoded sample handling, calibrated automated instrumentation, and physician-supervised clinical validation safeguard report clarity.',
  },
  {
    number: '04',
    title: 'Calm, Hospitality-Inspired Spaces',
    description:
      'Natural daylight, private phlebotomy bays, and quiet imaging suites designed to ease clinical anxiety for families, women, and senior visitors.',
  },
  {
    number: '05',
    title: 'Accessible Digital & Printed Reports',
    description:
      'Clear, legible diagnostic reports delivered digitally upon validation, with optional in-person physician review to discuss next steps.',
  },
];

export const PATIENT_EXPERIENCE_STANDARDS = {
  featuredNote: {
    context: 'Coordinated Morning Health Check-up',
    quote:
      'Our centre is built around a simple clinical promise: transparent preparation before you arrive, calm and respectful sample collection or imaging during your visit, and clearly presented reports ready for your physician.',
    attribution: 'Patient Experience Charter · Serenity Diagnostics Care Desk',
    details: 'Genuine patient reviews are published only after direct verification. Visitors may submit their post-visit feedback below.',
  },
  highlights: [
    {
      title: 'Before Your Visit',
      summary: 'Upfront appointment confirmation with plain-language preparation notes for fasting, hydration, or imaging readiness.',
    },
    {
      title: 'During Your Appointment',
      summary: 'Private phlebotomy and imaging rooms, courteous clinical staff, and clear step-by-step explanations throughout every procedure.',
    },
    {
      title: 'After Your Test',
      summary: 'Structured digital and printed report access, plus straightforward scheduling if you wish to review results with a consulting doctor.',
    },
  ],
};
