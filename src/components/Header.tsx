import React, { useEffect, useState } from 'react';
import { Menu, Phone, X, MessageCircle, Calendar } from 'lucide-react';
import { NAV_ITEMS, PageId } from '../data/navigation';
import { CONTACT_INFO } from '../data/contact';
import { BrandMark } from './GeometricMark';

interface HeaderProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentPage, onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [callDrawerOpen, setCallDrawerOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 32);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        setCallDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleLinkClick = (page: PageId) => {
    setMobileMenuOpen(false);
    setCallDrawerOpen(false);
    onNavigate(page);
  };

  const isOverlayHero = currentPage === 'home' && !scrolled;

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          isOverlayHero
            ? 'bg-gradient-to-b from-[#29201B]/65 to-transparent text-[#F8F4EC] border-b border-[#F8F4EC]/10'
            : 'bg-[#F8F4EC]/95 backdrop-blur-md text-[#302923] border-b border-[#302923]/10 shadow-[0_1px_16px_rgba(41,32,27,0.04)]'
        }`}
      >
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 h-16 lg:h-[72px] flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home');
            }}
            className="flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C29A60]"
          >
            <BrandMark className="w-6 h-6 text-[#C29A60] shrink-0" />
            <span className="font-serif text-xl sm:text-2xl font-semibold tracking-[0.16em] uppercase">
              LITTLE ARABIA
            </span>
          </a>

          {/* Zone 2: Clean Single-Line Nav Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-8 text-sm font-medium tracking-wide"
          >
            {NAV_ITEMS.map((item) => {
              const active = currentPage === item.id;
              return (
                <a
                  key={item.id}
                  href={item.path}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  aria-current={active ? 'page' : undefined}
                  className={`relative py-1.5 whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C29A60] ${
                    active
                      ? isOverlayHero
                        ? 'text-[#D4B27D]'
                        : 'text-[#29201B] font-semibold'
                      : isOverlayHero
                        ? 'text-[#F8F4EC]/90 hover:text-[#F8F4EC]'
                        : 'text-[#6F655B] hover:text-[#29201B]'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#C29A60]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Drawer Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setCallDrawerOpen(true)}
              className={`hidden sm:inline-flex items-center gap-2 px-5 py-2.5 min-h-[42px] text-xs font-semibold tracking-[0.14em] uppercase whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C29A60] ${
                isOverlayHero
                  ? 'bg-[#C29A60] text-[#29201B] hover:bg-[#D4B27D]'
                  : 'bg-[#29201B] text-[#F8F4EC] hover:bg-[#34483A]'
              }`}
            >
              <Phone className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Order / Call</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 -mr-2 focus-visible:outline-2 focus-visible:outline-[#C29A60] cursor-pointer"
            >
              <Menu className="w-6 h-6" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <div
            className="fixed inset-0 bg-[#29201B]/60 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="fixed inset-y-0 right-0 w-full max-w-xs bg-[#29201B] text-[#F8F4EC] p-6 flex flex-col justify-between shadow-2xl">
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-[#F8F4EC]/15">
                <div className="flex items-center gap-2.5">
                  <BrandMark className="w-6 h-6 text-[#C29A60]" />
                  <span className="font-serif text-lg font-semibold tracking-[0.15em]">
                    LITTLE ARABIA
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="w-11 h-11 flex items-center justify-center text-[#F8F4EC]/80 hover:text-[#F8F4EC] cursor-pointer"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <nav className="mt-8 flex flex-col gap-1" aria-label="Mobile links">
                {NAV_ITEMS.map((item) => {
                  const active = currentPage === item.id;
                  return (
                    <a
                      key={item.id}
                      href={item.path}
                      onClick={(e) => {
                        e.preventDefault();
                        handleLinkClick(item.id);
                      }}
                      className={`py-3.5 px-3 text-xl font-serif tracking-wide transition-colors border-b border-[#F8F4EC]/10 ${
                        active ? 'text-[#C29A60]' : 'text-[#F8F4EC] hover:text-[#C29A60]'
                      }`}
                    >
                      {item.label}
                    </a>
                  );
                })}
              </nav>
            </div>

            <div className="pt-6 border-t border-[#F8F4EC]/15 space-y-4">
              <div className="text-xs text-[#F8F4EC]/75 space-y-1">
                <p className="text-[#C29A60] uppercase tracking-widest font-medium">
                  Shantinagar, Dhaka
                </p>
                <p>{CONTACT_INFO.hours}</p>
              </div>
              <a
                href={CONTACT_INFO.phones[0].href}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[44px] bg-[#C29A60] text-[#29201B] text-xs font-semibold tracking-wider uppercase"
              >
                <Phone className="w-4 h-4" />
                <span>Call {CONTACT_INFO.phones[0].display}</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Order / Call Desk Modal */}
      {callDrawerOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Order and Reservation Desk"
        >
          <div
            className="fixed inset-0 bg-[#29201B]/65 backdrop-blur-xs"
            onClick={() => setCallDrawerOpen(false)}
          />
          <div className="relative z-10 w-full max-w-lg bg-[#F8F4EC] text-[#302923] border border-[#C29A60]/50 p-6 sm:p-8 shadow-2xl">
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#302923]/12">
              <div>
                <p className="text-xs tracking-[0.18em] uppercase text-[#A65D42] font-semibold">
                  Direct Hospitality Desk
                </p>
                <h2 className="font-serif text-3xl text-[#29201B] mt-1">
                  Order by Phone or Reserve
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setCallDrawerOpen(false)}
                aria-label="Close desk dialog"
                className="w-10 h-10 flex items-center justify-center text-[#6F655B] hover:text-[#29201B] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm text-[#6F655B] mt-4 leading-relaxed">
              Call Little Arabia directly for takeaway platters, family table bookings, or menu
              confirmations. Open {CONTACT_INFO.hours}.
            </p>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {CONTACT_INFO.phones.map((phone) => (
                <a
                  key={phone.href}
                  href={phone.href}
                  className="flex items-center justify-between p-3.5 border border-[#302923]/12 bg-[#E7D9C5]/40 hover:border-[#C29A60] transition-colors"
                >
                  <div>
                    <div className="text-sm font-semibold text-[#29201B] tabular-nums">
                      {phone.display}
                    </div>
                    <div className="text-xs text-[#6F655B] mt-0.5">{phone.label}</div>
                  </div>
                  <Phone className="w-4 h-4 text-[#C29A60] shrink-0" aria-hidden="true" />
                </a>
              ))}
            </div>

            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <a
                href={`https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(
                  'Hello Little Arabia Restaurant, I would like to inquire about an order or table reservation.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] bg-[#34483A] text-[#F8F4EC] text-xs font-semibold tracking-wider uppercase hover:bg-[#293A2E] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Desk</span>
              </a>
              <button
                type="button"
                onClick={() => handleLinkClick('contact')}
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] border border-[#302923]/25 text-[#29201B] text-xs font-semibold tracking-wider uppercase hover:border-[#C29A60] transition-colors cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>Request a Table</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
