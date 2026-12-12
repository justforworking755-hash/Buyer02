import React from 'react';
import { ArrowRight } from 'lucide-react';
import { PageId } from '../data/navigation';
import { BRAND_CONTENT } from '../data/restaurant';
import { EDITORIAL_ASSETS } from '../data/assets';
import { ResilientImage } from '../components/ResilientImage';
import { GeometricDivider } from '../components/GeometricMark';
import { EditorialButton } from '../components/Button';
import { Reveal } from '../components/Reveal';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div className="pt-16 lg:pt-[72px]">
      {/* Editorial Story Header on Warm Sand */}
      <section className="bg-[#E7D9C5]/50 text-[#29201B] py-16 lg:py-24 border-b border-[#302923]/12">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="max-w-3xl">
            <p className="text-xs tracking-[0.22em] uppercase text-[#A65D42] font-semibold">
              Our Story · Since {BRAND_CONTENT.establishedYear}
            </p>
            <h1
              className="font-serif text-[#29201B] mt-3 leading-[1.04]"
              style={{ fontSize: 'clamp(2.5rem, 4.5vw, 4.25rem)' }}
            >
              Taste the Tradition. Share the Experience.
            </h1>
            <p className="mt-5 text-base sm:text-lg text-[#6F655B] leading-[1.75]">
              Founded in 2012 in Dhaka as a sister concern of {BRAND_CONTENT.sisterConcern},
              Little Arabia Restaurant brings authentic Arabian and Middle Eastern dining to
              family and communal tables.
            </p>
          </div>
        </div>
      </section>

      {/* Main Editorial Story */}
      <section className="py-16 lg:py-24 bg-[#F8F4EC]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <Reveal className="lg:col-span-7 space-y-6">
              <h2
                className="font-serif text-[#29201B] leading-[1.08]"
                style={{ fontSize: 'clamp(1.9rem, 3vw, 2.75rem)' }}
              >
                A Culinary Bridge to Arabian Hospitality
              </h2>

              <div className="space-y-5 text-base sm:text-[17px] text-[#302923] leading-[1.8] max-w-2xl">
                <p className="first-letter:text-5xl first-letter:font-serif first-letter:font-semibold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:text-[#29201B]">
                  {BRAND_CONTENT.storyParagraphs[0]}
                </p>
                <p className="text-[#6F655B]">{BRAND_CONTENT.storyParagraphs[1]}</p>
                <p className="text-[#6F655B]">{BRAND_CONTENT.storyParagraphs[2]}</p>
              </div>

              <GeometricDivider className="my-8" />

              <blockquote className="py-6 border-y border-[#302923]/15">
                <p className="font-serif italic text-2xl sm:text-3xl text-[#29201B]">
                  “{BRAND_CONTENT.tagline}”
                </p>
                <footer className="mt-2 text-xs tracking-wider uppercase text-[#6F655B]">
                  Published Brand Philosophy · Little Arabia Restaurant
                </footer>
              </blockquote>

              <div className="pt-4 flex flex-wrap gap-4">
                <EditorialButton variant="dark" onClick={() => onNavigate('menu')}>
                  <span>Explore the Menu</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </EditorialButton>
                <EditorialButton variant="secondary" onClick={() => onNavigate('contact')}>
                  <span>Visit Us in Shantinagar</span>
                </EditorialButton>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-5 space-y-8">
              <figure className="space-y-2.5">
                <div className="aspect-[4/3] overflow-hidden border border-[#302923]/12 bg-[#E7D9C5]/30">
                  <ResilientImage
                    src={EDITORIAL_ASSETS.muttonMandi.src}
                    alt={EDITORIAL_ASSETS.muttonMandi.alt}
                    fallbackTitle="Mutton Leg Mandi"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="text-xs font-serif italic text-[#6F655B]">
                  {EDITORIAL_ASSETS.muttonMandi.caption}
                </figcaption>
              </figure>

              <figure className="space-y-2.5">
                <div className="aspect-[4/3] overflow-hidden border border-[#302923]/12 bg-[#E7D9C5]/30">
                  <ResilientImage
                    src={EDITORIAL_ASSETS.hummusMezze.src}
                    alt={EDITORIAL_ASSETS.hummusMezze.alt}
                    fallbackTitle="Hummus & Flatbread"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="text-xs font-serif italic text-[#6F655B]">
                  {EDITORIAL_ASSETS.hummusMezze.caption}
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Four Pillars */}
      <section className="py-16 lg:py-24 bg-[#34483A] text-[#F8F4EC]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs tracking-[0.22em] uppercase text-[#D4B27D] font-semibold">
              What Defines the Table
            </p>
            <h2
              className="font-serif text-[#F8F4EC] mt-3 leading-[1.08]"
              style={{ fontSize: 'clamp(1.9rem, 3vw, 2.75rem)' }}
            >
              Grounded in Ingredients &amp; Sharing
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {BRAND_CONTENT.experiencePillars.map((pillar) => (
              <div
                key={pillar.index}
                className="p-6 border border-[#F8F4EC]/15 bg-[#293A2E]/75 space-y-3"
              >
                <div className="text-xs text-[#D4B27D] tabular-nums font-semibold">
                  {pillar.index}.
                </div>
                <h3 className="font-serif text-2xl text-[#F8F4EC]">{pillar.title}</h3>
                <p className="text-sm text-[#F8F4EC]/80 leading-relaxed">{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
