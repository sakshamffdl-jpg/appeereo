import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Mail, Phone, MapPin, Globe, ArrowLeft } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig.ts';

export const PrivacyPolicyPage: React.FC = () => {
  return (
    <div className="pt-20 sm:pt-24 pb-16 sm:pb-24 bg-[#F6F8FB]">
      {/* Breadcrumb */}
      <div className="container mx-auto px-4 sm:px-5 max-w-[960px] pt-4 sm:pt-6 mb-5 sm:mb-8">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-[#687383]">
          <Link to="/" className="hover:text-[#0870D5] transition-colors">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#10151D]">Privacy Policy</span>
        </nav>
      </div>

      {/* Hero Header */}
      <section className="container mx-auto px-4 sm:px-5 max-w-[960px] mb-8 sm:mb-10">
        <div className="rounded-3xl bg-[#10151D] text-white p-6 sm:p-12 border border-white/10 shadow-2xl relative overflow-hidden">
          <div
            className="absolute top-0 right-0 w-72 h-72 bg-[#0870D5]/20 rounded-full blur-3xl pointer-events-none"
            aria-hidden="true"
          />
          <div className="relative z-10 space-y-4">
            <div className="inline-flex items-center gap-2 text-[#82C1FF] text-xs font-bold tracking-[2px] uppercase">
              <ShieldCheck className="w-4 h-4" />
              <span>Legal &amp; Data Protection</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-bold font-['Space_Grotesk'] tracking-tight text-white">
              Privacy Policy
            </h1>
            <p className="text-xs sm:text-sm text-[#82C1FF] font-semibold">
              Last Updated: 24 December 2026
            </p>
            <p className="text-sm sm:text-base text-white/80 leading-relaxed max-w-3xl">
              At Appeereo Marketing, accessible through{' '}
              <a
                href="https://appeereo.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#82C1FF] hover:underline font-medium"
              >
                https://appeereo.com
              </a>
              , we value your privacy and are committed to protecting your personal information.
              This Privacy Policy explains how we collect, use, store, manage and protect your
              information when you visit our website, contact us, or use our digital marketing
              services.
            </p>
            <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
              By accessing or using our website, you agree to the practices described in this
              Privacy Policy.
            </p>
          </div>
        </div>
      </section>

      {/* Policy Sections Card */}
      <section className="container mx-auto px-4 sm:px-5 max-w-[960px]">
        <div className="bg-white rounded-3xl p-6 sm:p-10 lg:p-12 border border-[rgba(16,21,29,0.12)] shadow-sm space-y-8 text-[#262C36] text-sm sm:text-base leading-relaxed">
          {/* 1. Information We Collect */}
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold font-['Space_Grotesk'] text-[#10151D]">
              1. Information We Collect
            </h2>
            <p className="text-[#687383]">
              When you visit our website or contact us regarding our services, we may collect the
              following information:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
              <div className="rounded-2xl bg-[#F6F8FB] p-5 border border-[rgba(16,21,29,0.08)] space-y-2.5">
                <h3 className="text-base font-bold font-['Space_Grotesk'] text-[#10151D]">
                  Personal Information
                </h3>
                <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-[#687383]">
                  <li>Full name</li>
                  <li>Email address</li>
                  <li>Mobile number</li>
                  <li>Company or business name</li>
                  <li>Business website URL</li>
                  <li>Any information you voluntarily provide through our contact forms.</li>
                </ul>
              </div>

              <div className="rounded-2xl bg-[#F6F8FB] p-5 border border-[rgba(16,21,29,0.08)] space-y-2.5">
                <h3 className="text-base font-bold font-['Space_Grotesk'] text-[#10151D]">
                  Business Information
                </h3>
                <p className="text-xs sm:text-sm text-[#687383] leading-relaxed">
                  When you enquire about our services, we may collect information about your
                  business, marketing requirements, industry, goals and project specifications.
                </p>
              </div>

              <div className="rounded-2xl bg-[#F6F8FB] p-5 border border-[rgba(16,21,29,0.08)] space-y-2.5">
                <h3 className="text-base font-bold font-['Space_Grotesk'] text-[#10151D]">
                  Technical Information
                </h3>
                <p className="text-xs text-[#687383]">
                  We may automatically collect certain technical information, including:
                </p>
                <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-[#687383]">
                  <li>IP address</li>
                  <li>Browser type and version</li>
                  <li>Device information</li>
                  <li>Operating system</li>
                  <li>Pages visited on our website</li>
                  <li>Time spent on our website</li>
                  <li>Website traffic and usage information.</li>
                </ul>
              </div>
            </div>
          </div>

          {/* 2. How We Use Your Information */}
          <div className="space-y-3 pt-6 border-t border-gray-100">
            <h2 className="text-xl sm:text-2xl font-bold font-['Space_Grotesk'] text-[#10151D]">
              2. How We Use Your Information
            </h2>
            <p className="text-[#687383]">
              Appeereo Marketing may use your information for the following purposes:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-[#687383]">
              <li>To respond to your enquiries and service requests.</li>
              <li>To provide digital marketing and creative services.</li>
              <li>To communicate with you regarding projects and business opportunities.</li>
              <li>To provide website development, SEO, social media marketing and branding solutions.</li>
              <li>To improve our website, services and user experience.</li>
              <li>To understand customer interests and website performance.</li>
              <li>To send relevant business updates, promotional offers and marketing communications where permitted.</li>
              <li>To maintain website security and prevent fraudulent activities.</li>
            </ul>
          </div>

          {/* 3. Contact Forms and Communication */}
          <div className="space-y-3 pt-6 border-t border-gray-100">
            <h2 className="text-xl sm:text-2xl font-bold font-['Space_Grotesk'] text-[#10151D]">
              3. Contact Forms and Communication
            </h2>
            <p className="text-[#687383]">
              When you submit information through our website contact forms, we may collect your
              name, email address, phone number, service requirements and message.
            </p>
            <p className="text-[#687383]">
              We use this information to understand your requirements and contact you regarding our
              services.
            </p>
            <p className="text-[#687383]">
              If you contact us through WhatsApp, email, telephone or social media, we may retain
              the information you provide to manage your enquiry and communication.
            </p>
          </div>

          {/* 4. Cookies and Tracking Technologies */}
          <div className="space-y-3 pt-6 border-t border-gray-100">
            <h2 className="text-xl sm:text-2xl font-bold font-['Space_Grotesk'] text-[#10151D]">
              4. Cookies and Tracking Technologies
            </h2>
            <p className="text-[#687383]">
              Our website may use cookies and similar tracking technologies to improve your browsing
              experience.
            </p>
            <p className="text-[#687383]">Cookies help us:</p>
            <ul className="list-disc pl-5 space-y-1.5 text-[#687383]">
              <li>Understand how visitors use our website.</li>
              <li>Analyse website traffic and performance.</li>
              <li>Remember user preferences.</li>
              <li>Improve website functionality.</li>
              <li>Understand the effectiveness of our marketing campaigns.</li>
            </ul>
            <p className="text-[#687383]">
              You can manage or disable cookies through your browser settings. However, disabling
              certain cookies may affect some website features.
            </p>
          </div>

          {/* 5. Third-Party Services */}
          <div className="space-y-3 pt-6 border-t border-gray-100">
            <h2 className="text-xl sm:text-2xl font-bold font-['Space_Grotesk'] text-[#10151D]">
              5. Third-Party Services
            </h2>
            <p className="text-[#687383]">
              Our website and business operations may use third-party services to support website
              functionality, analytics, communication, advertising and social media integration.
            </p>
            <p className="text-[#687383]">These services may include:</p>
            <ul className="list-disc pl-5 space-y-1.5 text-[#687383]">
              <li>Google Analytics and other website analytics tools.</li>
              <li>Google Ads and advertising platforms.</li>
              <li>Meta platforms, including Facebook and Instagram.</li>
              <li>WhatsApp for customer communication.</li>
              <li>Website hosting and technical service providers.</li>
              <li>Other third-party tools required for business operations.</li>
            </ul>
            <p className="text-[#687383]">
              These third-party platforms may collect or process information according to their own
              privacy policies. Appeereo Marketing does not control the privacy practices of
              external websites or services.
            </p>
            <p className="text-[#687383]">
              We recommend reviewing the privacy policies of these third-party providers.
            </p>
          </div>

          {/* 6. Sharing of Information */}
          <div className="space-y-3 pt-6 border-t border-gray-100">
            <h2 className="text-xl sm:text-2xl font-bold font-['Space_Grotesk'] text-[#10151D]">
              6. Sharing of Information
            </h2>
            <p className="text-[#687383]">
              We respect your privacy and do not sell your personal information to third parties.
            </p>
            <p className="text-[#687383]">However, we may share information in limited circumstances:</p>
            <ul className="list-disc pl-5 space-y-1.5 text-[#687383]">
              <li>With trusted service providers who help us operate our website or deliver services.</li>
              <li>When required to comply with applicable laws, regulations or legal processes.</li>
              <li>To protect our legal rights, website security and business interests.</li>
              <li>When you provide consent for specific information sharing.</li>
            </ul>
            <p className="text-[#687383]">
              Any information shared will be limited to what is reasonably necessary for the
              relevant purpose.
            </p>
          </div>

          {/* 7. Data Security */}
          <div className="space-y-3 pt-6 border-t border-gray-100">
            <h2 className="text-xl sm:text-2xl font-bold font-['Space_Grotesk'] text-[#10151D]">
              7. Data Security
            </h2>
            <p className="text-[#687383]">
              We take reasonable technical and organisational measures to protect your personal
              information against unauthorised access, misuse, alteration, disclosure or loss.
            </p>
            <p className="text-[#687383]">
              Although we make efforts to protect your information, no method of electronic
              transmission or online storage is completely secure. Therefore, we cannot guarantee
              absolute data security.
            </p>
          </div>

          {/* 8. Data Retention */}
          <div className="space-y-3 pt-6 border-t border-gray-100">
            <h2 className="text-xl sm:text-2xl font-bold font-['Space_Grotesk'] text-[#10151D]">
              8. Data Retention
            </h2>
            <p className="text-[#687383]">
              We retain personal information only for as long as reasonably necessary to fulfil the
              purposes described in this Privacy Policy, including responding to enquiries,
              providing services, maintaining business records and meeting legal obligations.
            </p>
            <p className="text-[#687383]">
              When information is no longer required, we take reasonable steps to delete or securely
              dispose of it, subject to applicable legal requirements.
            </p>
          </div>

          {/* 9. Your Privacy Rights */}
          <div className="space-y-3 pt-6 border-t border-gray-100">
            <h2 className="text-xl sm:text-2xl font-bold font-['Space_Grotesk'] text-[#10151D]">
              9. Your Privacy Rights
            </h2>
            <p className="text-[#687383]">Depending on applicable laws, you may have the right to:</p>
            <ul className="list-disc pl-5 space-y-1.5 text-[#687383]">
              <li>Request access to your personal information.</li>
              <li>Request correction of inaccurate information.</li>
              <li>Request deletion of your personal information.</li>
              <li>Withdraw consent where processing is based on consent.</li>
              <li>Opt out of promotional or marketing communications.</li>
              <li>Raise concerns about how your information is collected or used.</li>
            </ul>
            <p className="text-[#687383]">
              To exercise these rights, you can contact us using the details provided below.
            </p>
          </div>

          {/* 10. Children's Privacy */}
          <div className="space-y-3 pt-6 border-t border-gray-100">
            <h2 className="text-xl sm:text-2xl font-bold font-['Space_Grotesk'] text-[#10151D]">
              10. Children's Privacy
            </h2>
            <p className="text-[#687383]">
              Our website and services are not specifically directed towards children under the age
              of 18.
            </p>
            <p className="text-[#687383]">
              We do not knowingly collect personal information from children without appropriate
              consent where required by applicable law.
            </p>
            <p className="text-[#687383]">
              If you believe that a child has provided us with personal information, please contact
              us so that we can take appropriate action.
            </p>
          </div>

          {/* 11. External Links */}
          <div className="space-y-3 pt-6 border-t border-gray-100">
            <h2 className="text-xl sm:text-2xl font-bold font-['Space_Grotesk'] text-[#10151D]">
              11. External Links
            </h2>
            <p className="text-[#687383]">
              Our website may contain links to third-party websites, social media platforms and
              external resources.
            </p>
            <p className="text-[#687383]">
              Appeereo Marketing is not responsible for the privacy policies, security or content of
              these external websites. We encourage visitors to review their privacy policies
              before sharing personal information.
            </p>
          </div>

          {/* 12. Changes to This Privacy Policy */}
          <div className="space-y-3 pt-6 border-t border-gray-100">
            <h2 className="text-xl sm:text-2xl font-bold font-['Space_Grotesk'] text-[#10151D]">
              12. Changes to This Privacy Policy
            </h2>
            <p className="text-[#687383]">
              Appeereo Marketing reserves the right to update or modify this Privacy Policy whenever
              necessary.
            </p>
            <p className="text-[#687383]">
              Any changes will be published on this page with an updated revision date. We
              encourage visitors to review this page periodically to stay informed about how we
              protect their information.
            </p>
          </div>

          {/* 13. Applicable Laws */}
          <div className="space-y-3 pt-6 border-t border-gray-100">
            <h2 className="text-xl sm:text-2xl font-bold font-['Space_Grotesk'] text-[#10151D]">
              13. Applicable Laws
            </h2>
            <p className="text-[#687383]">
              This Privacy Policy is intended to be interpreted in accordance with applicable laws
              and regulations of India, including relevant data protection and information technology
              laws, as applicable.
            </p>
            <p className="text-[#687383]">
              Where additional privacy laws apply based on a visitor's location, we will handle
              personal information in accordance with applicable legal requirements.
            </p>
          </div>

          {/* 14. Contact Us */}
          <div className="space-y-4 pt-6 border-t border-gray-100">
            <h2 className="text-xl sm:text-2xl font-bold font-['Space_Grotesk'] text-[#10151D]">
              14. Contact Us
            </h2>
            <p className="text-[#687383]">
              If you have any questions, concerns or requests regarding this Privacy Policy or the
              way we handle your personal information, please contact us.
            </p>

            <div className="rounded-2xl bg-[#F6F8FB] border border-[rgba(16,21,29,0.1)] p-5 sm:p-6 space-y-3">
              <div className="text-base font-bold font-['Space_Grotesk'] text-[#10151D]">
                Company Name: {SITE_CONFIG.brandName}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-[#262C36]">
                <a
                  href="https://appeereo.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-[#0870D5] transition-colors"
                >
                  <Globe className="w-4 h-4 text-[#0870D5] shrink-0" />
                  <span>Website: https://appeereo.com</span>
                </a>
                <a
                  href={`mailto:${SITE_CONFIG.email.address}`}
                  className="flex items-center gap-2 hover:text-[#0870D5] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#0870D5] shrink-0" />
                  <span>Email: {SITE_CONFIG.email.display}</span>
                </a>
                <a
                  href={`tel:${SITE_CONFIG.phone.tel}`}
                  className="flex items-center gap-2 hover:text-[#0870D5] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#0870D5] shrink-0" />
                  <span>Phone: {SITE_CONFIG.phone.display}</span>
                </a>
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#0870D5] shrink-0 mt-0.5" />
                  <span>
                    Address: {SITE_CONFIG.location.addressLine1}, {SITE_CONFIG.location.addressLine2}
                  </span>
                </div>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-[#687383]">
              We will make reasonable efforts to respond to privacy-related enquiries within the
              time required by applicable law.
            </p>

            <div className="pt-4 border-t border-gray-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#687383]">
              <span>© 2026 Appeereo Marketing. All Rights Reserved.</span>
              <Link
                to="/"
                className="inline-flex items-center gap-1.5 font-bold text-[#0870D5] hover:underline"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Home</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
