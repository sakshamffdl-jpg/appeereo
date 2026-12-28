import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  MessageCircle,
  Phone,
  Mail,
  Clock,
  ArrowUpRight,
  CheckCircle2,
  AlertCircle,
  Building2,
  Globe,
  Sparkles,
  MapPin,
  ExternalLink,
  Code2,
  Copy,
  Check,
  Share2,
} from 'lucide-react';
import { LeadData } from '../types.ts';
import { submitEnquiry, WHATSAPP_NUMBER } from '../services/leadService.ts';
import { SITE_CONFIG } from '../config/siteConfig.ts';
import {
  blockNumberKeyDown,
  sanitizeName,
  blockNonPhoneKeyDown,
  sanitizePhone,
  validateField,
  validateLeadForm,
  FormErrors,
} from '../utils/formValidation.ts';

export const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState<LeadData>({
    name: '',
    email: '',
    mobile: '',
    service: 'SEO',
    budget: '',
    websiteUrl: '',
    message: '',
    source: 'Dedicated Contact Page',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);
  const [lastSubmittedWhatsAppUrl, setLastSubmittedWhatsAppUrl] = useState<string | null>(null);
  const [lastSubmitTime, setLastSubmitTime] = useState<number>(0);
  const [showSheetsGuide, setShowSheetsGuide] = useState(false);
  const [copiedScript, setCopiedScript] = useState(false);

  // Exact dropdown services as specified in prompt section 10.A
  const serviceOptions = [
    'SEO',
    'Social Media Marketing',
    'Website Development',
    'Graphic Design & Branding',
    'Digital Advertising',
    'Content Marketing',
    'Other',
  ];

  // Budget options
  const budgetOptions = [
    'Flexible / Seeking Recommendation',
    '₹30,000 - ₹60,000 / mo',
    '₹60,000 - ₹1,20,000 / mo',
    '₹1,20,000+ / mo (Aggressive Growth)',
    'One-time Fixed Project',
  ];

  // JavaScript handler: Name input strictly prevents entering numbers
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

  // JavaScript handler: Phone input allows only phone digits & '+'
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

  const handleCopyScript = () => {
    navigator.clipboard.writeText(SITE_CONFIG.googleSheets.scriptCode);
    setCopiedScript(true);
    setTimeout(() => setCopiedScript(false), 2500);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Prevent duplicate submissions within 5 seconds
    const now = Date.now();
    if (isSubmitting || now - lastSubmitTime < 5000) {
      return;
    }

    setTouched({
      name: true,
      email: true,
      mobile: true,
      service: true,
      message: true,
      websiteUrl: true,
    });

    const validation = validateLeadForm({
      name: formData.name,
      email: formData.email,
      mobile: formData.mobile,
      service: formData.service,
      message: formData.message,
    });

    // Optional website validation
    if (formData.websiteUrl && formData.websiteUrl.trim()) {
      const siteError = validateField('websiteUrl', formData.websiteUrl);
      if (siteError) {
        validation.errors.websiteUrl = siteError;
        validation.isValid = false;
      }
    }

    if (!validation.isValid) {
      setErrors(validation.errors);
      setStatusMessage('Please correct the highlighted errors before submitting.');
      setIsSuccess(false);

      const firstErrorField = Object.keys(validation.errors)[0];
      const element = document.querySelector(`[name="${firstErrorField}"]`) as HTMLElement;
      if (element) {
        element.focus();
      }
      return;
    }

    setIsSubmitting(true);
    setLastSubmitTime(now);
    setStatusMessage('Syncing with Google Sheets & preparing WhatsApp message...');

    try {
      const submissionData: LeadData = {
        name: formData.name.trim(),
        email: formData.email.trim(),
        mobile: formData.mobile.trim(),
        service: formData.service,
        budget: formData.budget || 'Not specified',
        website: formData.websiteUrl?.trim() || '',
        websiteUrl: formData.websiteUrl?.trim() || '',
        message: formData.message.trim(),
        source: 'Dedicated Contact Us Page',
      };

      const result = await submitEnquiry(submissionData);
      setIsSuccess(true);
      setStatusMessage(result.message);
      setLastSubmittedWhatsAppUrl(result.whatsappUrl);
      setErrors({});
      setTouched({});

      // Reset form fields
      setFormData({
        name: '',
        email: '',
        mobile: '',
        service: 'SEO',
        budget: '',
        websiteUrl: '',
        message: '',
        source: 'Dedicated Contact Us Page',
      });
    } catch (err) {
      console.error(err);
      setIsSuccess(false);
      setStatusMessage('Failed to connect to Google Sheets. Please contact us via direct WhatsApp.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="pt-20 sm:pt-24 pb-16 sm:pb-24 bg-[#F6F8FB] min-h-screen">
      {/* Top Breadcrumb */}
      <div className="container mx-auto px-4 sm:px-5 max-w-[1180px] pt-4 sm:pt-6 mb-5 sm:mb-8">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-[#687383]">
          <Link to="/" className="hover:text-[#0870D5] transition-colors">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#10151D]">Contact Us</span>
        </nav>
      </div>

      {/* Header */}
      <section className="container mx-auto px-4 sm:px-5 max-w-3xl mb-10 sm:mb-14 text-center">
        <div className="inline-flex items-center gap-2 text-[#0870D5] text-xs font-bold tracking-[2px] uppercase mb-3 sm:mb-4">
          <span className="w-4 h-[2px] bg-current inline-block" />
          Direct Agency Connection
        </div>
        <h1 className="text-3xl sm:text-6xl font-bold font-['Space_Grotesk'] text-[#10151D] tracking-tight leading-[1.06]">
          Let's Engineer Your <br className="hidden sm:inline" />
          <span className="text-[#0870D5]">Next Growth Chapter.</span>
        </h1>
        <p className="text-[#687383] text-sm sm:text-lg mt-4 sm:mt-5 leading-relaxed">
          Have a question or ready to scale your brand? Complete the project enquiry form below.
          Every submission is saved to Google Sheets and routed directly to our leadership on WhatsApp.
        </p>
      </section>

      {/* Main Grid: Direct Channels & Form */}
      <section className="container mx-auto px-4 sm:px-5 max-w-[1180px] mb-12 sm:mb-16">
        <div className="rounded-3xl bg-[#262C36] text-white p-4 sm:p-10 lg:p-14 shadow-2xl border border-white/10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-10 lg:gap-14">
            {/* Left Column: Direct Communication Hub */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-6 sm:space-y-8">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 text-[#82C1FF] text-xs font-bold tracking-[2px] uppercase">
                  Fast Track Communications
                </div>

                <h2 className="text-2xl sm:text-4xl font-bold font-['Space_Grotesk'] leading-tight">
                  Reach Out Directly. <br />
                  <span className="text-[#82C1FF]">We respond within 2 hours.</span>
                </h2>

                <p className="text-white/70 text-sm leading-relaxed">
                  Every enquiry is evaluated directly by our senior team. Choose your preferred
                  channel below or submit your project details.
                </p>

                {/* Direct Channel Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-1 gap-3 pt-3">
                  {/* WhatsApp Direct Card */}
                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                      SITE_CONFIG.whatsapp.defaultMessage
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 rounded-2xl bg-[#25D366]/10 border border-[#25D366]/30 hover:bg-[#25D366]/20 transition-all flex items-center justify-between gap-2 group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-xl bg-[#25D366] flex items-center justify-center text-white shrink-0 shadow-sm">
                        <MessageCircle className="w-5 h-5 fill-white" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs text-[#25D366] font-semibold truncate">WhatsApp Line</div>
                        <div className="text-sm lg:text-base font-semibold text-white truncate">{SITE_CONFIG.whatsapp.display}</div>
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-white/60 group-hover:text-white transition-colors shrink-0" />
                  </a>

                  {/* Phone Call Card */}
                  <a
                    href={`tel:${SITE_CONFIG.phone.tel}`}
                    className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all flex items-center justify-between gap-2 group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-xl bg-[#0870D5] flex items-center justify-center text-white shrink-0 shadow-sm">
                        <Phone className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs text-white/60 font-medium truncate">Direct Phone</div>
                        <div className="text-sm lg:text-base font-semibold text-white truncate">{SITE_CONFIG.phone.display}</div>
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-white/60 group-hover:text-white transition-colors shrink-0" />
                  </a>

                  {/* Email Card */}
                  <a
                    href={`mailto:${SITE_CONFIG.email.address}`}
                    className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all flex items-center justify-between gap-2 group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-xl bg-[#278CFF] flex items-center justify-center text-white shrink-0 shadow-sm">
                        <Mail className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs text-white/60 font-medium truncate">Official Email</div>
                        <div className="text-sm lg:text-base font-semibold text-white truncate">{SITE_CONFIG.email.display}</div>
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-white/60 group-hover:text-white transition-colors shrink-0" />
                  </a>
                </div>
              </div>

              {/* Guarantees & Studio Info */}
              <div className="space-y-4 pt-4 border-t border-white/10">
                <div className="flex items-center gap-2.5 text-xs text-white/80">
                  <Clock className="w-4 h-4 text-[#82C1FF] shrink-0" />
                  <span>2-Hour Initial Review SLA during business hours (Mon-Sat, 9AM-8PM IST).</span>
                </div>

                {/* Google Sheets Setup Instructions Trigger */}
                <button
                  type="button"
                  onClick={() => setShowSheetsGuide(!showSheetsGuide)}
                  className="w-full text-left p-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors flex items-center justify-between text-xs text-[#82C1FF] font-medium cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <Code2 className="w-4 h-4 text-[#82C1FF]" />
                    <span>View Google Sheets Apps Script Setup</span>
                  </span>
                  <span className="text-[11px] underline">
                    {showSheetsGuide ? 'Hide Code' : 'Show Setup Guide'}
                  </span>
                </button>
              </div>
            </div>

            {/* Right Column: Complete Contact Form */}
            <div className="lg:col-span-7 bg-[#1C222C] p-4 sm:p-9 rounded-2xl border border-white/10">
              <div className="mb-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider bg-[#0870D5]/20 text-[#82C1FF] mb-2 border border-[#0870D5]/30">
                  <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                  Direct Project Inquiry
                </div>
                <h3 className="text-xl sm:text-2xl font-bold font-['Space_Grotesk'] text-white">
                  Send Your Project Details
                </h3>
                <p className="text-xs sm:text-sm text-white/60 mt-1">
                  Fill in your requirements below. We'll analyze your request, log it to Google Sheets,
                  and open WhatsApp to connect directly.
                </p>
              </div>

              {/* Status & Feedback Banner */}
              {statusMessage && (
                <div
                  className={`mb-5 p-4 rounded-xl text-xs sm:text-sm flex flex-col gap-3 border ${
                    isSuccess
                      ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-300'
                      : 'bg-rose-500/15 border-rose-500/30 text-rose-200'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {isSuccess ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                    ) : (
                      <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                    )}
                    <div>
                      <p className="font-semibold">{statusMessage}</p>
                      {isSuccess && (
                        <p className="text-[11px] text-white/70 mt-1">
                          Your enquiry has been logged to Google Sheets and prefilled for WhatsApp.
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Direct WhatsApp Action Button inside success notification */}
                  {isSuccess && lastSubmittedWhatsAppUrl && (
                    <div className="pt-2 border-t border-emerald-500/20 flex flex-wrap items-center gap-3">
                      <a
                        href={lastSubmittedWhatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-xs shadow-md transition-all active:scale-[0.98]"
                      >
                        <MessageCircle className="w-4 h-4 fill-white" />
                        <span>Open WhatsApp Conversation Now</span>
                      </a>
                      <span className="text-[11px] text-white/60">
                        (If popup was blocked by your browser)
                      </span>
                    </div>
                  )}
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Full Name field: Strictly prevents entering numbers */}
                  <div>
                    <label className="block text-xs font-semibold text-white/80 mb-1.5 flex items-center justify-between">
                      <span>Full Name *</span>
                      <span className="text-[10px] text-white/40 font-normal">Letters only</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onKeyDown={blockNumberKeyDown}
                      onChange={handleNameChange}
                      onBlur={() => handleBlur('name')}
                      placeholder="e.g. Alex Morgan"
                      required
                      autoComplete="name"
                      className={`w-full min-h-[44px] px-4 py-3 rounded-xl bg-white/5 border text-white placeholder-white/40 text-base sm:text-sm focus:outline-none transition-all ${
                        touched.name && errors.name
                          ? 'border-rose-500 focus:border-rose-400 focus:ring-1 focus:ring-rose-400'
                          : touched.name && !errors.name
                          ? 'border-emerald-500/60 focus:border-emerald-400'
                          : 'border-white/15 focus:border-[#64B4FF] focus:ring-1 focus:ring-[#64B4FF]'
                      }`}
                    />
                    {touched.name && errors.name && (
                      <p className="text-xs text-rose-400 mt-1.5 flex items-center gap-1 font-medium">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  {/* Email Address field */}
                  <div>
                    <label className="block text-xs font-semibold text-white/80 mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      onBlur={() => handleBlur('email')}
                      placeholder="alex@example.com"
                      required
                      autoComplete="email"
                      className={`w-full min-h-[44px] px-4 py-3 rounded-xl bg-white/5 border text-white placeholder-white/40 text-base sm:text-sm focus:outline-none transition-all ${
                        touched.email && errors.email
                          ? 'border-rose-500 focus:border-rose-400 focus:ring-1 focus:ring-rose-400'
                          : touched.email && !errors.email
                          ? 'border-emerald-500/60 focus:border-emerald-400'
                          : 'border-white/15 focus:border-[#64B4FF] focus:ring-1 focus:ring-[#64B4FF]'
                      }`}
                    />
                    {touched.email && errors.email && (
                      <p className="text-xs text-rose-400 mt-1.5 flex items-center gap-1 font-medium">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Mobile Number field: Only phone digits permitted */}
                  <div>
                    <label className="block text-xs font-semibold text-white/80 mb-1.5 flex items-center justify-between">
                      <span>Mobile Number *</span>
                      <span className="text-[10px] text-white/40 font-normal">Digits & '+' only</span>
                    </label>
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
                      className={`w-full min-h-[44px] px-4 py-3 rounded-xl bg-white/5 border text-white placeholder-white/40 text-base sm:text-sm focus:outline-none transition-all ${
                        touched.mobile && errors.mobile
                          ? 'border-rose-500 focus:border-rose-400 focus:ring-1 focus:ring-rose-400'
                          : touched.mobile && !errors.mobile
                          ? 'border-emerald-500/60 focus:border-emerald-400'
                          : 'border-white/15 focus:border-[#64B4FF] focus:ring-1 focus:ring-[#64B4FF]'
                      }`}
                    />
                    {touched.mobile && errors.mobile && (
                      <p className="text-xs text-rose-400 mt-1.5 flex items-center gap-1 font-medium">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.mobile}</span>
                      </p>
                    )}
                  </div>

                  {/* Website URL field (optional) */}
                  <div>
                    <label className="block text-xs font-semibold text-white/80 mb-1.5 flex items-center justify-between">
                      <span>Website URL</span>
                      <span className="text-[10px] text-white/40 font-normal">Optional</span>
                    </label>
                    <input
                      type="text"
                      name="websiteUrl"
                      value={formData.websiteUrl || ''}
                      onChange={handleChange}
                      onBlur={() => handleBlur('websiteUrl')}
                      placeholder="https://yourbrand.com"
                      className={`w-full min-h-[44px] px-4 py-3 rounded-xl bg-white/5 border text-white placeholder-white/40 text-base sm:text-sm focus:outline-none transition-all ${
                        touched.websiteUrl && errors.websiteUrl
                          ? 'border-rose-500 focus:border-rose-400'
                          : 'border-white/15 focus:border-[#64B4FF]'
                      }`}
                    />
                    {touched.websiteUrl && errors.websiteUrl && (
                      <p className="text-xs text-rose-400 mt-1.5 flex items-center gap-1 font-medium">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.websiteUrl}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Service Needed dropdown (exact options from prompt) */}
                  <div>
                    <label className="block text-xs font-semibold text-white/80 mb-1.5">
                      Service Needed *
                    </label>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      onBlur={() => handleBlur('service')}
                      required
                      className={`w-full min-h-[44px] px-4 py-3 rounded-xl bg-[#262C36] border text-white text-base sm:text-sm focus:outline-none transition-all cursor-pointer ${
                        touched.service && errors.service
                          ? 'border-rose-500 focus:border-rose-400'
                          : 'border-white/15 focus:border-[#64B4FF]'
                      }`}
                    >
                      {serviceOptions.map((opt) => (
                        <option key={opt} value={opt} className="bg-[#262C36] text-white">
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Estimated Budget dropdown (optional) */}
                  <div>
                    <label className="block text-xs font-semibold text-white/80 mb-1.5 flex items-center justify-between">
                      <span>Estimated Budget</span>
                      <span className="text-[10px] text-white/40 font-normal">Optional</span>
                    </label>
                    <select
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      className="w-full min-h-[44px] px-4 py-3 rounded-xl bg-[#262C36] border border-white/15 text-white text-base sm:text-sm focus:outline-none focus:border-[#64B4FF] cursor-pointer"
                    >
                      <option value="" className="bg-[#262C36] text-white">
                        Select budget range (optional)
                      </option>
                      {budgetOptions.map((b) => (
                        <option key={b} value={b} className="bg-[#262C36] text-white">
                          {b}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Project Details / Message */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="block text-xs font-semibold text-white/80">
                      Project Details / Message *
                    </label>
                    <span className="text-[11px] text-white/40">
                      {formData.message.trim().length} chars (min 10)
                    </span>
                  </div>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    onBlur={() => handleBlur('message')}
                    rows={4}
                    placeholder="Tell us about your brand goals, target audience, timeline, or current challenges..."
                    required
                    className={`w-full px-4 py-3 rounded-xl bg-white/5 border text-white placeholder-white/40 text-base sm:text-sm focus:outline-none transition-all resize-y ${
                      touched.message && errors.message
                        ? 'border-rose-500 focus:border-rose-400 focus:ring-1 focus:ring-rose-400'
                        : touched.message && !errors.message
                        ? 'border-emerald-500/60 focus:border-emerald-400'
                        : 'border-white/15 focus:border-[#64B4FF] focus:ring-1 focus:ring-[#64B4FF]'
                    }`}
                  />
                  {touched.message && errors.message && (
                    <p className="text-xs text-rose-400 mt-1.5 flex items-center gap-1 font-medium">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                {/* Form Action Buttons with Duplicate Prevention */}
                <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto px-7 py-3 rounded-xl font-bold text-sm text-white bg-[#0870D5] hover:bg-[#005FBD] disabled:opacity-60 transition-all shadow-md shadow-[#0870D5]/25 flex items-center justify-center gap-2 cursor-pointer active:scale-[0.99]"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        <span>Saving to Google Sheets...</span>
                      </span>
                    ) : (
                      <>
                        <span>Submit Project Details</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </>
                    )}
                  </button>

                  {/* Direct WhatsApp button */}
                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                      formData.name
                        ? `Hello Appeereo Marketing! My name is ${formData.name}. ${
                            formData.service ? `I am interested in ${formData.service}. ` : ''
                          }${formData.message || ''}`
                        : 'Hello Appeereo Marketing! I would like to chat about growing my brand.'
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto px-5 py-3 rounded-xl font-bold text-sm text-white bg-[#25D366] hover:bg-[#20bd5a] transition-all flex items-center justify-center gap-2 shadow-md shadow-[#25D366]/25 active:scale-[0.99]"
                  >
                    <MessageCircle className="w-4 h-4 fill-white text-white" />
                    <span>Quick WhatsApp Chat</span>
                  </a>
                </div>
              </form>
            </div>
          </div>

          {/* Expandable Google Sheets Setup Guide Box */}
          {showSheetsGuide && (
            <div className="mt-10 pt-8 border-t border-white/10 animate-in fade-in duration-300">
              <div className="bg-[#171F2B] rounded-2xl p-6 sm:p-8 border border-[#0870D5]/40 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-[#82C1FF] block mb-1">
                      Integration Technical Reference
                    </span>
                    <h3 className="text-lg font-bold font-['Space_Grotesk'] text-white">
                      Google Apps Script Web App Backend Instructions
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyScript}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0870D5] hover:bg-[#005FBD] text-white text-xs font-bold transition-all self-start sm:self-auto cursor-pointer"
                  >
                    {copiedScript ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    <span>{copiedScript ? 'Code Copied!' : 'Copy Script Code'}</span>
                  </button>
                </div>

                <p className="text-xs text-white/70 leading-relaxed">
                  To connect this form to your own Google Sheet:
                  <br />
                  1. Create a new Google Sheet and click <strong>Extensions &gt; Apps Script</strong>.
                  <br />
                  2. Paste the snippet below into <code>Code.gs</code> and click <strong>Save</strong>.
                  <br />
                  3. Click <strong>Deploy &gt; New deployment &gt; Select type: Web App</strong>.
                  <br />
                  4. Set <em>Execute as:</em> <strong>Me</strong> and <em>Who has access:</em> <strong>Anyone</strong>.
                  <br />
                  5. Copy your Web App URL and update <code>SITE_CONFIG.googleSheets.webAppUrl</code>.
                </p>

                <div className="relative rounded-xl overflow-hidden bg-black/60 border border-white/10 p-3.5 sm:p-4 font-mono text-[11px] text-emerald-300 max-h-60 overflow-auto">
                  <pre className="whitespace-pre">{SITE_CONFIG.googleSheets.scriptCode}</pre>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Social Media Channels Grid (Section 10.D) */}
      <section className="container mx-auto px-4 sm:px-5 max-w-[1180px] mb-12 sm:mb-16">
        <div className="bg-white rounded-3xl p-5 sm:p-10 border border-[rgba(16,21,29,0.12)] shadow-sm">
          <div className="text-center max-w-xl mx-auto mb-6 sm:mb-8">
            <span className="text-xs font-bold uppercase tracking-widest text-[#0870D5] block mb-2">
              Stay Connected
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold font-['Space_Grotesk'] text-[#10151D]">
              Official Social Media Channels
            </h2>
            <p className="text-xs sm:text-sm text-[#687383] mt-2">
              Follow Appeereo Marketing for marketing breakdowns, agency culture, and daily strategy tips.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
            {SITE_CONFIG.socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-3.5 sm:p-4 rounded-2xl bg-[#F6F8FB] hover:bg-[#EAF4FF] border border-gray-100 hover:border-[#0870D5]/30 transition-all flex flex-col items-center text-center space-y-2 shadow-xs hover:shadow-md"
              >
                <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-[#0870D5] shadow-xs group-hover:scale-110 transition-transform">
                  <Share2 className="w-5 h-5 text-[#0870D5]" />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#10151D] group-hover:text-[#0870D5] transition-colors">
                    {social.name}
                  </div>
                  <div className="text-[10px] text-[#687383]">{social.handle}</div>
                </div>
                <span className="text-[10px] font-semibold text-[#0870D5] inline-flex items-center gap-0.5 opacity-80 group-hover:opacity-100">
                  Connect ↗
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Embedded Google Map Section (Section 10.E) */}
      <section className="container mx-auto px-4 sm:px-5 max-w-[1180px]">
        <div className="bg-white rounded-3xl p-5 sm:p-10 border border-[rgba(16,21,29,0.12)] shadow-sm overflow-hidden">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5 sm:mb-6">
            <div>
              <div className="inline-flex items-center gap-2 text-[#0870D5] text-xs font-bold tracking-[2px] uppercase mb-1">
                <MapPin className="w-4 h-4 text-[#0870D5]" />
                Studio Base & Operational Hub
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold font-['Space_Grotesk'] text-[#10151D]">
                {SITE_CONFIG.location.title}
              </h2>
              <p className="text-xs sm:text-sm text-[#687383] mt-1">
                {SITE_CONFIG.location.addressLine1} · {SITE_CONFIG.location.addressLine2}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <a
                href={SITE_CONFIG.location.directMapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto min-h-[42px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-gray-200 hover:border-[#0870D5] text-[#10151D] hover:text-[#0870D5] text-xs font-bold transition-all"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Map Frame Container */}
          <div className="relative rounded-2xl overflow-hidden border border-gray-200 h-[260px] sm:h-[420px] w-full bg-slate-100 shadow-inner">
            <iframe
              title="Appeereo Marketing Operational Studio Base"
              src={SITE_CONFIG.location.mapEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full grayscale-[25%] contrast-[1.05]"
            />

            {/* Overlaid Location Badge */}
            <div className="absolute bottom-4 left-4 p-3.5 rounded-xl bg-[#10151D]/90 text-white backdrop-blur-md border border-white/20 shadow-lg text-xs max-w-xs hidden sm:block">
              <div className="font-bold flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Appeereo Operations Studio</span>
              </div>
              <div className="text-[11px] text-white/70 mt-1">
                Servicing clients across India & global timezones (APAC, EMEA, Americas).
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
