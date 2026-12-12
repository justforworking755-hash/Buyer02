import React from 'react';
import { Phone, Mail, MapPin, Clock, ExternalLink } from 'lucide-react';
import { NAV_ITEMS, PageId } from '../data/navigation';
import { CONTACT_INFO } from '../data/contact';
import { BRAND_CONTENT } from '../data/restaurant';
import { BrandMark } from './GeometricMark';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#29201B] text-[#F8F4EC] border-t border-[#C29A60]/30">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center gap-3">
              <BrandMark className="w-8 h-8 text-[#C29A60]" />
              <div>
                <div className="font-serif text-2xl font-semibold tracking-[0.16em] text-[#F8F4EC]">
                  {BRAND_CONTENT.name}
                </div>
                <div className="text-xs tracking-wider text-[#C29A60]">
                  Established {BRAND_CONTENT.establishedYear} · Dhaka
                </div>
              </div>
            </div>

            <p className="font-serif italic text-xl text-[#F8F4EC]/90">
              “{BRAND_CONTENT.tagline}”
            </p>

            <p className="text-sm text-[#F8F4EC]/75 leading-relaxed max-w-sm">
              Sister concern of {BRAND_CONTENT.sisterConcern}. Serving Arabian cuisine, generous
              sharing platters, Pan-Asian dishes, and stone-baked pizza in Shantinagar.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs tracking-[0.2em] uppercase text-[#C29A60] font-semibold">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.path}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.id);
                    }}
                    className="text-[#F8F4EC]/80 hover:text-[#C29A60] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Location & Hours */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs tracking-[0.2em] uppercase text-[#C29A60] font-semibold">
              Visit Shantinagar
            </h3>
            <div className="space-y-3 text-sm text-[#F8F4EC]/80 leading-relaxed">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C29A60] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p>{CONTACT_INFO.addressLine1}</p>
                  <p>{CONTACT_INFO.addressLine2}</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#C29A60] shrink-0 mt-1" aria-hidden="true" />
                <p>{CONTACT_INFO.hours}</p>
              </div>
              <a
                href={CONTACT_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs tracking-wider uppercase text-[#C29A60] hover:text-[#D4B27D] pt-1"
              >
                <span>Open Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Direct Contact */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs tracking-[0.2em] uppercase text-[#C29A60] font-semibold">
              Reservations &amp; Desk
            </h3>
            <div className="space-y-2 text-sm">
              {CONTACT_INFO.phones.map((phone) => (
                <a
                  key={phone.href}
                  href={phone.href}
                  className="flex items-center gap-2.5 text-[#F8F4EC]/85 hover:text-[#C29A60] transition-colors tabular-nums"
                >
                  <Phone className="w-3.5 h-3.5 text-[#C29A60] shrink-0" aria-hidden="true" />
                  <span>{phone.display}</span>
                </a>
              ))}
            </div>
            <div className="pt-2 space-y-1.5 text-sm">
              {CONTACT_INFO.emails.map((email) => (
                <a
                  key={email.href}
                  href={email.href}
                  className="flex items-center gap-2.5 text-[#F8F4EC]/75 hover:text-[#C29A60] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-[#C29A60] shrink-0" aria-hidden="true" />
                  <span>{email.display}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Concept Transparency Colophon */}
        <div className="mt-14 pt-8 border-t border-[#F8F4EC]/12 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs text-[#F8F4EC]/65">
          <p>
            Independent Redesign Concept for Little Arabia Restaurant · Not an officially
            commissioned or approved website.
          </p>
          <p>
            Menu pricing in BDT (৳) &amp; business details sourced from{' '}
            <a
              href={CONTACT_INFO.existingWebsiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#C29A60] hover:underline"
            >
              littlearabia.com.bd
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};
