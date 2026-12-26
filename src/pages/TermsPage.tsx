import React from 'react';
import { Link } from 'react-router-dom';
import { FileText, Globe, Mail, MapPin, ArrowLeft } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig.ts';

export const TermsPage: React.FC = () => {
  return (
    <div className="pt-20 sm:pt-24 pb-16 sm:pb-24 bg-[#F6F8FB]">
      {/* Breadcrumb */}
      <div className="container mx-auto px-4 sm:px-5 max-w-[960px] pt-4 sm:pt-6 mb-5 sm:mb-8">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-[#687383]">
          <Link to="/" className="hover:text-[#0870D5] transition-colors">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#10151D]">Terms &amp; Conditions</span>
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
              <FileText className="w-4 h-4" />
              <span>Legal &amp; Service Agreement</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-bold font-['Space_Grotesk'] tracking-tight text-white">
              Terms and Conditions
            </h1>
            <p className="text-xs sm:text-sm text-[#82C1FF] font-semibold">
              Last Updated: 24 December 2026
            </p>
          </div>
        </div>
      </section>

      {/* Terms Content Card */}
      <section className="container mx-auto px-4 sm:px-5 max-w-[960px]">
        <div className="bg-white rounded-3xl p-6 sm:p-10 lg:p-12 border border-[rgba(16,21,29,0.12)] shadow-sm space-y-8 text-[#262C36] text-sm sm:text-base leading-relaxed">
          {/* 1. Introduction */}
          <div className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-bold font-['Space_Grotesk'] text-[#10151D]">
              1. Introduction
            </h2>
            <p className="text-[#687383]">
              Welcome to Appeereo Marketing. These Terms and Conditions outline the rules,
              responsibilities, and guidelines governing your use of our website, services, and
              business communications.
            </p>
            <p className="text-[#687383]">
              Appeereo Marketing is a digital marketing and creative agency dedicated to helping
              businesses build their online presence through strategic marketing, creative
              solutions, and digital innovation.
            </p>
            <p className="text-[#687383]">
              By accessing our website or purchasing our services, you acknowledge that you have
              read, understood, and agreed to these Terms and Conditions.
            </p>
            <p className="text-[#687383]">
              If you do not agree with these terms, please refrain from using our website or
              services.
            </p>
          </div>

          {/* 2. Our Services */}
          <div className="space-y-3 pt-6 border-t border-gray-100">
            <h2 className="text-xl sm:text-2xl font-bold font-['Space_Grotesk'] text-[#10151D]">
              2. Our Services
            </h2>
            <p className="text-[#687383]">
              Appeereo Marketing offers a range of digital solutions designed to help businesses
              strengthen their brand identity, reach their target audience, and grow online.
            </p>
            <p className="text-[#687383]">Our services include:</p>
            <ul className="list-disc pl-5 space-y-1.5 text-[#687383]">
              <li>Digital Marketing Strategy</li>
              <li>Search Engine Optimization (SEO)</li>
              <li>Social Media Marketing and Management</li>
              <li>Google Ads and Meta Ads Management</li>
              <li>Website Design and Development</li>
              <li>Branding and Brand Identity Design</li>
              <li>Graphic Design and Creative Solutions</li>
              <li>Content Creation and Marketing</li>
              <li>Video Editing and Motion Graphics</li>
              <li>Digital Advertising and Campaign Management</li>
            </ul>
            <p className="text-[#687383]">
              Our service offerings may be customized according to individual client requirements.
              The exact scope of work will be discussed and confirmed before the commencement of
              each project.
            </p>
          </div>

          {/* 3. Eligibility and Acceptance */}
          <div className="space-y-3 pt-6 border-t border-gray-100">
            <h2 className="text-xl sm:text-2xl font-bold font-['Space_Grotesk'] text-[#10151D]">
              3. Eligibility and Acceptance
            </h2>
            <p className="text-[#687383]">
              By accessing our website or engaging with Appeereo Marketing, you confirm that:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-[#687383]">
              <li>You are legally capable of entering into a binding agreement.</li>
              <li>All information submitted by you is accurate and up to date.</li>
              <li>You have the necessary authority to represent your business or organization.</li>
              <li>You will not use our website or services for any unlawful or prohibited activity.</li>
            </ul>
          </div>

          {/* 4. Client Responsibilities */}
          <div className="space-y-3 pt-6 border-t border-gray-100">
            <h2 className="text-xl sm:text-2xl font-bold font-['Space_Grotesk'] text-[#10151D]">
              4. Client Responsibilities
            </h2>
            <p className="text-[#687383]">
              To ensure smooth project execution, clients are expected to:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-[#687383]">
              <li>Provide accurate business information and project requirements.</li>
              <li>Share all necessary images, logos, content, and brand materials.</li>
              <li>Provide timely feedback, approvals, and instructions.</li>
              <li>Ensure that all supplied materials are legally authorized for use.</li>
              <li>Maintain access to relevant accounts and platforms when required.</li>
            </ul>
            <p className="text-[#687383]">
              Appeereo Marketing will not be responsible for project delays caused by incomplete
              information, delayed approvals, or a lack of communication from the client.
            </p>
          </div>

          {/* 5. Pricing and Payment Terms */}
          <div className="space-y-3 pt-6 border-t border-gray-100">
            <h2 className="text-xl sm:text-2xl font-bold font-['Space_Grotesk'] text-[#10151D]">
              5. Pricing and Payment Terms
            </h2>
            <p className="text-[#687383]">
              All service prices and payment details will be communicated to clients before the
              project begins.
            </p>
            <p className="text-[#687383]">The following conditions apply:</p>
            <ul className="list-disc pl-5 space-y-1.5 text-[#687383]">
              <li>Payments must be completed according to the mutually agreed payment schedule.</li>
              <li>An advance payment may be required to initiate a project.</li>
              <li>Additional services or work beyond the agreed scope may involve extra charges.</li>
              <li>Applicable taxes will be charged as required by Indian law.</li>
              <li>
                Advertising budgets for platforms such as Google and Meta are separate from agency
                service fees unless otherwise agreed.
              </li>
              <li>
                Work may be paused if agreed payments are not received within the specified period.
              </li>
            </ul>
          </div>

          {/* 6. Project Timeline, Delivery and Revisions */}
          <div className="space-y-3 pt-6 border-t border-gray-100">
            <h2 className="text-xl sm:text-2xl font-bold font-['Space_Grotesk'] text-[#10151D]">
              6. Project Timeline, Delivery and Revisions
            </h2>
            <p className="text-[#687383]">
              Project timelines will be discussed and mutually agreed upon before starting the work.
            </p>
            <p className="text-[#687383]">
              Appeereo Marketing makes reasonable efforts to deliver projects within the agreed
              timeframe. However, delivery dates may be affected by changes in requirements, delayed
              feedback, technical issues, or circumstances beyond our control.
            </p>
            <p className="text-[#687383]">
              The number of revisions included will depend on the selected service package or
              project agreement.
            </p>
            <p className="text-[#687383]">
              Requests involving major design changes, additional features, or work outside the
              original scope may be charged separately.
            </p>
          </div>

          {/* 7. Cancellation and Refund Policy */}
          <div className="space-y-3 pt-6 border-t border-gray-100">
            <h2 className="text-xl sm:text-2xl font-bold font-['Space_Grotesk'] text-[#10151D]">
              7. Cancellation and Refund Policy
            </h2>
            <p className="text-[#687383]">
              Clients wishing to cancel a project must communicate their request through written
              communication.
            </p>
            <p className="text-[#687383]">Refund requests will be evaluated based on:</p>
            <ul className="list-disc pl-5 space-y-1.5 text-[#687383]">
              <li>The amount of work already completed.</li>
              <li>Services already delivered.</li>
              <li>Resources and expenses committed to the project.</li>
              <li>Payment and cancellation conditions agreed upon before commencement.</li>
            </ul>
            <p className="text-[#687383]">
              Payments for completed work, delivered services, or non-recoverable expenses may not
              be refundable.
            </p>
            <p className="text-[#687383]">
              Any eligible refund will be processed in accordance with the agreed terms and
              applicable consumer protection laws.
            </p>
          </div>

          {/* 8. Intellectual Property and Ownership */}
          <div className="space-y-3 pt-6 border-t border-gray-100">
            <h2 className="text-xl sm:text-2xl font-bold font-['Space_Grotesk'] text-[#10151D]">
              8. Intellectual Property and Ownership
            </h2>
            <p className="text-[#687383]">
              All original content, website materials, branding elements, graphics, designs, and
              other creative assets developed by Appeereo Marketing remain our intellectual property
              until ownership or usage rights are transferred under a written agreement.
            </p>
            <p className="text-[#687383]">
              Clients retain ownership of their original business materials, logos, images, and
              other assets provided to us.
            </p>
            <p className="text-[#687383]">
              Upon completion of the agreed payments, ownership or usage rights for final project
              deliverables will be transferred to the client as specified in the project agreement.
            </p>
            <p className="text-[#687383]">
              Any third-party fonts, images, plugins, software, templates, or licensed resources
              remain subject to their respective copyright and licensing conditions.
            </p>
            <p className="text-[#687383]">
              Appeereo Marketing reserves the right to showcase completed projects in its
              portfolio, website, or promotional materials unless otherwise agreed in writing with
              the client.
            </p>
          </div>

          {/* 9. Marketing Performance Disclaimer */}
          <div className="space-y-3 pt-6 border-t border-gray-100">
            <h2 className="text-xl sm:text-2xl font-bold font-['Space_Grotesk'] text-[#10151D]">
              9. Marketing Performance Disclaimer
            </h2>
            <p className="text-[#687383]">
              At Appeereo Marketing, we focus on delivering strategic, creative, and
              performance-oriented digital marketing solutions.
            </p>
            <p className="text-[#687383]">
              However, digital marketing results depend on multiple external factors, including
              industry competition, market demand, advertising budgets, customer behaviour, search
              engine algorithms, and platform policies.
            </p>
            <p className="text-[#687383]">Therefore, we do not guarantee:</p>
            <ul className="list-disc pl-5 space-y-1.5 text-[#687383]">
              <li>A specific number of leads or inquiries.</li>
              <li>Guaranteed sales, conversions, or revenue.</li>
              <li>Fixed search engine rankings.</li>
              <li>A particular return on advertising investment.</li>
              <li>Guaranteed social media followers, engagement, or reach.</li>
            </ul>
            <p className="text-[#687383]">
              Our commitment is to provide professional services and make reasonable efforts to
              achieve the objectives discussed with our clients.
            </p>
          </div>

          {/* 10. Third-Party Platforms and Integrations */}
          <div className="space-y-3 pt-6 border-t border-gray-100">
            <h2 className="text-xl sm:text-2xl font-bold font-['Space_Grotesk'] text-[#10151D]">
              10. Third-Party Platforms and Integrations
            </h2>
            <p className="text-[#687383]">
              Our services may involve external platforms and tools, including:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-[#687383]">
              <li>Google and Google Ads</li>
              <li>Meta, Facebook, and Instagram</li>
              <li>WhatsApp</li>
              <li>WordPress</li>
              <li>Shopify</li>
              <li>Other advertising, analytics, and marketing platforms.</li>
            </ul>
            <p className="text-[#687383]">
              These platforms operate independently of Appeereo Marketing.
            </p>
            <p className="text-[#687383]">
              We are not responsible for service interruptions, account suspensions, policy changes,
              algorithm updates, technical failures, or restrictions imposed by third-party
              providers.
            </p>
            <p className="text-[#687383]">
              Clients are responsible for complying with the applicable terms and policies of the
              platforms connected to their business.
            </p>
          </div>

          {/* 11. Website Usage and Restrictions */}
          <div className="space-y-3 pt-6 border-t border-gray-100">
            <h2 className="text-xl sm:text-2xl font-bold font-['Space_Grotesk'] text-[#10151D]">
              11. Website Usage and Restrictions
            </h2>
            <p className="text-[#687383]">Visitors and users of our website agree not to:</p>
            <ul className="list-disc pl-5 space-y-1.5 text-[#687383]">
              <li>Use our website for illegal or unauthorized purposes.</li>
              <li>Attempt to access restricted systems or website data.</li>
              <li>Copy, reproduce, or distribute our website content without permission.</li>
              <li>Upload viruses, malicious code, or harmful files.</li>
              <li>Submit misleading or fraudulent information through contact forms.</li>
              <li>Disrupt the website's security, functionality, or performance.</li>
            </ul>
            <p className="text-[#687383]">
              Appeereo Marketing reserves the right to restrict or suspend access where misuse or
              violations of these terms are identified.
            </p>
          </div>

          {/* 12. Confidentiality */}
          <div className="space-y-3 pt-6 border-t border-gray-100">
            <h2 className="text-xl sm:text-2xl font-bold font-['Space_Grotesk'] text-[#10151D]">
              12. Confidentiality
            </h2>
            <p className="text-[#687383]">
              We understand the importance of protecting our clients' business information,
              marketing strategies, project documents, and other confidential materials.
            </p>
            <p className="text-[#687383]">
              Appeereo Marketing will take reasonable steps to maintain the confidentiality of
              information shared during professional engagements.
            </p>
            <p className="text-[#687383]">
              Confidential information will not be disclosed to unauthorized parties unless
              disclosure is necessary to provide the agreed services, authorized by the client, or
              required by applicable law.
            </p>
          </div>

          {/* 13. Limitation of Liability */}
          <div className="space-y-3 pt-6 border-t border-gray-100">
            <h2 className="text-xl sm:text-2xl font-bold font-['Space_Grotesk'] text-[#10151D]">
              13. Limitation of Liability
            </h2>
            <p className="text-[#687383]">
              Appeereo Marketing shall not be liable for indirect, incidental, special, or
              consequential losses arising from the use of our website or services, to the extent
              permitted by applicable law.
            </p>
            <p className="text-[#687383]">We are not responsible for losses resulting from:</p>
            <ul className="list-disc pl-5 space-y-1.5 text-[#687383]">
              <li>Third-party platform failures or service interruptions.</li>
              <li>Changes in advertising or search engine algorithms.</li>
              <li>Unauthorized access beyond our reasonable control.</li>
              <li>Incorrect information or materials supplied by clients.</li>
              <li>Events or circumstances beyond our reasonable control.</li>
            </ul>
            <p className="text-[#687383]">
              Nothing in these Terms and Conditions limits any liability that cannot legally be
              excluded under applicable Indian law.
            </p>
          </div>

          {/* 14. Privacy Policy */}
          <div className="space-y-3 pt-6 border-t border-gray-100">
            <h2 className="text-xl sm:text-2xl font-bold font-['Space_Grotesk'] text-[#10151D]">
              14. Privacy Policy
            </h2>
            <p className="text-[#687383]">Your privacy is important to us.</p>
            <p className="text-[#687383]">
              The collection, processing, storage, and use of personal information through our
              website are governed by our{' '}
              <Link to="/privacy-policy" className="text-[#0870D5] font-semibold hover:underline">
                Privacy Policy
              </Link>
              .
            </p>
            <p className="text-[#687383]">
              By using our website, you acknowledge that you have been given the opportunity to
              review our Privacy Policy and understand how your information may be handled.
            </p>
          </div>

          {/* 15. Updates to These Terms */}
          <div className="space-y-3 pt-6 border-t border-gray-100">
            <h2 className="text-xl sm:text-2xl font-bold font-['Space_Grotesk'] text-[#10151D]">
              15. Updates to These Terms
            </h2>
            <p className="text-[#687383]">
              Appeereo Marketing reserves the right to revise, update, or modify these Terms and
              Conditions whenever necessary.
            </p>
            <p className="text-[#687383]">
              Any changes will be published on this page with an updated revision date.
            </p>
            <p className="text-[#687383]">
              We encourage visitors and clients to review this page periodically to remain
              informed about our latest terms.
            </p>
            <p className="text-[#687383]">
              Continued use of our website and services following the publication of updated terms
              will be subject to the revised terms, as permitted by applicable law.
            </p>
          </div>

          {/* 16. Governing Law and Dispute Resolution */}
          <div className="space-y-3 pt-6 border-t border-gray-100">
            <h2 className="text-xl sm:text-2xl font-bold font-['Space_Grotesk'] text-[#10151D]">
              16. Governing Law and Dispute Resolution
            </h2>
            <p className="text-[#687383]">
              These Terms and Conditions shall be governed by and interpreted in accordance with the
              laws of India.
            </p>
            <p className="text-[#687383]">
              Any disputes arising from the use of our website or engagement with our services shall
              be addressed through appropriate legal channels.
            </p>
            <p className="text-[#687383]">
              Subject to applicable laws, the competent courts having jurisdiction over Appeereo
              Marketing's principal place of business in India shall have jurisdiction over such
              disputes.
            </p>
          </div>

          {/* 17. Contact Us */}
          <div className="space-y-4 pt-6 border-t border-gray-100">
            <h2 className="text-xl sm:text-2xl font-bold font-['Space_Grotesk'] text-[#10151D]">
              17. Contact Us
            </h2>
            <p className="text-[#687383]">
              If you have questions, concerns, or require further clarification regarding these
              Terms and Conditions, please contact us using the details below.
            </p>

            <div className="rounded-2xl bg-[#F6F8FB] border border-[rgba(16,21,29,0.1)] p-5 sm:p-6 space-y-3">
              <div className="text-base font-bold font-['Space_Grotesk'] text-[#10151D]">
                Business Name: {SITE_CONFIG.brandName}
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
                <div className="flex items-start gap-2 sm:col-span-2">
                  <MapPin className="w-4 h-4 text-[#0870D5] shrink-0 mt-0.5" />
                  <span>
                    Location: {SITE_CONFIG.location.addressLine2}
                  </span>
                </div>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-[#687383]">
              We value transparency and aim to address all genuine queries and concerns
              professionally.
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
