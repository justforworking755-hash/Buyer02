import React from 'react';
import { PUBLISHED_REVIEWS } from '../data/restaurant';
import { GeometricDivider } from './GeometricMark';
import { Reveal } from './Reveal';

export const TestimonialsSection: React.FC = () => {
  return (
    <section className="py-20 lg:py-28 bg-[#F8F4EC] border-t border-[#302923]/10">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs tracking-[0.22em] uppercase text-[#A65D42] font-semibold">
                Guest Perspectives
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#29201B] mt-3 leading-[1.08]">
                Voices from the Table
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#6F655B] leading-relaxed max-w-md">
              Genuine guest attributions preserved from Little Arabia Restaurant’s published
              website without invented ratings or portraits.
            </p>
          </div>
        </Reveal>

        <GeometricDivider className="my-10" />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PUBLISHED_REVIEWS.map((review, index) => (
            <Reveal key={review.id} delay={index * 0.04}>
              <article className="h-full bg-[#E7D9C5]/35 border border-[#302923]/12 p-6 sm:p-7 flex flex-col justify-between gap-6 hover:border-[#C29A60] transition-colors">
                <p className="font-serif text-xl sm:text-[22px] text-[#302923] leading-relaxed">
                  “{review.summary}”
                </p>

                <div className="pt-4 border-t border-[#302923]/10">
                  <div className="font-semibold text-sm text-[#29201B]">{review.reviewer}</div>
                  <div className="text-xs text-[#6F655B] mt-1">
                    {review.sourceLabel}
                    {review.languageNote ? ` · ${review.languageNote}` : ''}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
