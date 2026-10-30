import React, { useState } from 'react';
import { PageContainer } from '../components/common/LayoutUtils';
import { SectionHeading, Breadcrumb } from '../components/common/CommonUI';
import { PrimaryButton, SecondaryButton, WhatsAppButton } from '../components/common/Buttons';
import { TextInput, TextAreaInput, SelectInput } from '../components/common/EnquiryFormFields';

/* =========================================================================
   3. ABOUT US PAGE (8 CANONICAL SECTIONS)
   ========================================================================= */
export const AboutPage: React.FC = () => {
  return (
    <div className="py-12 bg-[#F8F6F0]">
      <PageContainer>
        <Breadcrumb items={[{ label: 'Home', path: '/' }, { label: 'About Us' }]} />

        {/* Section 1: Hero Banner */}
        <div className="bg-[#2C190F] text-white rounded-3xl p-8 sm:p-14 mb-16 relative overflow-hidden">
          <div className="max-w-2xl relative z-10">
            <span className="text-xs uppercase tracking-widest font-bold text-[#E0B85C] mb-3 inline-block">
              About Kannimar Agro Processing
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 leading-tight text-white drop-shadow-md">
              Rooted in Agricultural Integrity, Engineered for Global Purity
            </h1>
            <p className="text-base text-white/80 leading-relaxed">
              Preserving farm freshness through controlled thermal dehydration and modern sanitary processing.
            </p>
          </div>
        </div>

        {/* Section 2: Company Introduction */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <span className="text-xs uppercase font-bold tracking-widest text-[#496845] mb-2 block">Our Ethos</span>
            <h2 className="font-serif text-3xl font-bold text-[#2C190F] mb-6">Connecting Fertile Soils to Industrial Kitchens</h2>
            <p className="text-[#4A3E38] leading-relaxed mb-4">
              Kannimar Agro Processing was founded on the fundamental principle that agricultural surplus must be preserved at the source without chemical adulteration or nutritional compromise.
            </p>
            <p className="text-[#4A3E38] leading-relaxed">
              We work hand-in-hand with farmer communities across Tamil Nadu and South India to harvest mature botanicals, vegetables, and fruits at peak flavor density, moving them rapidly to continuous drying tunnels.
            </p>
          </div>
          <div className="rounded-2xl overflow-hidden bg-stone-200 aspect-4/3 shadow-xs">
            <img
              src="https://images.unsplash.com/photo-1592417817098-8f3d6ef23a63?auto=format&fit=crop&w=800&q=80"
              alt="Farm sourcing and harvest inspection"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Section 3: Mission and Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          <div className="bg-white p-8 rounded-2xl border border-[#D9CABE] shadow-xs">
            <h3 className="font-serif text-2xl font-bold text-[#496845] mb-4">Our Mission</h3>
            <p className="text-[#4A3E38] leading-relaxed">
              To supply 100% natural, clean-label dehydrated agro ingredients that elevate food safety, eliminate seasonal supply disruptions, and prevent agricultural post-harvest wastage.
            </p>
          </div>
          <div className="bg-white p-8 rounded-2xl border border-[#D9CABE] shadow-xs">
            <h3 className="font-serif text-2xl font-bold text-[#ED8619] mb-4">Our Vision</h3>
            <p className="text-[#4A3E38] leading-relaxed">
              To be the most reliable B2B partner for food technologists, seasoning manufacturers, and institutional caterers seeking pure, unadulterated botanical ingredients.
            </p>
          </div>
        </div>

        {/* Section 4: Farm-to-Factory Journey (4 Steps) */}
        <div className="mb-20">
          <SectionHeading
            eyebrow="Traceable Process"
            title="The Farm-to-Factory Journey"
            subtitle="Controlled custody from farm gate to hermetically sealed export containers."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { step: '01', title: 'Farm-Gate Harvest', desc: 'Direct intake from trusted agricultural growers at peak maturity.' },
              { step: '02', title: 'Sanitary Pre-Wash', desc: 'Automated multi-stage destoning, peeling, and ozonated bubble washing.' },
              { step: '03', title: 'Precision Dehydration', desc: 'Continuous conveyor drying at low thermal curves to protect natural aroma.' },
              { step: '04', title: 'Barrier Containment', desc: 'Nitrogen-flushed food-grade moisture barrier packaging with lab testing.' },
            ].map((st, idx) => (
              <div key={idx} className="bg-white p-6 rounded-xl border border-[#D9CABE] text-center shadow-xs">
                <span className="font-serif text-3xl font-bold text-[#496845] block mb-2">{st.step}</span>
                <h4 className="font-serif text-lg font-bold text-[#2C190F] mb-2">{st.title}</h4>
                <p className="text-xs text-[#736760]">{st.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Section 5: Product Expertise */}
        <div className="bg-white p-8 sm:p-12 rounded-3xl border border-[#D9CABE] shadow-xs mb-20">
          <SectionHeading eyebrow="Processing Capability" title="Our Core Product Expertise" centered={false} />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="p-4 bg-[#F8F6F0] rounded-xl border border-[#D9CABE]/50">
              <strong className="block text-base font-bold text-[#2C190F] mb-1">Dehydrated Vegetables</strong>
              <p className="text-xs text-[#736760]">Onion flakes, garlic powder, spray-dried tomato, ginger granulations.</p>
            </div>
            <div className="p-4 bg-[#F8F6F0] rounded-xl border border-[#D9CABE]/50">
              <strong className="block text-base font-bold text-[#2C190F] mb-1">Fruit Powders</strong>
              <p className="text-xs text-[#736760]">Mango powder, banana powder, lemon fruit powder, amla concentrate.</p>
            </div>
            <div className="p-4 bg-[#F8F6F0] rounded-xl border border-[#D9CABE]/50">
              <strong className="block text-base font-bold text-[#2C190F] mb-1">Kannimar Spices</strong>
              <p className="text-xs text-[#736760]">Black pepper, cumin, coriander seeds, fennel, and custom season blenders.</p>
            </div>
          </div>
        </div>

        {/* Section 6: Sourcing and Processing */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
          <div className="order-2 md:order-1 rounded-2xl overflow-hidden bg-stone-200 aspect-4/3 shadow-xs">
            <img
              src="https://images.unsplash.com/photo-1589923188900-85dae523342b?auto=format&fit=crop&w=800&q=80"
              alt="Agricultural sourcing integrity"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="order-1 md:order-2">
            <span className="text-xs uppercase font-bold tracking-widest text-[#496845] mb-2 block">Direct Procurement</span>
            <h2 className="font-serif text-3xl font-bold text-[#2C190F] mb-6">Ethical Farmer Partnerships & Sustainable Sourcing</h2>
            <p className="text-[#4A3E38] leading-relaxed mb-4">
              We partner directly with agrarian clusters to guarantee fair remuneration and transparent field practices. By eliminating unnecessary intermediate brokers, we maintain batch segregation and complete farm-level traceability.
            </p>
          </div>
        </div>

        {/* Section 7: Why Choose Kannimar */}
        <div className="mb-20">
          <SectionHeading eyebrow="Competitive Advantage" title="Why Choose Kannimar" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'Volatile Aroma Retention', desc: 'Controlled thermal cycles preserve essential plant oils.' },
              { title: 'Microbiological Stability', desc: 'Guaranteed moisture under 5-6% for extended shelf life.' },
              { title: '100% Clean Label', desc: 'Zero artificial preservatives, fillers, or anti-caking agents.' },
              { title: 'Year-Round Fulfillment', desc: 'Reliable supply unaffected by off-season market shortages.' },
            ].map((p, idx) => (
              <div key={idx} className="bg-white p-6 rounded-xl border border-[#D9CABE] shadow-xs">
                <h4 className="font-serif text-lg font-bold text-[#496845] mb-2">{p.title}</h4>
                <p className="text-xs text-[#736760] leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Section 8: Business Enquiry CTA */}
        <div className="bg-[#496845] text-white rounded-3xl p-8 sm:p-12 text-center shadow-md">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold mb-4">Partner with Kannimar for Your Ingredient Needs</h2>
          <p className="text-white/80 max-w-xl mx-auto mb-8 text-sm sm:text-base">
            Request evaluation samples for R&D trials or speak directly with our commercial desk.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <PrimaryButton to="/request-sample">Request Product Samples</PrimaryButton>
            <SecondaryButton to="/contact" variant="outline">Speak with Sales</SecondaryButton>
          </div>
        </div>
      </PageContainer>
    </div>
  );
};

/* =========================================================================
   4. QUALITY & CERTIFICATIONS PAGE (8 CANONICAL SECTIONS)
   ========================================================================= */
export const QualityPage: React.FC = () => {
  return (
    <div className="py-12 bg-[#F8F6F0]">
      <PageContainer>
        <Breadcrumb items={[{ label: 'Home', path: '/' }, { label: 'Quality & Certifications' }]} />

        {/* Section 1: Quality Commitment Hero */}
        <div className="bg-[#2C190F] text-white rounded-3xl p-8 sm:p-14 mb-16 relative overflow-hidden">
          <div className="max-w-3xl">
            <span className="text-xs uppercase tracking-widest font-bold text-[#E0B85C] mb-3 inline-block">
              Food Safety & Laboratory Standards
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 leading-tight text-white drop-shadow-md">
              Uncompromising Quality Standards From Seed to Shipment
            </h1>
            <p className="text-base text-white/80 leading-relaxed">
              Scientific drying curves, continuous moisture checks, and batch-by-batch microbiological safety protocols.
            </p>
          </div>
        </div>

        {/* Section 2: Raw Material Selection */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center mb-16">
          <div>
            <span className="text-xs uppercase font-bold text-[#496845] mb-2 block">Intake Screening</span>
            <h2 className="font-serif text-3xl font-bold text-[#2C190F] mb-4">Stringent Farm-Gate Selection</h2>
            <p className="text-[#4A3E38] text-sm leading-relaxed mb-4">
              Quality begins in the soil. All raw produce entering our plant undergoes rigorous physical inspection for optimal maturity, visual blemishes, and foreign matter. Lots failing pesticide maximum residue limit (MRL) screening are immediately rejected.
            </p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-[#D9CABE]">
            <h4 className="font-bold text-[#2C190F] mb-3 text-sm">Key Intake Criteria</h4>
            <ul className="space-y-2 text-xs text-[#736760]">
              <li>✓ Optimal ripeness index and uniform color distribution</li>
              <li>✓ Zero mold, decay, or mechanical damage tolerance</li>
              <li>✓ Complete lot segregation and traceable grower ID assignment</li>
            </ul>
          </div>
        </div>

        {/* Section 3: Cleaning & Processing */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center mb-16">
          <div className="order-2 md:order-1 bg-white p-6 rounded-2xl border border-[#D9CABE]">
            <h4 className="font-bold text-[#2C190F] mb-3 text-sm">Multi-Stage Sanitation Cycle</h4>
            <ul className="space-y-2 text-xs text-[#736760]">
              <li>✓ Heavy-density sediment and stone extraction</li>
              <li>✓ Ozonated water agitation for surface microflora reduction</li>
              <li>✓ Precision mechanical peeling and stainless steel blade slicing</li>
            </ul>
          </div>
          <div className="order-1 md:order-2">
            <span className="text-xs uppercase font-bold text-[#496845] mb-2 block">Sanitation</span>
            <h2 className="font-serif text-3xl font-bold text-[#2C190F] mb-4">Multi-Stage Washing & Sorting</h2>
            <p className="text-[#4A3E38] text-sm leading-relaxed">
              Raw materials pass through high-pressure turbulent bubble washing tanks to remove dirt, followed by clean sanitizing rinses and uniform slicing to ensure balanced dehydration rates.
            </p>
          </div>
        </div>

        {/* Section 4: Dehydration and Spray Drying */}
        <div className="bg-white p-8 sm:p-10 rounded-2xl border border-[#D9CABE] mb-16 shadow-xs">
          <SectionHeading
            eyebrow="Thermal Precision"
            title="Controlled Dehydration & Spray Drying"
            subtitle="Gentle low-temperature hot air continuous tunnels and specialized spray drying towers that protect nutrients."
            centered={false}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm text-[#4A3E38]">
            <div className="p-4 bg-[#F8F6F0] rounded-xl border border-[#D9CABE]/60">
              <strong className="block font-bold text-[#2C190F] mb-1">Continuous Conveyor Drying</strong>
              <span>Maintains precise thermal curves to dehydrate vegetable flakes without thermal scorch or enzymatic darkening.</span>
            </div>
            <div className="p-4 bg-[#F8F6F0] rounded-xl border border-[#D9CABE]/60">
              <strong className="block font-bold text-[#2C190F] mb-1">Micro-Mist Spray Drying</strong>
              <span>Rapid atomization of liquid fruit concentrates into free-flowing, soluble powders with zero agglomeration additives.</span>
            </div>
          </div>
        </div>

        {/* Section 5: Quality Control & Lab Testing */}
        <div className="mb-16">
          <SectionHeading eyebrow="Analytical Testing" title="In-House Quality Control Testing" />
          <div className="bg-white rounded-2xl border border-[#D9CABE] overflow-x-auto shadow-xs">
            <table className="w-full text-left text-sm text-[#4A3E38]">
              <thead className="bg-[#FAF6ED] text-[#2C190F] uppercase text-xs font-bold border-b border-[#D9CABE]">
                <tr>
                  <th className="px-6 py-4">Analytical Parameter</th>
                  <th className="px-6 py-4">Standard Method</th>
                  <th className="px-6 py-4">Target Specification</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EBE4D8]">
                <tr>
                  <td className="px-6 py-4 font-semibold text-[#2C190F]">Moisture Content</td>
                  <td className="px-6 py-4">Karl Fischer Titration / Moisture Balance</td>
                  <td className="px-6 py-4">&lt; 5.0% - 6.0% Max</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-semibold text-[#2C190F]">Particle Sieve Mesh</td>
                  <td className="px-6 py-4">Rotap Sieve Analysis</td>
                  <td className="px-6 py-4">80 - 100 Mesh (98% pass)</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-semibold text-[#2C190F]">Total Ash</td>
                  <td className="px-6 py-4">Muffle Furnace Incineration</td>
                  <td className="px-6 py-4">&lt; 5.0% Max</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-semibold text-[#2C190F]">Microbiological Screen</td>
                  <td className="px-6 py-4">Plate Count Agar (TPC, Yeast & Mold)</td>
                  <td className="px-6 py-4">Conforms to FSSAI Export Norms</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Section 6: Hygienic Packaging */}
        <div className="bg-white p-8 rounded-2xl border border-[#D9CABE] mb-16 shadow-xs">
          <h3 className="font-serif text-2xl font-bold text-[#2C190F] mb-3">Hygienic Moisture-Barrier Packaging</h3>
          <p className="text-[#4A3E38] text-sm leading-relaxed mb-4">
            Finished powders are packaged in cleanroom conditions using food-grade multi-layer LDPE inner liners enclosed inside heavy-duty corrugated cartons or multi-ply kraft paper sacks, with optional nitrogen flushing for volatile spice powders.
          </p>
        </div>

        {/* Section 7: Certifications with UNVERIFIED Label */}
        <div className="mb-16">
          <SectionHeading
            eyebrow="Regulatory Compliance"
            title="Standards & Certifications"
            subtitle="Commercial food safety certifications are maintained. Note: Badges in development data represent active compliance targets."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: 'FSSAI License', authority: 'Food Safety and Standards Authority of India' },
              { name: 'ISO 22000', authority: 'Food Safety Management Systems' },
              { name: 'HACCP Compliance', authority: 'Hazard Analysis Critical Control Point' },
              { name: 'Halal Compliance', authority: 'Islamic Food Sourcing Standards' },
              { name: 'Kosher Standard', authority: 'Jewish Dietary Food Standards' },
              { name: 'APEDA Registration', authority: 'Agricultural & Processed Food Export Dev' },
            ].map((cert, idx) => (
              <div key={idx} className="bg-white p-6 rounded-2xl border border-[#D9CABE] shadow-xs flex flex-col justify-between">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#ED8619] bg-[#FDF3E8] px-3 py-1 rounded-full mb-3">
                    <span>⚠ Unverified — Development Data</span>
                  </div>
                  <h4 className="font-serif text-lg font-bold text-[#2C190F] mb-1">{cert.name}</h4>
                  <p className="text-xs text-[#736760] mb-4">{cert.authority}</p>
                </div>
                <p className="text-[11px] text-[#736760] italic border-t border-[#F2ECE3] pt-2">
                  Official certificates provided directly upon formal commercial inquiry.
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Section 8: Quality Enquiry CTA */}
        <div className="bg-[#2C190F] text-white p-8 sm:p-12 rounded-3xl text-center shadow-md">
          <h3 className="font-serif text-2xl sm:text-3xl font-bold mb-3">
            Require Batch Certificate of Analysis (COA) or Technical Data Sheets?
          </h3>
          <p className="text-white/80 max-w-xl mx-auto mb-6 text-sm">
            Our quality control documentation is furnished for every shipment. Contact our QA desk directly.
          </p>
          <PrimaryButton to="/request-sample?type=coa">Request Technical Data Sheet</PrimaryButton>
        </div>
      </PageContainer>
    </div>
  );
};

/* =========================================================================
   5. CONTACT US PAGE
   ========================================================================= */
export const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    inquiryType: 'bulk_order',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="py-12 bg-[#F8F6F0]">
      <PageContainer>
        <Breadcrumb items={[{ label: 'Home', path: '/' }, { label: 'Contact Us' }]} />

        <SectionHeading
          eyebrow="Commercial Sourcing Desk"
          title="Connect with Kannimar Agro Processing"
          subtitle="Reach our sales and plant logistics team for wholesale quotes, contract drying, or product consultations."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Contact Form */}
          <div className="lg:col-span-7 bg-white p-8 rounded-3xl border border-[#D9CABE] shadow-xs">
            {submitted ? (
              <div className="py-12 text-center">
                <span className="w-12 h-12 bg-[#EBF2EC] text-[#496845] rounded-full inline-flex items-center justify-center text-2xl mb-4">
                  ✓
                </span>
                <h3 className="font-serif text-2xl font-bold text-[#2C190F] mb-2">Inquiry Registered</h3>
                <p className="text-sm text-[#736760] max-w-md mx-auto mb-6">
                  Thank you for reaching out. A commercial sales specialist will review your request and contact you within 24 business hours.
                </p>
                <PrimaryButton onClick={() => setSubmitted(false)}>Send Another Message</PrimaryButton>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <TextInput
                  id="contact-name"
                  label="Full Name"
                  name="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Anand Kumar"
                  required
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <TextInput
                    id="contact-email"
                    label="Corporate Email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@company.com"
                    required
                  />
                  <TextInput
                    id="contact-phone"
                    label="Phone / WhatsApp"
                    name="phone"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91 98765 43210"
                    required
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <TextInput
                    id="contact-company"
                    label="Company / Enterprise"
                    name="company"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    placeholder="Apex Food Formulations"
                  />
                  <SelectInput
                    id="contact-type"
                    label="Inquiry Type"
                    name="inquiryType"
                    value={formData.inquiryType}
                    onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
                    options={[
                      { value: 'bulk_order', label: 'Commercial Bulk Order' },
                      { value: 'sample_request', label: 'Product Sample Request' },
                      { value: 'contract_drying', label: 'Custom Dehydration Service' },
                      { value: 'export', label: 'Export Consultation' },
                    ]}
                  />
                </div>
                <TextAreaInput
                  id="contact-message"
                  label="Message / Specifications"
                  name="message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Specify product requirements, intended application, or target volumes..."
                  required
                />
                <PrimaryButton type="submit" className="w-full sm:w-auto">
                  Submit Commercial Inquiry
                </PrimaryButton>
              </form>
            )}
          </div>

          {/* Plant & Channel Info */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="bg-white p-8 rounded-3xl border border-[#D9CABE] shadow-xs">
              <h3 className="font-serif text-xl font-bold text-[#2C190F] mb-4">Plant Coordinates</h3>
              <p className="text-sm text-[#4A3E38] leading-relaxed mb-6">
                <strong>Kannimar Agro Processing</strong>
                <br />
                Agricultural Processing Corridor
                <br />
                Tamil Nadu, India
              </p>
              <div className="pt-4 border-t border-[#D9CABE] space-y-3">
                <WhatsAppButton className="w-full text-center" />
                <p className="text-xs text-[#736760] text-center">
                  Direct WhatsApp Sales Support available Mon—Sat
                </p>
              </div>
            </div>
          </div>
        </div>
      </PageContainer>
    </div>
  );
};

/* =========================================================================
   6. SAMPLE REQUEST PAGE (B2B QUALIFICATION FLOW)
   ========================================================================= */
export const RequestSamplePage: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    designation: '',
    address: '',
    products: 'mango-powder',
    volume: '1-5 MT',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="py-12 bg-[#F8F6F0]">
      <PageContainer size="narrow">
        <Breadcrumb items={[{ label: 'Home', path: '/' }, { label: 'Sample Request' }]} />

        <SectionHeading
          eyebrow="Commercial Evaluation"
          title="Request Product Evaluation Samples"
          subtitle="We supply 100g – 500g laboratory testing samples to verified food manufacturers, seasoning blenders, and institutional buyers."
        />

        <div className="bg-white p-8 sm:p-10 rounded-3xl border border-[#D9CABE] shadow-xs">
          {submitted ? (
            <div className="py-12 text-center">
              <span className="w-12 h-12 bg-[#EBF2EC] text-[#496845] rounded-full inline-flex items-center justify-center text-2xl mb-4">
                ✓
              </span>
              <h3 className="font-serif text-2xl font-bold text-[#2C190F] mb-2">Sample Request Submitted</h3>
              <p className="text-sm text-[#736760] max-w-md mx-auto mb-6">
                Your sample ticket (KAP-SMP-2026) has been registered. Our technical desk will contact you to confirm shipping details and courier tracking.
              </p>
              <PrimaryButton onClick={() => setSubmitted(false)}>Submit Another Request</PrimaryButton>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <TextInput
                  id="sample-name"
                  label="Contact Person Name"
                  name="name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                />
                <TextInput
                  id="sample-designation"
                  label="Designation / Role"
                  name="designation"
                  value={form.designation}
                  onChange={(e) => setForm({ ...form, designation: e.target.value })}
                  placeholder="R&D / Procurement Manager"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <TextInput
                  id="sample-company"
                  label="Company Name"
                  name="company"
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                  required
                />
                <TextInput
                  id="sample-email"
                  label="Corporate Email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <SelectInput
                  id="sample-product"
                  label="Requested Product Line"
                  name="products"
                  value={form.products}
                  onChange={(e) => setForm({ ...form, products: e.target.value })}
                  options={[
                    { value: 'mango-powder', label: 'Spray-Dried Mango Powder' },
                    { value: 'beetroot-powder', label: 'Spray-Dried Beetroot Powder' },
                    { value: 'moringa-powder', label: 'Organic Moringa Powder' },
                    { value: 'tomato-powder', label: 'Spray-Dried Tomato Powder' },
                    { value: 'onion-powder', label: 'Dehydrated White Onion Powder' },
                    { value: 'spices', label: 'Kannimar Heritage Spices' },
                  ]}
                  required
                />
                <SelectInput
                  id="sample-volume"
                  label="Estimated Annual Volume"
                  name="volume"
                  value={form.volume}
                  onChange={(e) => setForm({ ...form, volume: e.target.value })}
                  options={[
                    { value: 'pilot', label: 'Trial / Lab Formulation (< 1 MT)' },
                    { value: '1-5 MT', label: '1 - 5 Metric Tons' },
                    { value: '5-20 MT', label: '5 - 20 Metric Tons' },
                    { value: '20+ MT', label: '20+ Metric Tons (Container Loads)' },
                  ]}
                />
              </div>

              <TextAreaInput
                id="sample-address"
                label="Physical Shipping Address (with Postal Code & Country)"
                name="address"
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                required
              />

              <PrimaryButton type="submit" className="w-full">
                Submit Commercial Sample Request
              </PrimaryButton>
            </form>
          )}
        </div>
      </PageContainer>
    </div>
  );
};

/* =========================================================================
   7. PRIVACY POLICY & TERMS PAGES
   ========================================================================= */
export const PrivacyPolicyPage: React.FC = () => {
  return (
    <div className="py-12 bg-[#F8F6F0]">
      <PageContainer size="narrow">
        <Breadcrumb items={[{ label: 'Home', path: '/' }, { label: 'Privacy Policy' }]} />
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#2C190F] mb-6">Privacy Policy</h1>
        <div className="bg-white p-8 rounded-2xl border border-[#D9CABE] space-y-4 text-sm text-[#4A3E38] leading-relaxed">
          <p>
            Kannimar Agro Processing respects the confidentiality of commercial partners and buyers. Information collected through business inquiries, quote requests, and sample dispatches is stored securely and used solely for commercial transaction fulfillment.
          </p>
          <h3 className="font-bold text-base text-[#2C190F]">Data Retention & Commercial Inquiries</h3>
          <p>
            We do not share, sell, or disclose corporate customer contact parameters, sample trial notes, or formulation inquiries to third parties.
          </p>
        </div>
      </PageContainer>
    </div>
  );
};

export const TermsPage: React.FC = () => {
  return (
    <div className="py-12 bg-[#F8F6F0]">
      <PageContainer size="narrow">
        <Breadcrumb items={[{ label: 'Home', path: '/' }, { label: 'Terms & Conditions' }]} />
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#2C190F] mb-6">Terms & Conditions</h1>
        <div className="bg-white p-8 rounded-2xl border border-[#D9CABE] space-y-4 text-sm text-[#4A3E38] leading-relaxed">
          <p>
            All quotations and product technical datasheets supplied by Kannimar Agro Processing are provided for commercial B2B evaluation. Prices remain subject to seasonal raw material agricultural fluctuations unless committed under signed supply agreements.
          </p>
          <h3 className="font-bold text-base text-[#2C190F]">Sample Evaluation</h3>
          <p>
            Samples dispatched for laboratory trials are provided under standard commercial goodwill and do not constitute a perpetual supply guarantee without mutual contract confirmation.
          </p>
        </div>
      </PageContainer>
    </div>
  );
};
