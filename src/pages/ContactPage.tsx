import React from 'react';
import { Clock, ExternalLink, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { CONTACT_INFO } from '../data/contact';
import { ReservationForm } from '../components/ReservationForm';

export const ContactPage: React.FC = () => {
  return (
    <div className="pt-16 lg:pt-[72px]">
      {/* Header */}
      <section className="bg-[#34483A] text-[#F8F4EC] py-16 lg:py-22 border-b border-[#C29A60]/25">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="max-w-3xl">
            <p className="text-xs tracking-[0.22em] uppercase text-[#D4B27D] font-semibold">
              Shantinagar, Dhaka
            </p>
            <h1
              className="font-serif text-[#F8F4EC] mt-3 leading-[1.04]"
              style={{ fontSize: 'clamp(2.5rem, 4.5vw, 4.25rem)' }}
            >
              Contact &amp; Reservations
            </h1>
            <p className="mt-4 text-base sm:text-[17px] text-[#F8F4EC]/85 leading-[1.7]">
              Reach Little Arabia Restaurant directly by phone, email, or WhatsApp, or prepare a
              table reservation inquiry for confirmation with our dining desk.
            </p>
          </div>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="py-16 lg:py-24 bg-[#F8F4EC]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            {/* Left Info Column */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-4">
                <h2 className="font-serif text-3xl text-[#29201B]">Direct Details</h2>

                <div className="p-5 border border-[#302923]/12 bg-[#E7D9C5]/35 space-y-4 text-sm sm:text-[15px]">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-[#A65D42] shrink-0 mt-1" aria-hidden="true" />
                    <div>
                      <div className="font-semibold text-[#29201B]">Restaurant Address</div>
                      <p className="text-[#6F655B] mt-0.5">{CONTACT_INFO.fullAddress}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 pt-3 border-t border-[#302923]/10">
                    <Clock className="w-4 h-4 text-[#A65D42] shrink-0 mt-1" aria-hidden="true" />
                    <div>
                      <div className="font-semibold text-[#29201B]">Opening Hours</div>
                      <p className="text-[#6F655B] mt-0.5">{CONTACT_INFO.hours}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Click-to-call numbers */}
              <div className="space-y-3">
                <h3 className="text-xs tracking-[0.18em] uppercase text-[#6F655B] font-semibold">
                  Telephone Lines
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
                  {CONTACT_INFO.phones.map((phone) => (
                    <a
                      key={phone.href}
                      href={phone.href}
                      className="flex items-center justify-between p-3.5 border border-[#302923]/15 bg-[#F8F4EC] hover:border-[#C29A60] transition-colors"
                    >
                      <div>
                        <div className="text-sm font-semibold text-[#29201B] tabular-nums">
                          {phone.display}
                        </div>
                        <div className="text-xs text-[#6F655B]">{phone.label}</div>
                      </div>
                      <Phone className="w-4 h-4 text-[#C29A60]" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>

              {/* Emails & WhatsApp */}
              <div className="space-y-3">
                <h3 className="text-xs tracking-[0.18em] uppercase text-[#6F655B] font-semibold">
                  Email &amp; WhatsApp
                </h3>
                <div className="space-y-2.5">
                  {CONTACT_INFO.emails.map((email) => (
                    <a
                      key={email.href}
                      href={email.href}
                      className="flex items-center justify-between p-3.5 border border-[#302923]/15 bg-[#F8F4EC] hover:border-[#C29A60] transition-colors"
                    >
                      <div>
                        <div className="text-sm font-medium text-[#29201B]">{email.display}</div>
                        <div className="text-xs text-[#6F655B]">{email.label}</div>
                      </div>
                      <Mail className="w-4 h-4 text-[#C29A60]" aria-hidden="true" />
                    </a>
                  ))}

                  <a
                    href={`https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(
                      'Hello Little Arabia Restaurant, I would like to inquire about dining or platters.'
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-4 bg-[#34483A] text-[#F8F4EC] hover:bg-[#293A2E] transition-colors"
                  >
                    <div>
                      <div className="text-sm font-semibold">Message on WhatsApp</div>
                      <div className="text-xs text-[#F8F4EC]/75 tabular-nums">
                        {CONTACT_INFO.whatsappDisplay}
                      </div>
                    </div>
                    <MessageCircle className="w-4 h-4 text-[#C29A60]" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right Form & Map Column */}
            <div className="lg:col-span-7 space-y-8">
              <ReservationForm />

              {/* Map Card */}
              <div className="border border-[#302923]/15 bg-[#E7D9C5]/35 overflow-hidden">
                <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#302923]/12">
                  <div>
                    <div className="text-xs tracking-[0.18em] uppercase text-[#A65D42] font-semibold">
                      Location Map
                    </div>
                    <div className="font-serif text-2xl text-[#29201B] mt-0.5">
                      {CONTACT_INFO.addressLine1}
                    </div>
                  </div>
                  <a
                    href={CONTACT_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[40px] bg-[#29201B] text-[#F8F4EC] text-xs font-semibold tracking-wider uppercase hover:bg-[#34483A] transition-colors shrink-0"
                  >
                    <span>Open Google Maps</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>

                <div className="aspect-[16/9] w-full bg-[#E7D9C5]">
                  <iframe
                    title="Little Arabia Restaurant Location — Al Amin Tower, Shantinagar, Dhaka"
                    src="https://maps.google.com/maps?q=Al+Amin+Tower,+140/141+Shantinagar,+Dhaka+1217,+Bangladesh&t=&z=16&ie=UTF8&iwloc=&output=embed"
                    className="w-full h-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
