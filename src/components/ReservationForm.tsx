import React, { useState } from 'react';
import { MessageCircle, CheckCircle2, Phone } from 'lucide-react';
import { CONTACT_INFO } from '../data/contact';
import { EditorialButton } from './Button';

interface FormState {
  fullName: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  date?: string;
  time?: string;
  guests?: string;
}

export const ReservationForm: React.FC = () => {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    phone: '',
    date: '',
    time: '19:30',
    guests: '4',
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRequest, setSubmittedRequest] = useState<FormState | null>(null);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};

    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }

    const cleanedPhone = form.phone.replace(/[\s()-]/g, '');
    if (!cleanedPhone || cleanedPhone.length < 8 || !/^[+]?\d+$/.test(cleanedPhone)) {
      nextErrors.phone = 'Please enter a valid contact phone number.';
    }

    if (!form.date) {
      nextErrors.date = 'Please choose your preferred date.';
    }

    if (!form.time) {
      nextErrors.time = 'Please choose your preferred dining time.';
    }

    const guestCount = Number(form.guests);
    if (!form.guests || Number.isNaN(guestCount) || guestCount < 1 || guestCount > 40) {
      nextErrors.guests = 'Please enter between 1 and 40 guests.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const buildWhatsAppUrl = (data: FormState) => {
    const text = [
      'Assalamu Alaikum / Hello Little Arabia Restaurant,',
      'I would like to request a table reservation (pending restaurant confirmation):',
      `Name: ${data.fullName}`,
      `Phone: ${data.phone}`,
      `Preferred Date: ${data.date}`,
      `Preferred Time: ${data.time}`,
      `Number of Guests: ${data.guests}`,
      data.message.trim() ? `Notes: ${data.message.trim()}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    return `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmittedRequest({ ...form });
  };

  if (submittedRequest) {
    const whatsappHref = buildWhatsAppUrl(submittedRequest);

    return (
      <div className="bg-[#F8F4EC] border border-[#C29A60] p-6 sm:p-8 space-y-6">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-[#34483A] shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <p className="text-xs tracking-[0.18em] uppercase text-[#34483A] font-semibold">
              Request Prepared — Confirmation Required
            </p>
            <h3 className="font-serif text-3xl text-[#29201B] mt-1">
              Your Table Inquiry Is Ready to Send
            </h3>
          </div>
        </div>

        <p className="text-sm sm:text-base text-[#6F655B] leading-relaxed">
          This redesign concept does not process live automated table bookings. To finalize your
          reservation with Little Arabia Restaurant, send your prepared request directly via
          WhatsApp or call the restaurant desk to confirm seating availability.
        </p>

        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 border-y border-[#302923]/12 text-sm">
          <div>
            <dt className="text-xs uppercase tracking-wider text-[#6F655B]">Guest Name</dt>
            <dd className="font-medium text-[#29201B] mt-0.5">{submittedRequest.fullName}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wider text-[#6F655B]">Phone Number</dt>
            <dd className="font-medium text-[#29201B] mt-0.5 tabular-nums">
              {submittedRequest.phone}
            </dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wider text-[#6F655B]">Preferred Date &amp; Time</dt>
            <dd className="font-medium text-[#29201B] mt-0.5 tabular-nums">
              {submittedRequest.date} at {submittedRequest.time}
            </dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wider text-[#6F655B]">Party Size</dt>
            <dd className="font-medium text-[#29201B] mt-0.5 tabular-nums">
              {submittedRequest.guests} {Number(submittedRequest.guests) === 1 ? 'Guest' : 'Guests'}
            </dd>
          </div>
          {submittedRequest.message.trim() && (
            <div className="sm:col-span-2">
              <dt className="text-xs uppercase tracking-wider text-[#6F655B]">Additional Message</dt>
              <dd className="text-[#302923] mt-0.5">{submittedRequest.message}</dd>
            </div>
          )}
        </dl>

        <div className="flex flex-col sm:flex-row gap-3">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] bg-[#34483A] text-[#F8F4EC] text-xs font-semibold tracking-wider uppercase hover:bg-[#293A2E] transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Send Request via WhatsApp</span>
          </a>
          <a
            href={CONTACT_INFO.phones[0].href}
            className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] bg-[#29201B] text-[#F8F4EC] text-xs font-semibold tracking-wider uppercase hover:bg-[#34483A] transition-colors"
          >
            <Phone className="w-4 h-4" />
            <span>Call to Confirm</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setSubmittedRequest(null)}
          className="text-xs text-[#A65D42] underline hover:text-[#29201B] cursor-pointer"
        >
          Edit reservation request details
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-[#F8F4EC] border border-[#302923]/15 p-6 sm:p-8 space-y-5"
    >
      <div className="pb-4 border-b border-[#302923]/12">
        <p className="text-xs tracking-[0.18em] uppercase text-[#A65D42] font-semibold">
          Table Inquiry
        </p>
        <h3 className="font-serif text-3xl text-[#29201B] mt-1">
          Request a Reservation
        </h3>
        <p className="text-xs sm:text-sm text-[#6F655B] mt-2">
          Requests are prepared for WhatsApp or telephone confirmation with the Shantinagar desk.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="res-name" className="block text-xs font-medium text-[#302923] mb-1.5">
            Full Name *
          </label>
          <input
            id="res-name"
            type="text"
            required
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            placeholder="e.g., Tariq Rahman"
            className="w-full px-3.5 py-2.5 min-h-[44px] bg-white/75 border border-[#302923]/20 text-sm text-[#302923] focus:outline-none focus:border-[#C29A60]"
          />
          {errors.fullName && (
            <p className="mt-1 text-xs text-[#A65D42]" role="alert">
              {errors.fullName}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="res-phone" className="block text-xs font-medium text-[#302923] mb-1.5">
            Phone Number *
          </label>
          <input
            id="res-phone"
            type="tel"
            required
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="+880 17XX-XXXXXX"
            className="w-full px-3.5 py-2.5 min-h-[44px] bg-white/75 border border-[#302923]/20 text-sm text-[#302923] tabular-nums focus:outline-none focus:border-[#C29A60]"
          />
          {errors.phone && (
            <p className="mt-1 text-xs text-[#A65D42]" role="alert">
              {errors.phone}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label htmlFor="res-date" className="block text-xs font-medium text-[#302923] mb-1.5">
            Preferred Date *
          </label>
          <input
            id="res-date"
            type="date"
            required
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
            className="w-full px-3.5 py-2.5 min-h-[44px] bg-white/75 border border-[#302923]/20 text-sm text-[#302923] tabular-nums focus:outline-none focus:border-[#C29A60]"
          />
          {errors.date && (
            <p className="mt-1 text-xs text-[#A65D42]" role="alert">
              {errors.date}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="res-time" className="block text-xs font-medium text-[#302923] mb-1.5">
            Preferred Time *
          </label>
          <input
            id="res-time"
            type="time"
            required
            value={form.time}
            onChange={(e) => setForm({ ...form, time: e.target.value })}
            className="w-full px-3.5 py-2.5 min-h-[44px] bg-white/75 border border-[#302923]/20 text-sm text-[#302923] tabular-nums focus:outline-none focus:border-[#C29A60]"
          />
          {errors.time && (
            <p className="mt-1 text-xs text-[#A65D42]" role="alert">
              {errors.time}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="res-guests" className="block text-xs font-medium text-[#302923] mb-1.5">
            Number of Guests *
          </label>
          <input
            id="res-guests"
            type="number"
            min={1}
            max={40}
            required
            value={form.guests}
            onChange={(e) => setForm({ ...form, guests: e.target.value })}
            className="w-full px-3.5 py-2.5 min-h-[44px] bg-white/75 border border-[#302923]/20 text-sm text-[#302923] tabular-nums focus:outline-none focus:border-[#C29A60]"
          />
          {errors.guests && (
            <p className="mt-1 text-xs text-[#A65D42]" role="alert">
              {errors.guests}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="res-message" className="block text-xs font-medium text-[#302923] mb-1.5">
          Additional Message (Optional)
        </label>
        <textarea
          id="res-message"
          rows={3}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="Mention if you are planning a Traditional, Royal, or Sultan Platter..."
          className="w-full px-3.5 py-2.5 bg-white/75 border border-[#302923]/20 text-sm text-[#302923] focus:outline-none focus:border-[#C29A60]"
        />
      </div>

      <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <EditorialButton type="submit" variant="dark" className="w-full sm:w-auto">
          Prepare Reservation Request
        </EditorialButton>
        <span className="text-xs text-[#6F655B]">
          Open daily · 11:00 AM – 12:00 AM
        </span>
      </div>
    </form>
  );
};
