import React, { useEffect, useState } from 'react';
import {
  ArrowUp,
  ArrowUpRight,
  ArrowUpLeft,
  Mail,
  MessageCircle,
} from 'lucide-react';
import {
  BRIEF_SERVICE_OPTIONS,
  Language,
  PROFILE_CONFIG,
  UI_COPY,
} from '../data/projects';
import { useReveal } from '../hooks/useReveal';

interface ContactFooterProps {
  lang: Language;
  selectedService?: string;
}

export const ContactFooter: React.FC<ContactFooterProps> = ({
  lang,
  selectedService,
}) => {
  const { ref, isVisible } = useReveal<HTMLElement>();
  const ArrowIcon = lang === 'ar' ? ArrowUpLeft : ArrowUpRight;

  const [name, setName] = useState('');
  const [brand, setBrand] = useState('');
  const [service, setService] = useState(BRIEF_SERVICE_OPTIONS[0][lang]);
  const [timeline, setTimeline] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (selectedService) {
      setService(selectedService);
      return;
    }
    const matched = BRIEF_SERVICE_OPTIONS.find(
      (opt) => opt.en === service || opt.ar === service
    );
    if (matched) {
      setService(matched[lang]);
    } else {
      setService(BRIEF_SERVICE_OPTIONS[0][lang]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedService, lang]);

  const buildBriefText = () => {
    const lines = [
      lang === 'ar'
        ? 'مرحباً أدهم، أود مناقشة مشروع جديد:'
        : 'Hi Adham, I would like to discuss a new project:',
    ];
    if (name.trim()) {
      lines.push(`${lang === 'ar' ? 'الاسم' : 'Name'}: ${name.trim()}`);
    }
    if (brand.trim()) {
      lines.push(`${lang === 'ar' ? 'العلامة التجارية' : 'Brand'}: ${brand.trim()}`);
    }
    if (service.trim()) {
      lines.push(`${lang === 'ar' ? 'الخدمة' : 'Service'}: ${service.trim()}`);
    }
    if (timeline.trim()) {
      lines.push(`${lang === 'ar' ? 'المدة' : 'Timeline'}: ${timeline.trim()}`);
    }
    if (message.trim()) {
      lines.push(`${lang === 'ar' ? 'التفاصيل' : 'Details'}: ${message.trim()}`);
    }
    return lines.join('\n');
  };

  const whatsappHref = `${PROFILE_CONFIG.whatsappUrl}?text=${encodeURIComponent(
    buildBriefText()
  )}`;
  const emailSubject = brand.trim()
    ? `${service} — ${brand.trim()}`
    : service || 'New Design Inquiry';
  const emailHref = `mailto:${PROFILE_CONFIG.email}?subject=${encodeURIComponent(
    emailSubject
  )}&body=${encodeURIComponent(buildBriefText())}`;

  const inputClass =
    'w-full h-11 px-3.5 rounded-lg bg-[#0B0B0E] border border-white/[0.1] text-[14px] text-[#F8FAFC] placeholder:text-[#64748B] focus:outline-none focus:border-[#DC2626] transition-colors';

  return (
    <footer
      id="contact"
      ref={ref}
      className={`pt-16 sm:pt-24 pb-10 border-t border-white/[0.06] reveal-section ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* High-Contrast CTA & Quick Brief Card */}
        <div className="relative rounded-2xl bg-[#141418] border border-white/[0.08] overflow-hidden p-6 sm:p-10 lg:p-14">
          {/* Subtle crimson ambient corner glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 -end-24 w-[480px] h-[480px] crimson-halo opacity-75"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
            {/* Left Column: Headline + Direct Channels */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-10">
              <div>
                <div className="flex items-center gap-3 text-[13px] font-medium text-[#DC2626] mb-4">
                  <span aria-hidden="true" className="w-5 h-[1px] bg-[#DC2626]" />
                  <span>{UI_COPY.contact.kicker[lang]}</span>
                </div>

                <h2 className="text-[46px] font-bold text-[#F8FAFC] leading-[1.08] tracking-[-0.025em]">
                  {UI_COPY.contact.title[lang]}
                </h2>

                <p className="mt-4 text-[15px] leading-[1.68] text-[#94A3B8]">
                  {UI_COPY.contact.subtitle[lang]}
                </p>
              </div>

              <div>
                <h3 className="font-['Cairo',sans-serif] text-[14px] font-semibold text-[#94A3B8] mb-2">
                  {UI_COPY.contact.directChannelsTitle[lang]}
                </h3>
                <div className="divide-y divide-white/[0.08] border-t border-white/[0.08]">
                  <a
                    href={PROFILE_CONFIG.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3.5 flex items-center justify-between gap-4 text-[#E2E8F0] hover:text-white group transition-colors"
                  >
                    <div>
                      <span className="block font-['Cairo',sans-serif] text-[14px] font-semibold">
                        {UI_COPY.contact.whatsapp[lang]}
                      </span>
                      <span className="block text-[12px] text-[#94A3B8] mt-0.5 tabular-nums">
                        {PROFILE_CONFIG.whatsappUrl.replace(/^https?:\/\//, '')}
                      </span>
                    </div>
                    <ArrowIcon className="w-4 h-4 text-[#94A3B8] group-hover:text-[#DC2626] transition-colors shrink-0" />
                  </a>

                  <a
                    href={`mailto:${PROFILE_CONFIG.email}`}
                    className="py-3.5 flex items-center justify-between gap-4 text-[#E2E8F0] hover:text-white group transition-colors"
                  >
                    <div className="min-w-0">
                      <span className="block font-['Cairo',sans-serif] text-[14px] font-semibold">
                        {UI_COPY.contact.email[lang]}
                      </span>
                      <span className="block text-[12px] text-[#94A3B8] mt-0.5 truncate">
                        {PROFILE_CONFIG.email}
                      </span>
                    </div>
                    <ArrowIcon className="w-4 h-4 text-[#94A3B8] group-hover:text-[#DC2626] transition-colors shrink-0" />
                  </a>

                  <a
                    href={PROFILE_CONFIG.behanceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3.5 flex items-center justify-between gap-4 text-[#E2E8F0] hover:text-white group transition-colors"
                  >
                    <div className="min-w-0">
                      <span className="block font-['Cairo',sans-serif] text-[14px] font-semibold">
                        {UI_COPY.contact.behance[lang]}
                      </span>
                      <span className="block text-[12px] text-[#94A3B8] mt-0.5 truncate">
                        {PROFILE_CONFIG.behanceUrl.replace(/^https?:\/\/(www\.)?/, '')}
                      </span>
                    </div>
                    <ArrowIcon className="w-4 h-4 text-[#94A3B8] group-hover:text-[#DC2626] transition-colors shrink-0" />
                  </a>

                  <a
                    href={PROFILE_CONFIG.baaeedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3.5 flex items-center justify-between gap-4 text-[#E2E8F0] hover:text-white group transition-colors"
                  >
                    <div className="min-w-0">
                      <span className="block font-['Cairo',sans-serif] text-[14px] font-semibold">
                        {UI_COPY.contact.baaeed[lang]}
                      </span>
                      <span className="block text-[12px] text-[#94A3B8] mt-0.5 truncate">
                        baaeed.com/u/Adham_Ala
                      </span>
                    </div>
                    <ArrowIcon className="w-4 h-4 text-[#94A3B8] group-hover:text-[#DC2626] transition-colors shrink-0" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Quick Project Brief Form -> WhatsApp / Email */}
            <div className="lg:col-span-7 border-t border-white/[0.08] pt-8 lg:border-t-0 lg:border-s lg:pt-0 lg:ps-12 flex flex-col justify-between">
              <div>
                <h3 className="text-[18px] font-bold text-[#F8FAFC] mb-6">
                  {UI_COPY.contact.briefTitle[lang]}
                </h3>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                  }}
                  className="space-y-4"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="brief-name"
                        className="block text-[12px] font-medium text-[#CBD5E1] mb-1.5"
                      >
                        {UI_COPY.contact.nameLabel[lang]}
                      </label>
                      <input
                        id="brief-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={UI_COPY.contact.namePlaceholder[lang]}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="brief-brand"
                        className="block text-[12px] font-medium text-[#CBD5E1] mb-1.5"
                      >
                        {UI_COPY.contact.brandLabel[lang]}
                      </label>
                      <input
                        id="brief-brand"
                        type="text"
                        value={brand}
                        onChange={(e) => setBrand(e.target.value)}
                        placeholder={UI_COPY.contact.brandPlaceholder[lang]}
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="brief-service"
                        className="block text-[12px] font-medium text-[#CBD5E1] mb-1.5"
                      >
                        {UI_COPY.contact.serviceLabel[lang]}
                      </label>
                      <select
                        id="brief-service"
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className={inputClass}
                      >
                        {BRIEF_SERVICE_OPTIONS.map((opt) => (
                          <option key={opt.en} value={opt[lang]} className="bg-[#141418]">
                            {opt[lang]}
                          </option>
                        ))}
                        {selectedService &&
                          !BRIEF_SERVICE_OPTIONS.some(
                            (opt) => opt[lang] === selectedService
                          ) && (
                            <option value={selectedService} className="bg-[#141418]">
                              {selectedService}
                            </option>
                          )}
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="brief-timeline"
                        className="block text-[12px] font-medium text-[#CBD5E1] mb-1.5"
                      >
                        {UI_COPY.contact.timelineLabel[lang]}
                      </label>
                      <input
                        id="brief-timeline"
                        type="text"
                        value={timeline}
                        onChange={(e) => setTimeline(e.target.value)}
                        placeholder={UI_COPY.contact.timelinePlaceholder[lang]}
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="brief-message"
                      className="block text-[12px] font-medium text-[#CBD5E1] mb-1.5"
                    >
                      {UI_COPY.contact.messageLabel[lang]}
                    </label>
                    <textarea
                      id="brief-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={UI_COPY.contact.messagePlaceholder[lang]}
                      className="w-full p-3.5 rounded-lg bg-[#0B0B0E] border border-white/[0.1] text-[14px] text-[#F8FAFC] placeholder:text-[#64748B] focus:outline-none focus:border-[#DC2626] transition-colors resize-none"
                    />
                  </div>

                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2.5 h-12 px-6 text-[14px] font-semibold text-white bg-[#DC2626] hover:bg-[#B91C1C] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-ring"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span className="font-['Cairo',sans-serif]">{UI_COPY.contact.sendWhatsapp[lang]}</span>
                    </a>

                    <a
                      href={emailHref}
                      className="inline-flex items-center justify-center gap-2.5 h-12 px-6 text-[14px] font-semibold text-[#F8FAFC] bg-[#0B0B0E] hover:bg-[#1C1C22] border border-white/[0.12] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-ring"
                    >
                      <Mail className="w-4 h-4 text-[#94A3B8]" />
                      <span className="font-['Cairo',sans-serif]">{UI_COPY.contact.sendEmail[lang]}</span>
                    </a>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>

        {/* Minimal Footer Row */}
        <div className="mt-10 pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] text-[#94A3B8]">
          <p>{UI_COPY.contact.copyright[lang]}</p>

          <a
            href="#top"
            className="inline-flex items-center gap-2 text-[#94A3B8] hover:text-[#F8FAFC] transition-colors whitespace-nowrap shrink-0 focus-ring rounded-sm"
          >
            <span>{UI_COPY.contact.backToTop[lang]}</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
};
