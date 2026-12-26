import React, { useState, useEffect } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Sparkles,
  ChevronDown,
  MessageCircle,
  HelpCircle,
  Send,
  Layers,
  Zap,
  AlertCircle,
} from 'lucide-react';
import { ALL_SERVICES } from '../data/siteData.ts';
import { submitEnquiry, WHATSAPP_NUMBER } from '../services/leadService.ts';
import { LeadData } from '../types.ts';
import {
  blockNumberKeyDown,
  sanitizeName,
  blockNonPhoneKeyDown,
  sanitizePhone,
  validateField,
  validateLeadForm,
  FormErrors,
} from '../utils/formValidation.ts';

interface ServiceDetailPageProps {
  onOpenEnquiry: (serviceName?: string) => void;
}

export const ServiceDetailPage: React.FC<ServiceDetailPageProps> = ({ onOpenEnquiry }) => {
  const { slug } = useParams<{ slug: string }>();
  const service = ALL_SERVICES.find((s) => s.slug === slug);

  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [formData, setFormData] = useState<LeadData>({
    name: '',
    email: '',
    mobile: '',
    service: service?.title || 'Service Inquiry',
    budget: '',
    message: '',
    source: `Service Page: ${service?.title || 'Unknown'}`,
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);

  // Sync form service and reset FAQ state when navigating between /services/:slug pages
  useEffect(() => {
    if (service) {
      setOpenFaqIdx(0);
      setStatusMessage(null);
      setIsSuccess(false);
      setErrors({});
      setTouched({});
      setFormData((prev) => ({
        ...prev,
        service: service.title,
        source: `Service Page: ${service.title}`,
      }));
    }
  }, [slug, service?.title]);

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  // Name handler: blocks numbers
  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value;
    const cleanValue = sanitizeName(rawValue);
    setFormData((prev) => ({ ...prev, name: cleanValue }));

    const error = validateField('name', cleanValue);
    setErrors((prev) => ({
      ...prev,
      name: /[0-9]/.test(rawValue) ? 'Numbers are not allowed in name.' : error || undefined,
    }));
  };

  // Phone handler: blocks non-phone characters
  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const cleanValue = sanitizePhone(e.target.value);
    setFormData((prev) => ({ ...prev, mobile: cleanValue }));

    const error = validateField('mobile', cleanValue);
    setErrors((prev) => ({ ...prev, mobile: error || undefined }));
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    const error = validateField(name, value);
    setErrors((prev) => ({ ...prev, [name]: error || undefined }));
  };

  const handleBlur = (field: string) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const val = (formData as any)[field] || '';
    const error = validateField(field, val);
    setErrors((prev) => ({ ...prev, [field]: error || undefined }));
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setTouched({
      name: true,
      email: true,
      mobile: true,
      message: true,
    });

    const validation = validateLeadForm({
      name: formData.name,
      email: formData.email,
      mobile: formData.mobile,
      service: service.title,
      message: formData.message,
    });

    if (!validation.isValid) {
      setErrors(validation.errors);
      setStatusMessage('Please correct the highlighted fields before submitting.');
      setIsSuccess(false);
      return;
    }

    setIsSubmitting(true);
    setStatusMessage('Saving details to Google Sheets & Drive database...');

    try {
      // Submits to Google Sheets & Drive without downloading any file to user
      const result = await submitEnquiry({ ...formData, service: service.title });
      setIsSuccess(true);
      setStatusMessage(result.message);
      setErrors({});
      setTouched({});
      setFormData({
        name: '',
        email: '',
        mobile: '',
        service: service.title,
        budget: '',
        message: '',
        source: `Service Page: ${service.title}`,
      });
    } catch (err) {
      console.error(err);
      setStatusMessage('Enquiry logged and WhatsApp launched.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const otherServices = ALL_SERVICES.filter((s) => s.id !== service.id).slice(0, 3);

  return (
    <div className="pt-20 sm:pt-24 pb-16 sm:pb-24 bg-[#F6F8FB]">
      {/* Top Breadcrumb & Back Link */}
      <div className="container mx-auto px-4 sm:px-5 max-w-[1180px] pt-4 sm:pt-6 mb-5 sm:mb-8">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold text-[#687383]">
          <Link to="/" className="hover:text-[#0870D5] transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link to="/services" className="hover:text-[#0870D5] transition-colors">
            Services
          </Link>
          <span>/</span>
          <span className="text-[#10151D]">{service.title}</span>
        </div>
      </div>

      {/* Hero Header */}
      <section className="container mx-auto px-4 sm:px-5 max-w-[1180px] mb-12 sm:mb-16">
        <div className="rounded-3xl bg-[#10151D] text-white p-5 sm:p-14 border border-white/10 shadow-2xl relative overflow-hidden">
          {/* Subtle background glow */}
          <div
            className="absolute top-0 right-0 w-96 h-96 bg-[#0870D5]/20 rounded-full blur-3xl pointer-events-none"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center relative z-10">
            <div className="lg:col-span-7 space-y-4 sm:space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="px-3 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider bg-white/10 text-[#82C1FF] border border-white/15">
                  {service.categoryLabel}
                </span>
                <span className="text-xs font-mono text-white/60">{service.number}</span>
              </div>

              <h1 className="text-[28px] sm:text-5xl lg:text-6xl font-bold font-['Space_Grotesk'] leading-[1.08] tracking-tight text-white">
                {service.title}
              </h1>

              <p className="text-base sm:text-xl text-[#82C1FF] font-medium leading-relaxed">
                {service.tagline}
              </p>

              <p className="text-white/75 text-sm sm:text-base leading-relaxed max-w-xl whitespace-pre-line">
                {service.longDescription}
              </p>

              <div className="pt-2 sm:pt-4">
                <button
                  type="button"
                  onClick={() => onOpenEnquiry(service.title)}
                  className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold text-white bg-[#0870D5] hover:bg-[#005FBD] transition-all shadow-md shadow-[#0870D5]/25 cursor-pointer text-sm active:scale-[0.99]"
                >
                  <span>Inquire for {service.title}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Visual Hero Card */}
            <div className="lg:col-span-5 relative">
              <div className="rounded-2xl overflow-hidden border border-white/20 shadow-2xl relative h-[240px] sm:h-[380px]">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                <div className="absolute bottom-3 left-3 right-3 sm:bottom-6 sm:left-6 sm:right-6 p-3 sm:p-4 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-between gap-2">
                  <div>
                    <div className="text-[11px] sm:text-xs text-white/70">Historical Outcome</div>
                    <div className="text-xl sm:text-2xl font-black font-['Space_Grotesk'] text-white tabular-nums">
                      {service.metrics}
                    </div>
                  </div>
                  <span className="text-[11px] sm:text-xs font-semibold text-[#82C1FF] max-w-[130px] text-right">
                    {service.metricsLabel}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Sub-Services Grid */}
      {service.subServices && service.subServices.length > 0 && (
        <section className="container mx-auto px-4 sm:px-5 max-w-[1180px] mb-14 sm:mb-20">
          <div className="mb-8 sm:mb-10">
            <div className="text-xs font-bold uppercase tracking-widest text-[#0870D5] mb-2">
              Services
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold font-['Space_Grotesk'] text-[#10151D]">
              {service.title} Services
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {service.subServices.map((sub, idx) => (
              <article
                key={idx}
                className="bg-white rounded-2xl p-5 sm:p-6 border border-[rgba(16,21,29,0.12)] shadow-xs hover:border-[#0870D5]/40 hover:shadow-md transition-all space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-lg font-bold font-['Space_Grotesk'] text-[#10151D]">
                    {sub.title}
                  </h3>
                  <span className="text-xs font-mono font-bold text-[#0870D5] bg-[#EAF4FF] px-2 py-0.5 rounded-md">
                    0{idx + 1}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[#687383] leading-relaxed">
                  {sub.description}
                </p>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Our Process & Why Appeereo */}
      <section className="container mx-auto px-4 sm:px-5 max-w-[1180px] mb-14 sm:mb-20">
        {service.processDescription && (
          <div className="mb-8 sm:mb-10 rounded-3xl bg-[#10151D] text-white p-6 sm:p-10 border border-white/10 shadow-xl">
            <div className="text-xs font-bold uppercase tracking-widest text-[#82C1FF] mb-2">
              Workflow
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold font-['Space_Grotesk'] text-white mb-3">
              {service.processTitle || 'Our Process'}
            </h2>
            <p className="text-sm sm:text-base text-white/80 leading-relaxed max-w-3xl">
              {service.processDescription}
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10">
          {/* Why Appeereo / Capabilities */}
          <div className="bg-white rounded-3xl p-5 sm:p-10 border border-[rgba(16,21,29,0.12)] shadow-sm space-y-5 sm:space-y-6">
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-[#0870D5] mb-2">
                {service.whyTitle || 'Why Appeereo?'}
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold font-['Space_Grotesk'] text-[#10151D]">
                {service.whySubtitle || 'What We Execute for You'}
              </h2>
            </div>

            <div className="space-y-3.5">
              {service.features.map((feature, idx) => (
                <div key={idx} className="flex items-start gap-3 p-3 rounded-xl bg-[#F6F8FB]">
                  <CheckCircle2 className="w-5 h-5 text-[#0870D5] shrink-0 mt-0.5" />
                  <span className="text-sm font-medium text-[#262C36] leading-relaxed">
                    {feature}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Tangible Deliverables */}
          <div className="bg-white rounded-3xl p-5 sm:p-10 border border-[rgba(16,21,29,0.12)] shadow-sm space-y-5 sm:space-y-6 flex flex-col justify-between">
            <div className="space-y-6">
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-[#0870D5] mb-2">
                  Accountability & Assets
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold font-['Space_Grotesk'] text-[#10151D]">
                  Tangible Deliverables You Receive
                </h2>
              </div>

              <div className="space-y-3.5">
                {service.deliverables.map((deliv, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 p-3.5 rounded-xl border border-blue-100 bg-blue-50/40"
                  >
                    <Layers className="w-5 h-5 text-[#0870D5] shrink-0 mt-0.5" />
                    <span className="text-sm font-semibold text-[#10151D] leading-relaxed">
                      {deliv}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Inset Photo Asset */}
            <div className="grid grid-cols-2 gap-3 pt-4">
              {service.galleryImages.map((imgUrl, idx) => (
                <div key={idx} className="rounded-xl overflow-hidden h-28 border border-gray-200">
                  <img
                    src={imgUrl}
                    alt={`${service.title} work proof ${idx + 1}`}
                    className="w-full h-full object-cover hover:scale-105 transition-transform"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pricing & Packages Section */}
      <section className="container mx-auto px-4 sm:px-5 max-w-[1180px] mb-14 sm:mb-20">
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
          <div className="text-xs font-bold uppercase tracking-widest text-[#0870D5] mb-2">
            Investment Structure
          </div>
          <h2 className="text-2xl sm:text-4xl font-bold font-['Space_Grotesk'] text-[#10151D]">
            Transparent {service.title} Packages
          </h2>
          <p className="text-[#687383] text-sm mt-2">
            Select the tier aligned with your brand's current stage, or contact us for custom scope.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-8">
          {service.pricingTiers.map((tier, idx) => (
            <div
              key={idx}
              className={`rounded-3xl p-5 md:p-5 lg:p-8 flex flex-col justify-between transition-all duration-300 ${
                tier.isPopular
                  ? 'bg-[#10151D] text-white shadow-2xl border-2 border-[#0870D5] relative scale-100 lg:-translate-y-2'
                  : 'bg-white text-[#10151D] border border-[rgba(16,21,29,0.12)] shadow-sm'
              }`}
            >
              <div>
                {tier.isPopular && (
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#0870D5] text-white mb-4">
                    <Sparkles className="w-3 h-3 text-amber-300" />
                    Recommended Choice
                  </div>
                )}

                <h3 className="text-lg lg:text-xl font-bold font-['Space_Grotesk'] mb-2">{tier.name}</h3>

                <p className={`text-xs mb-6 ${tier.isPopular ? 'text-white/70' : 'text-[#687383]'}`}>
                  {tier.description}
                </p>

                <div className="flex flex-wrap items-baseline gap-1 mb-6 pb-6 border-b border-gray-200/20">
                  <span className="text-2xl lg:text-4xl font-extrabold font-['Space_Grotesk'] tabular-nums">
                    {tier.price}
                  </span>
                  <span className={`text-xs ${tier.isPopular ? 'text-white/60' : 'text-[#687383]'}`}>
                    {tier.period}
                  </span>
                </div>

                <div className="space-y-3 mb-8">
                  <div
                    className={`text-xs font-bold uppercase tracking-wider ${
                      tier.isPopular ? 'text-[#82C1FF]' : 'text-[#0870D5]'
                    }`}
                  >
                    Included In This Tier:
                  </div>
                  {tier.highlights.map((item, hIdx) => (
                    <div key={hIdx} className="flex items-start gap-2.5 text-xs">
                      <CheckCircle2
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          tier.isPopular ? 'text-[#82C1FF]' : 'text-[#0870D5]'
                        }`}
                      />
                      <span className={tier.isPopular ? 'text-white/85' : 'text-[#262C36]'}>
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => onOpenEnquiry(`${service.title} (${tier.name} Tier)`)}
                className={`w-full py-3.5 px-5 rounded-full font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md ${
                  tier.isPopular
                    ? 'bg-[#0870D5] hover:bg-[#005FBD] text-white shadow-[#0870D5]/30'
                    : 'bg-[#F6F8FB] hover:bg-[#0870D5] text-[#0870D5] hover:text-white border border-gray-200'
                }`}
              >
                <span>Select {tier.name}</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Dedicated Lead Form & FAQ Section */}
      <section className="container mx-auto px-4 sm:px-5 max-w-[1180px] mb-14 sm:mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* FAQ Accordion */}
          <div className="lg:col-span-6 space-y-5 sm:space-y-6">
            <div>
              <div className="inline-flex items-center gap-2 text-[#0870D5] text-xs font-bold tracking-[2px] uppercase mb-2">
                <HelpCircle className="w-4 h-4" />
                Frequently Asked
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold font-['Space_Grotesk'] text-[#10151D]">
                Questions on {service.title}
              </h2>
            </div>

            <div className="space-y-3">
              {service.faq.map((item, fIdx) => {
                const isOpen = openFaqIdx === fIdx;
                return (
                  <div
                    key={fIdx}
                    className="rounded-2xl border border-[rgba(16,21,29,0.12)] bg-white overflow-hidden transition-all"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? null : fIdx)}
                      className="w-full min-h-[48px] p-4 sm:p-5 text-left flex items-center justify-between gap-3 cursor-pointer"
                    >
                      <span className="text-sm font-bold font-['Space_Grotesk'] text-[#10151D]">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-gray-500 shrink-0 transition-transform ${
                          isOpen ? 'rotate-180 text-[#0870D5]' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-4 sm:px-5 pb-4 sm:pb-5 pt-0 text-xs sm:text-sm text-[#687383] leading-relaxed border-t border-gray-50">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Fast On-Page Contact Form */}
          <div className="lg:col-span-6 bg-[#262C36] text-white p-5 sm:p-9 rounded-3xl border border-white/10 shadow-xl">
            <h3 className="text-xl sm:text-2xl font-bold font-['Space_Grotesk'] mb-1">
              Start Your {service.title} Project
            </h3>
            <p className="text-xs text-white/65 mb-6">
              Connect directly with our senior practitioners. We respond within 2 hours.
            </p>

            {statusMessage && (
              <div
                className={`mb-4 p-3.5 rounded-xl text-xs flex items-center gap-2 border ${
                  isSuccess
                    ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300'
                    : 'bg-blue-500/20 border-blue-500/40 text-blue-200'
                }`}
              >
                <span>{statusMessage}</span>
              </div>
            )}

            <form onSubmit={handleFormSubmit} noValidate className="space-y-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-xs font-semibold text-white/80">Your Name *</label>
                    <span className="text-[10px] text-white/40">Letters only</span>
                  </div>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onKeyDown={blockNumberKeyDown}
                    onChange={handleNameChange}
                    onBlur={() => handleBlur('name')}
                    placeholder="e.g. John Doe"
                    required
                    autoComplete="name"
                    className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-white/5 border text-base sm:text-sm text-white placeholder-white/40 focus:outline-none transition-all ${
                      touched.name && errors.name
                        ? 'border-rose-400 focus:border-rose-400'
                        : touched.name && !errors.name
                        ? 'border-emerald-400'
                        : 'border-white/15 focus:border-[#64B4FF]'
                    }`}
                  />
                  {touched.name && errors.name && (
                    <p className="text-xs text-rose-400 mt-1 flex items-center gap-1 font-medium">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>
                <div>
                  <label className="block text-xs font-semibold text-white/80 mb-1">Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    onBlur={() => handleBlur('email')}
                    placeholder="john@company.com"
                    required
                    autoComplete="email"
                    className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-white/5 border text-base sm:text-sm text-white placeholder-white/40 focus:outline-none transition-all ${
                      touched.email && errors.email
                        ? 'border-rose-400 focus:border-rose-400'
                        : touched.email && !errors.email
                        ? 'border-emerald-400'
                        : 'border-white/15 focus:border-[#64B4FF]'
                    }`}
                  />
                  {touched.email && errors.email && (
                    <p className="text-xs text-rose-400 mt-1 flex items-center gap-1 font-medium">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-xs font-semibold text-white/80">
                    Mobile Number (for WhatsApp) *
                  </label>
                  <span className="text-[10px] text-white/40">Digits only</span>
                </div>
                <input
                  type="tel"
                  name="mobile"
                  value={formData.mobile}
                  onKeyDown={blockNonPhoneKeyDown}
                  onChange={handlePhoneChange}
                  onBlur={() => handleBlur('mobile')}
                  placeholder="+91 98765 43210"
                  required
                  autoComplete="tel"
                  className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-white/5 border text-base sm:text-sm text-white placeholder-white/40 focus:outline-none transition-all ${
                    touched.mobile && errors.mobile
                      ? 'border-rose-400 focus:border-rose-400'
                      : touched.mobile && !errors.mobile
                      ? 'border-emerald-400'
                      : 'border-white/15 focus:border-[#64B4FF]'
                  }`}
                />
                {touched.mobile && errors.mobile && (
                  <p className="text-xs text-rose-400 mt-1 flex items-center gap-1 font-medium">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.mobile}</span>
                  </p>
                )}
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-xs font-semibold text-white/80">Project Details *</label>
                  <span className="text-[10px] text-white/40">
                    {formData.message.trim().length} chars (min 10)
                  </span>
                </div>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  onBlur={() => handleBlur('message')}
                  rows={3}
                  placeholder={`Tell us about your ${service.title} objectives, current blockers, or target timeline...`}
                  required
                  className={`w-full px-3.5 py-2.5 rounded-xl bg-white/5 border text-base sm:text-sm text-white placeholder-white/40 focus:outline-none transition-all resize-y ${
                    touched.message && errors.message
                      ? 'border-rose-400 focus:border-rose-400'
                      : touched.message && !errors.message
                      ? 'border-emerald-400'
                      : 'border-white/15 focus:border-[#64B4FF]'
                  }`}
                />
                {touched.message && errors.message && (
                  <p className="text-xs text-rose-400 mt-1 flex items-center gap-1 font-medium">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.message}</span>
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto px-7 py-3 rounded-xl font-bold text-white bg-[#0870D5] hover:bg-[#005FBD] disabled:opacity-60 transition-all shadow-md shadow-[#0870D5]/25 flex items-center justify-center gap-2 cursor-pointer text-sm active:scale-[0.99]"
              >
                {isSubmitting ? (
                  <span>Saving to Database...</span>
                ) : (
                  <>
                    <span>Submit Project Scope</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Service CTA Banner */}
      {service.ctaBanner && (
        <section className="container mx-auto px-4 sm:px-5 max-w-[1180px] mb-14 sm:mb-16">
          <div className="rounded-3xl bg-[#0870D5] text-white p-6 sm:p-10 lg:p-12 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <h2 className="text-2xl sm:text-4xl font-bold font-['Space_Grotesk'] text-white">
                {service.ctaBanner.title}
              </h2>
              <p className="text-sm sm:text-base text-white/85 leading-relaxed">
                {service.ctaBanner.description}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenEnquiry(service.title)}
              className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded-full bg-white text-[#10151D] hover:bg-[#F6F8FB] font-bold text-xs sm:text-sm transition-all shadow-lg cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Get Started</span>
              <ArrowUpRight className="w-4 h-4 text-[#0870D5]" />
            </button>
          </div>
        </section>
      )}

      {/* Explore Other Services */}
      <section className="container mx-auto px-4 sm:px-5 max-w-[1180px]">
        <div className="pt-8 sm:pt-10 border-t border-gray-200">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6 sm:mb-8">
            <h3 className="text-xl sm:text-2xl font-bold font-['Space_Grotesk'] text-[#10151D]">
              Explore Related Growth Disciplines
            </h3>
            <Link
              to="/services"
              className="text-xs sm:text-sm font-bold text-[#0870D5] hover:underline flex items-center gap-1 self-start sm:self-auto"
            >
              <span>View All Services</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {otherServices.map((other) => (
              <Link
                key={other.id}
                to={`/services/${other.slug}`}
                className="group bg-white p-6 rounded-2xl border border-[rgba(16,21,29,0.12)] hover:-translate-y-1 hover:border-[#0870D5]/50 transition-all flex flex-col justify-between"
              >
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#0870D5]">
                    {other.number}
                  </span>
                  <h4 className="text-lg font-bold font-['Space_Grotesk'] text-[#10151D] group-hover:text-[#0870D5] transition-colors mt-1 mb-2">
                    {other.title}
                  </h4>
                  <p className="text-xs text-[#687383] line-clamp-2">{other.description}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between text-xs font-bold text-[#0870D5]">
                  <span>View Details</span>
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
