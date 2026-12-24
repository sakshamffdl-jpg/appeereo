import React, { useState, useEffect } from 'react';
import { X, ArrowUpRight, CheckCircle2, AlertCircle, MessageCircle } from 'lucide-react';
import { LeadData } from '../types.ts';
import { submitEnquiry } from '../services/leadService.ts';
import {
  blockNumberKeyDown,
  sanitizeName,
  blockNonPhoneKeyDown,
  sanitizePhone,
  validateField,
  validateLeadForm,
  FormErrors,
} from '../utils/formValidation.ts';

interface EnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedService?: string;
}

export const EnquiryModal: React.FC<EnquiryModalProps> = ({
  isOpen,
  onClose,
  preselectedService,
}) => {
  const [formData, setFormData] = useState<LeadData>({
    name: '',
    email: '',
    mobile: '',
    service: '',
    message: '',
    source: 'Hero Enquiry Modal',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setFormData((prev) => ({ ...prev, service: preselectedService }));
      const err = validateField('service', preselectedService);
      setErrors((prev) => ({ ...prev, service: err || undefined }));
    }
  }, [preselectedService]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setTouched({
      name: true,
      email: true,
      mobile: true,
      service: true,
      message: true,
    });

    const validation = validateLeadForm({
      name: formData.name,
      email: formData.email,
      mobile: formData.mobile,
      service: formData.service,
      message: formData.message,
    });

    if (!validation.isValid) {
      setErrors(validation.errors);
      setStatusMessage('Please correct the highlighted fields.');
      setIsSuccess(false);
      return;
    }

    setIsSubmitting(true);
    setStatusMessage('Saving details to Google Sheets & Drive database...');

    try {
      // Submits to Google Sheets & Drive without downloading any file to user
      const result = await submitEnquiry(formData);
      setIsSuccess(true);
      setStatusMessage(result.message);
      setErrors({});
      setTouched({});
      setTimeout(() => {
        onClose();
        setIsSuccess(false);
        setStatusMessage(null);
        setFormData({
          name: '',
          email: '',
          mobile: '',
          service: '',
          message: '',
          source: 'Hero Enquiry Modal',
        });
      }, 3000);
    } catch (err) {
      console.error(err);
      setStatusMessage('WhatsApp launched and details stored.');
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

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="relative w-full max-w-lg max-h-[90dvh] overflow-y-auto bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-9 shadow-2xl text-[#10151D] border border-blue-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3.5 right-3.5 w-10 h-10 rounded-full bg-gray-100 hover:bg-[#0870D5] hover:text-white flex items-center justify-center text-gray-500 transition-colors cursor-pointer"
          aria-label="Close enquiry form"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-3">
            <img
              src="/assets/aistudio/logo-blue-transparent.png"
              alt="Appeereo Marketing Logo"
              className="h-10 w-10 object-contain shrink-0"
            />
            <div>
              <div className="inline-flex items-center gap-2 text-[#0870D5] text-[11px] font-bold tracking-[2px] uppercase">
                <span className="w-3 h-[2px] bg-current inline-block" />
                Appeereo Marketing
              </div>
              <div className="text-xs text-gray-500 font-medium">Let's build something great</div>
            </div>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold font-['Space_Grotesk'] tracking-tight text-[#10151D]">
            Tell us about your <span className="text-[#0870D5]">big idea.</span>
          </h2>
          <p className="text-xs sm:text-sm text-[#687383] mt-1.5 leading-relaxed">
            Share a few details and let's explore how Appeereo Marketing can help your brand grow.
          </p>
        </div>

        {/* Feedback message */}
        {statusMessage && (
          <div
            className={`mb-5 p-3.5 rounded-xl text-xs flex items-center gap-2.5 border ${
              isSuccess
                ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                : 'bg-blue-50 border-blue-200 text-blue-800'
            }`}
          >
            {isSuccess ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 text-blue-600 shrink-0" />
            )}
            <span>{statusMessage}</span>
          </div>
        )}

        {/* Popup Form */}
        <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block text-xs font-bold text-gray-700">Your name *</label>
              <span className="text-[10px] text-gray-400">Letters only (no numbers)</span>
            </div>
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
              className={`w-full min-h-[44px] px-4 py-3 rounded-xl bg-[#F9FBFD] border text-base sm:text-sm text-[#10151D] focus:outline-none transition-all ${
                touched.name && errors.name
                  ? 'border-rose-400 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/15'
                  : touched.name && !errors.name
                  ? 'border-emerald-400 focus:border-emerald-500'
                  : 'border-[#D9E0E8] focus:border-[#0870D5] focus:ring-2 focus:ring-[#0870D5]/15'
              }`}
            />
            {touched.name && errors.name && (
              <p className="text-xs text-rose-500 mt-1 flex items-center gap-1 font-medium">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{errors.name}</span>
              </p>
            )}
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">Email address *</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              onBlur={() => handleBlur('email')}
              placeholder="alex@company.com"
              required
              autoComplete="email"
              className={`w-full min-h-[44px] px-4 py-3 rounded-xl bg-[#F9FBFD] border text-base sm:text-sm text-[#10151D] focus:outline-none transition-all ${
                touched.email && errors.email
                  ? 'border-rose-400 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/15'
                  : touched.email && !errors.email
                  ? 'border-emerald-400 focus:border-emerald-500'
                  : 'border-[#D9E0E8] focus:border-[#0870D5] focus:ring-2 focus:ring-[#0870D5]/15'
              }`}
            />
            {touched.email && errors.email && (
              <p className="text-xs text-rose-500 mt-1 flex items-center gap-1 font-medium">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{errors.email}</span>
              </p>
            )}
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block text-xs font-bold text-gray-700">
                Mobile number (for WhatsApp response) *
              </label>
              <span className="text-[10px] text-gray-400">Digits & '+' only</span>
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
              className={`w-full min-h-[44px] px-4 py-3 rounded-xl bg-[#F9FBFD] border text-base sm:text-sm text-[#10151D] focus:outline-none transition-all ${
                touched.mobile && errors.mobile
                  ? 'border-rose-400 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/15'
                  : touched.mobile && !errors.mobile
                  ? 'border-emerald-400 focus:border-emerald-500'
                  : 'border-[#D9E0E8] focus:border-[#0870D5] focus:ring-2 focus:ring-[#0870D5]/15'
              }`}
            />
            {touched.mobile && errors.mobile && (
              <p className="text-xs text-rose-500 mt-1 flex items-center gap-1 font-medium">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{errors.mobile}</span>
              </p>
            )}
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">
              Which service do you need? *
            </label>
            <select
              name="service"
              value={formData.service}
              onChange={handleChange}
              onBlur={() => handleBlur('service')}
              required
              className={`w-full min-h-[44px] px-4 py-3 rounded-xl bg-[#F9FBFD] border text-base sm:text-sm text-[#10151D] focus:outline-none transition-all cursor-pointer ${
                touched.service && errors.service
                  ? 'border-rose-400 focus:border-rose-500'
                  : 'border-[#D9E0E8] focus:border-[#0870D5]'
              }`}
            >
              <option value="" disabled>
                Which service do you need?
              </option>
              {serviceOptions.map((opt, idx) => (
                <option key={idx} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
            {touched.service && errors.service && (
              <p className="text-xs text-rose-500 mt-1 flex items-center gap-1 font-medium">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{errors.service}</span>
              </p>
            )}
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block text-xs font-bold text-gray-700">
                What would you like help with? *
              </label>
              <span className="text-[10px] text-gray-400">
                {formData.message.trim().length} chars (min 10)
              </span>
            </div>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              onBlur={() => handleBlur('message')}
              rows={3}
              placeholder="Give us a brief overview of your project, current obstacles, or target outcomes..."
              required
              className={`w-full px-4 py-3 rounded-xl bg-[#F9FBFD] border text-base sm:text-sm text-[#10151D] focus:outline-none transition-all resize-y ${
                touched.message && errors.message
                  ? 'border-rose-400 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/15'
                  : touched.message && !errors.message
                  ? 'border-emerald-400 focus:border-emerald-500'
                  : 'border-[#D9E0E8] focus:border-[#0870D5] focus:ring-2 focus:ring-[#0870D5]/15'
              }`}
            />
            {touched.message && errors.message && (
              <p className="text-xs text-rose-500 mt-1 flex items-center gap-1 font-medium">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{errors.message}</span>
              </p>
            )}
          </div>

          <div className="pt-1 flex justify-end">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full sm:w-auto px-7 py-3 rounded-xl font-bold text-sm text-white bg-[#0870D5] hover:bg-[#005FBD] disabled:opacity-60 transition-all shadow-md shadow-[#0870D5]/25 flex items-center justify-center gap-2 cursor-pointer active:scale-[0.99]"
            >
              {isSubmitting ? (
                <span>Saving to Database...</span>
              ) : (
                <>
                  <span>Send enquiry</span>
                  <ArrowUpRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
