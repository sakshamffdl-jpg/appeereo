import React, { useState, useEffect } from 'react';
import {
  MessageCircle,
  Phone,
  Mail,
  Clock,
  ArrowUpRight,
  CheckCircle2,
  AlertCircle,
  Send,
  Instagram,
} from 'lucide-react';
import { LeadData } from '../../types.ts';
import { WHATSAPP_NUMBER, submitEnquiry } from '../../services/leadService.ts';
import { SITE_CONFIG } from '../../config/siteConfig.ts';
import {
  blockNumberKeyDown,
  sanitizeName,
  blockNonPhoneKeyDown,
  sanitizePhone,
  validateField,
  validateLeadForm,
  FormErrors,
} from '../../utils/formValidation.ts';

interface ContactSectionProps {
  preselectedService?: string;
}

export const LandingContactSection: React.FC<ContactSectionProps> = ({ preselectedService }) => {
  const [formData, setFormData] = useState<LeadData>({
    name: '',
    email: '',
    mobile: '',
    service: '',
    budget: '',
    websiteUrl: '',
    message: '',
    source: 'Homepage Contact Section',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);
  const [lastSubmittedWhatsAppUrl, setLastSubmittedWhatsAppUrl] = useState<string | null>(null);
  const [lastSubmitTime, setLastSubmitTime] = useState<number>(0);

  useEffect(() => {
    if (preselectedService) {
      setFormData((prev) => ({ ...prev, service: preselectedService }));
      const err = validateField('service', preselectedService);
      setErrors((prev) => ({ ...prev, service: err || undefined }));
    }
  }, [preselectedService]);

  // Name handler: strictly blocks numeric keystrokes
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

  // Phone handler: permits only digits and '+'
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Prevent rapid duplicate clicks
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

    if (formData.websiteUrl && formData.websiteUrl.trim()) {
      const siteErr = validateField('websiteUrl', formData.websiteUrl);
      if (siteErr) {
        validation.errors.websiteUrl = siteErr;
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
    setStatusMessage('Saving details to Google Sheets & preparing WhatsApp message...');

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
        source: 'Homepage Contact Section',
      };

      const result = await submitEnquiry(submissionData);
      setIsSuccess(true);
      setStatusMessage(result.message);
      setLastSubmittedWhatsAppUrl(result.whatsappUrl);
      setErrors({});
      setTouched({});
      setFormData({
        name: '',
        email: '',
        mobile: '',
        service: '',
        budget: '',
        websiteUrl: '',
        message: '',
        source: 'Homepage Contact Section',
      });
    } catch (err) {
      console.error(err);
      setIsSuccess(false);
      setStatusMessage('Could not connect to Google Sheets. Please contact us directly via WhatsApp.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const serviceOptions = [
    'Website Development',
    'SEO & Organic Growth',
    'Social Media Marketing',
    'Branding & Design',
    'Graphic Design',
    'Content Creation',
    'Paid Advertising',
    'Custom Growth Strategy',
    'Other',
  ];

  const budgetOptions = [
    'Flexible / Seeking Consultation',
    '₹30,000 - ₹60,000 / mo',
    '₹60,000 - ₹1,20,000 / mo',
    '₹1,20,000+ / mo (Enterprise Scale)',
    'One-time Fixed Project',
  ];

  return (
    <section id="contact" className="py-14 sm:py-20 lg:py-24 bg-white relative">
      <div className="container mx-auto px-4 sm:px-5 max-w-[1180px]">
        {/* Contact Main Box */}
        <div className="rounded-2xl sm:rounded-3xl bg-[#262C36] text-white p-4 sm:p-10 lg:p-14 shadow-2xl border border-white/10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-14">
            {/* Left Column: Direct Communication Hub */}
            <div className="lg:col-span-5 flex flex-col space-y-6 sm:space-y-8">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2.5 text-[#82C1FF] text-xs font-bold tracking-[2px] uppercase">
                  <span className="w-6 h-[2px] bg-current inline-block" />
                  Your next move starts here
                </div>

                <h2 className="text-3xl sm:text-5xl font-bold font-['Space_Grotesk'] leading-[1.08] tracking-tight">
                  Got a big idea? <br />
                  Let's <span className="text-[#82C1FF]">make it happen.</span>
                </h2>

                <p className="text-white/70 text-sm sm:text-base leading-relaxed">
                  Tell us a little about your business and what you'd like to achieve. We'll take
                  it from there with tailored strategy and clear next steps.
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
                    className="p-3.5 rounded-2xl bg-[#25D366]/10 border border-[#25D366]/30 hover:bg-[#25D366]/20 transition-all flex items-center justify-between gap-2 group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-xl bg-[#25D366] flex items-center justify-center text-white shrink-0 shadow-sm">
                        <MessageCircle className="w-5 h-5 fill-white" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs text-[#25D366] font-semibold truncate">WhatsApp Line</div>
                        <div className="text-sm font-semibold text-white truncate">{SITE_CONFIG.whatsapp.display}</div>
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-white/60 group-hover:text-white transition-colors shrink-0" />
                  </a>

                  {/* Phone Call Card */}
                  <a
                    href={`tel:${SITE_CONFIG.phone.tel}`}
                    className="p-3.5 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all flex items-center justify-between gap-2 group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-xl bg-[#0870D5] flex items-center justify-center text-white shrink-0 shadow-sm">
                        <Phone className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs text-white/60 font-medium truncate">Direct Phone</div>
                        <div className="text-sm font-semibold text-white truncate">{SITE_CONFIG.phone.display}</div>
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-white/60 group-hover:text-white transition-colors shrink-0" />
                  </a>

                  {/* Email Card */}
                  <a
                    href={`mailto:${SITE_CONFIG.email.address}`}
                    className="p-3.5 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all flex items-center justify-between gap-2 group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-xl bg-[#278CFF] flex items-center justify-center text-white shrink-0 shadow-sm">
                        <Mail className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs text-white/60 font-medium truncate">Official Email</div>
                        <div className="text-sm font-semibold text-white truncate">{SITE_CONFIG.email.display}</div>
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-white/60 group-hover:text-white transition-colors shrink-0" />
                  </a>

                  {/* Instagram Card */}
                  {(() => {
                    const instagram = SITE_CONFIG.socialLinks.find((s) => s.name === 'Instagram');
                    if (!instagram) return null;
                    return (
                      <a
                        href={instagram.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3.5 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all flex items-center justify-between gap-2 group"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] flex items-center justify-center text-white shrink-0 shadow-sm">
                            <Instagram className="w-5 h-5" />
                          </div>
                          <div className="min-w-0">
                            <div className="text-xs text-white/60 font-medium truncate">Official Instagram</div>
                            <div className="text-sm font-semibold text-white truncate">{instagram.handle}</div>
                          </div>
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-white/60 group-hover:text-white transition-colors shrink-0" />
                      </a>
                    );
                  })()}
                </div>
              </div>

              {/* Social Media Channels & Response Guarantee */}
              <div className="pt-4 border-t border-white/10 space-y-4">
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-white/50 mb-2.5">
                    Connect on Social Media
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {SITE_CONFIG.socialLinks.map((social) => (
                      <a
                        key={social.name}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-[#0870D5] border border-white/10 text-xs font-medium text-white/80 hover:text-white transition-colors"
                      >
                        <span>{social.name}</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </a>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-2.5 text-xs text-white/80">
                  <Clock className="w-4 h-4 text-[#82C1FF] shrink-0" />
                  <span>Guaranteed response within 2 hours during business hours.</span>
                </div>
              </div>
            </div>

            {/* Right Column: Contact & Lead Generation Form */}
            <div className="lg:col-span-7 bg-[#1C222C] p-4 sm:p-8 rounded-2xl border border-white/10">
              <div className="mb-6">
                <h3 className="text-xl sm:text-2xl font-bold font-['Space_Grotesk'] text-white">
                  Send us a message
                </h3>
                <p className="text-xs sm:text-sm text-white/60 mt-1">
                  We'll review your goals and get back with actionable strategy.
                </p>
              </div>

              {/* Status Message Notification */}
              {statusMessage && (
                <div
                  className={`mb-5 p-4 rounded-xl text-xs sm:text-sm flex flex-col gap-2 border ${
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
                          Stored in Google Sheets and forwarded to WhatsApp.
                        </p>
                      )}
                    </div>
                  </div>

                  {isSuccess && lastSubmittedWhatsAppUrl && (
                    <div className="pt-2 border-t border-emerald-500/20">
                      <a
                        href={lastSubmittedWhatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-xs transition-all active:scale-[0.98]"
                      >
                        <MessageCircle className="w-3.5 h-3.5 fill-white" />
                        <span>Open WhatsApp Conversation Now</span>
                      </a>
                    </div>
                  )}
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                {/* Row 1: Name & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name Input */}
                  <div>
                    <label className="block text-xs font-semibold text-white/80 mb-1.5 flex items-center justify-between">
                      <span>Your Name *</span>
                      <span className="text-[10px] text-white/40 font-normal">Letters only</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onKeyDown={blockNumberKeyDown}
                      onChange={handleNameChange}
                      onBlur={() => handleBlur('name')}
                      placeholder="e.g. Rahul Sharma"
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

                  {/* Email Input */}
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
                      placeholder="you@company.com"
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

                {/* Row 2: Phone & Website URL */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Phone Input */}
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
                      placeholder="+91 81071 90955"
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

                  {/* Website URL (optional) */}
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
                      className="w-full min-h-[44px] px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white placeholder-white/40 text-base sm:text-sm focus:outline-none focus:border-[#64B4FF] transition-all"
                    />
                    {touched.websiteUrl && errors.websiteUrl && (
                      <p className="text-xs text-rose-400 mt-1.5 flex items-center gap-1 font-medium">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.websiteUrl}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Row 3: Service & Budget */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Service Needed dropdown */}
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
                      <option value="" className="bg-[#262C36] text-white">
                        Select service
                      </option>
                      {serviceOptions.map((opt) => (
                        <option key={opt} value={opt} className="bg-[#262C36] text-white">
                          {opt}
                        </option>
                      ))}
                    </select>
                    {touched.service && errors.service && (
                      <p className="text-xs text-rose-400 mt-1.5 flex items-center gap-1 font-medium">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.service}</span>
                      </p>
                    )}
                  </div>

                  {/* Estimated Budget (optional) */}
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
                        Select budget scale (optional)
                      </option>
                      {budgetOptions.map((b) => (
                        <option key={b} value={b} className="bg-[#262C36] text-white">
                          {b}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Message */}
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
                    placeholder="Tell us about your brand goals, target audience, or requirements..."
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

                {/* Submit and WhatsApp Buttons */}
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
                        <span>Let's Work Together</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </>
                    )}
                  </button>

                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                      formData.name
                        ? `Hello Appeereo Marketing! My name is ${formData.name}. ${formData.service ? `I need ${formData.service}. ` : ''}${formData.message || ''}`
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
        </div>
      </div>
    </section>
  );
};
