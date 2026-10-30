import type {
  Certification,
  QualityAssessmentArea,
  ProcessingStep,
  RawMaterialTopic,
} from '../types/certification';

/**
 * Proposed Raw Material Selection Topics
 * Note: These are proposed industry topics, not verified KANNIMAR internal standard operating procedures.
 */
export const RAW_MATERIAL_TOPICS: RawMaterialTopic[] = [
  {
    id: 'raw-1',
    number: '01',
    title: 'Ingredient Identification',
    summary: 'Ensuring botanical accuracy and variety specification before batch intake.',
    considerations: [
      'Botanical species and horticultural variety confirmation',
      'Target origin and harvest lot record logging',
      'Preliminary physical check for crop identity',
    ],
  },
  {
    id: 'raw-2',
    number: '02',
    title: 'Raw Material Condition',
    summary: 'Assessing freshness, ripeness state, and absence of mechanical injury.',
    considerations: [
      'Visual evaluation of maturity and natural color',
      'Checking for surface firmness and physical soundness',
      'Rejection of decayed, fermented, or unripened produce',
    ],
  },
  {
    id: 'raw-3',
    number: '03',
    title: 'Visual Inspection & Sorting',
    summary: 'Systematic manual or mechanical separation of external foreign matter.',
    considerations: [
      'Removal of soil particles, field leaves, and extraneous debris',
      'Elimination of bruised or off-spec material',
      'Uniform sizing for consistent subsequent dehydration',
    ],
  },
  {
    id: 'raw-4',
    number: '04',
    title: 'Supplier Documentation',
    summary: 'Review of accompanying vendor delivery notes and origin declarations.',
    considerations: [
      'Batch delivery note verification and intake timestamping',
      'Supplier dispatch records and lot quantity reconciliations',
      'Traceability logging for institutional supply chains',
    ],
  },
];

/**
 * Illustrative Food-Processing Journey (5 Stages)
 * Note: Illustrative overview of standard agro-dehydration workflows.
 * Not every product undergoes identical manufacturing curves.
 */
export const PROCESSING_HYGIENE_STEPS: ProcessingStep[] = [
  {
    stepNumber: '01',
    title: 'Material Receiving',
    tag: 'Intake Protocol',
    summary: 'Logistics unloading and initial physical receiving under covered bays.',
    details: 'Harvested crops are transferred into ventilated crates or sanitised bins, segregated by incoming lot, and queued for washing.',
  },
  {
    stepNumber: '02',
    title: 'Cleaning and Preparation',
    tag: 'Sanitary Slicing',
    summary: 'Multi-stage washing, peeling, and calibrated cutting.',
    details: 'Produce undergoes clean water washing to remove soil residues, followed by trimming, mechanical peeling, and uniform slicing to ensure balanced dehydration.',
  },
  {
    stepNumber: '03',
    title: 'Processing & Drying',
    tag: 'Controlled Thermal Curves',
    summary: 'Hot-air continuous drying or atomised spray drying.',
    details: 'Crops are dried under monitored temperature and airflow conditions designed to protect natural color pigments and volatile aromatic compounds.',
  },
  {
    stepNumber: '04',
    title: 'Hygienic Handling & Milling',
    tag: 'Particle Reduction',
    summary: 'Milling into specified mesh sizes with continuous sanitary containment.',
    details: 'Dehydrated flakes and dried botanical fractions are ground into uniform powders using food-grade stainless contact surfaces.',
  },
  {
    stepNumber: '05',
    title: 'Protective Packaging',
    tag: 'Barrier Sealing',
    summary: 'Sealing into food-grade inner liners and heavy-duty outer cartons.',
    details: 'Finished powders are packed with moisture-barrier seals to protect against ambient humidity and ambient flavor loss during transit.',
  },
];

/**
 * Potential Quality Assessment Areas (6 Areas)
 * Note: Data-driven industry parameters, not verified lab reports or guarantees.
 */
export const QUALITY_ASSESSMENT_AREAS: QualityAssessmentArea[] = [
  {
    id: 'qa-appearance',
    title: 'Appearance & Color',
    category: 'Sensory Screening',
    description: 'Visual consistency and characteristic hue corresponding to the natural botanical source.',
    parameters: ['Natural botanical color profile', 'Absence of dark or scorched particles', 'Visual powder uniformity'],
  },
  {
    id: 'qa-moisture',
    title: 'Moisture Parameters',
    category: 'Dehydration Control',
    description: 'Standard moisture targets to inhibit clumping, caking, and microbiological activity.',
    parameters: ['Dehydration balance to support shelf stability', 'Free-flowing powder behavior', 'Protection against hygroscopic absorption'],
  },
  {
    id: 'qa-particle',
    title: 'Particle Characteristics',
    category: 'Physical Granulation',
    description: 'Granulation and sieve sizing adapted to end-user blending requirements.',
    parameters: ['Sieve mesh sizing (e.g. 60–100 mesh)', 'Dispersibility and dissolution properties', 'Smooth blendability in seasoning mixes'],
  },
  {
    id: 'qa-micro',
    title: 'Microbiological Safety',
    category: 'Commercial Standards',
    description: 'Adherence to recognized commercial food-industry safety thresholds.',
    parameters: ['Low microbial load targets', 'Hygienic processing environments', 'Cleanroom handling standards'],
  },
  {
    id: 'qa-packaging',
    title: 'Packaging Integrity',
    category: 'Containment',
    description: 'Evaluation of seals, moisture barriers, and carton strength.',
    parameters: ['Multi-ply moisture-barrier food liners', 'Corrugated carton drop and puncture resistance', 'Clear batch labelling and tamper evidence'],
  },
  {
    id: 'qa-docs',
    title: 'Batch Documentation',
    category: 'Traceability Records',
    description: 'Maintenance of lot records and commercial certificates for buyer review.',
    parameters: ['Batch reference coding on containers', 'Date of packing declarations', 'Technical specification availability upon request'],
  },
];

/**
 * Certifications Data Registry
 * Note: Strictly follows zero-hallucination policy.
 * Only verified certificates are displayed publicly. Currently no certificates have been
 * officially furnished, so isPublic is false and verificationStatus is UNVERIFIED.
 * The public view renders a neutral compliance contact section.
 */
export const CERTIFICATIONS_DATA: Certification[] = [
  {
    id: 'cert-fssai',
    name: 'FSSAI License',
    issuingAuthority: 'Food Safety and Standards Authority of India',
    verificationStatus: 'UNVERIFIED',
    isPublic: false,
    category: 'Food Safety',
    description: 'Statutory compliance for food processing and wholesale operations in India.',
  },
  {
    id: 'cert-iso22000',
    name: 'ISO 22000',
    issuingAuthority: 'International Organization for Standardization',
    verificationStatus: 'UNVERIFIED',
    isPublic: false,
    category: 'Quality Management',
    description: 'Food safety management systems throughout the food chain.',
  },
  {
    id: 'cert-haccp',
    name: 'HACCP Compliance',
    issuingAuthority: 'Hazard Analysis Critical Control Point Standards',
    verificationStatus: 'UNVERIFIED',
    isPublic: false,
    category: 'Food Safety',
    description: 'Systematic preventive approach to food safety from biological and chemical hazards.',
  },
  {
    id: 'cert-apeda',
    name: 'APEDA Registration',
    issuingAuthority: 'Agricultural and Processed Food Products Export Development Authority',
    verificationStatus: 'UNVERIFIED',
    isPublic: false,
    category: 'Trade & Export',
    description: 'Export facilitation for Indian agricultural and processed food commodities.',
  },
];

/**
 * Frequently Asked Questions
 */
export const QUALITY_FAQS = [
  {
    question: 'How can I request product technical specifications?',
    answer: 'Product specifications and technical datasheets (TDS) can be requested directly through our commercial enquiry desk or by submitting a sample request for the specific product of interest.',
  },
  {
    question: 'Can I enquire about customized packaging options or bulk sizes?',
    answer: 'Yes. We accommodate diverse commercial packaging formats including food-grade polyethylene inner liners in heavy-duty corrugated cartons or multi-ply kraft paper sacks depending on order volume.',
  },
  {
    question: 'How do I request an evaluation sample for laboratory trials?',
    answer: 'You can use our dedicated Sample Request page to specify the ingredient, intended formulation, and target testing quantity. Our commercial desk coordinates dispatch with courier tracking.',
  },
  {
    question: 'Who should I contact for regulatory and compliance documentation?',
    answer: 'For batch-specific documentation or compliance enquiries, please reach out to our commercial team via the Contact page or directly through our verified business WhatsApp channel.',
  },
];
