import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, MapPin, Phone, Clock, ExternalLink, Users } from 'lucide-react';
import { PageId } from '../data/navigation';
import { EDITORIAL_ASSETS } from '../data/assets';
import { BRAND_CONTENT, PLATTER_EXPERIENCES } from '../data/restaurant';
import { FEATURED_DISH_IDS, MENU_ITEMS, MenuCategoryId, formatBDT } from '../data/menu';
import { CONTACT_INFO } from '../data/contact';
import { ResilientImage } from '../components/ResilientImage';
import { EditorialButton } from '../components/Button';
import { GeometricDivider } from '../components/GeometricMark';
import { FoodCard } from '../components/FoodCard';
import { TestimonialsSection } from '../components/TestimonialsSection';
import { Reveal } from '../components/Reveal';

interface HomePageProps {
  onNavigate: (page: PageId, menuCategory?: MenuCategoryId | 'all') => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const [activePlatterIndex, setActivePlatterIndex] = useState(0);

  const findDish = (id: string) => MENU_ITEMS.find((item) => item.id === id);

  const marqueeDishes = [
    { item: findDish('arabian-chicken-kabsa'), imageKey: 'signatureKabsa' },
    { item: findDish('mutton-leg-mandi'), imageKey: 'muttonMandi' },
  ].filter((entry): entry is { item: NonNullable<typeof entry.item>; imageKey: string } =>
    Boolean(entry.item)
  );

  const secondaryPhotoDishes = [
    { item: findDish('arabian-mutton-kabsa'), imageKey: 'heroPlatter' },
    { item: findDish('chicken-al-faham'), imageKey: 'charcoalGrills' },
    { item: findDish('grilled-king-prawn'), imageKey: 'kingPrawn' },
    { item: findDish('hummus'), imageKey: 'hummusMezze' },
  ].filter((entry): entry is { item: NonNullable<typeof entry.item>; imageKey: string } =>
    Boolean(entry.item)
  );

  const studyDishes = [
    { item: findDish('chicken-sistowk'), variant: 'olive' as const },
    { item: findDish('lahem-meshwi'), variant: 'sand' as const },
  ].filter((entry): entry is { item: NonNullable<typeof entry.item>; variant: 'olive' | 'sand' } =>
    Boolean(entry.item)
  );

  const sultanPlatter = PLATTER_EXPERIENCES.find((p) => p.id === 'sultan')!;
  const companionPlatters = PLATTER_EXPERIENCES.filter((p) => p.id !== 'sultan');
  const selectedPlatter = PLATTER_EXPERIENCES[activePlatterIndex];

  // Keep featured dish reference synchronized cleanly
  void FEATURED_DISH_IDS;

  return (
    <div>
      {/* SECTION A — LUMINOUS EDITORIAL HERO */}
      <section className="relative min-h-[86vh] lg:min-h-[92vh] flex items-end bg-[#29201B] text-[#F8F4EC] overflow-hidden pt-20">
        <div className="absolute inset-0">
          <ResilientImage
            src={EDITORIAL_ASSETS.heroPlatter.src}
            alt={EDITORIAL_ASSETS.heroPlatter.alt}
            priority
            fallbackTitle="Little Arabia Signature Sharing Platter"
            className="w-full h-full object-cover object-[62%_center] sm:object-center"
          />
          {/* Subtle localized readability scrim ONLY behind lower-left text, leaving the food naturally lit */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#29201B]/85 via-[#29201B]/25 to-transparent lg:bg-gradient-to-r lg:from-[#29201B]/80 lg:via-[#29201B]/30 lg:to-transparent"
          />
          <div
            aria-hidden="true"
            className="hidden lg:block absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#29201B]/75 to-transparent"
          />
        </div>

        <div className="relative z-10 w-full max-w-[1280px] mx-auto px-5 sm:px-8 pb-14 sm:pb-18 lg:pb-20 pt-28">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl"
          >
            <p className="text-xs sm:text-sm tracking-[0.22em] uppercase text-[#D4B27D] font-semibold">
              Shantinagar, Dhaka · Established {BRAND_CONTENT.establishedYear}
            </p>
            <h1
              className="font-serif font-medium text-[#F8F4EC] mt-4 leading-[1.02] tracking-[-0.015em]"
              style={{ fontSize: 'clamp(2.6rem, 5.2vw, 4.75rem)' }}
            >
              {BRAND_CONTENT.heroHeadline}
            </h1>
            <p className="mt-5 text-base sm:text-lg text-[#F8F4EC]/90 leading-[1.7] max-w-xl">
              {BRAND_CONTENT.heroSubheadline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <EditorialButton
                variant="primary"
                onClick={() => onNavigate('menu', 'all')}
              >
                <span>Explore Our Menu</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </EditorialButton>

              <EditorialButton
                variant="outline-light"
                onClick={() => onNavigate('about')}
              >
                <span>Discover Our Story</span>
              </EditorialButton>
            </div>
          </motion.div>

          {/* Operational Ribbon */}
          <div className="mt-12 pt-6 border-t border-[#F8F4EC]/20 grid grid-cols-1 sm:grid-cols-3 gap-5 text-xs sm:text-sm text-[#F8F4EC]/90">
            <div>
              <span className="text-[#D4B27D] text-xs uppercase tracking-[0.18em] block">
                Location
              </span>
              <span className="mt-1 block">{CONTACT_INFO.addressLine1}, Dhaka-1217</span>
            </div>
            <div>
              <span className="text-[#D4B27D] text-xs uppercase tracking-[0.18em] block">
                Daily Hours
              </span>
              <span className="mt-1 block">{CONTACT_INFO.hours}</span>
            </div>
            <div>
              <span className="text-[#D4B27D] text-xs uppercase tracking-[0.18em] block">
                Hospitality Motto
              </span>
              <span className="mt-1 block italic font-serif text-base text-[#F8F4EC]">
                “{BRAND_CONTENT.tagline}”
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION B — BRAND INTRODUCTION (SOFT IVORY) */}
      <section className="py-20 lg:py-28 bg-[#F8F4EC]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <Reveal className="lg:col-span-6">
              <figure className="space-y-3">
                <div className="aspect-[4/3] overflow-hidden border border-[#302923]/12 bg-[#E7D9C5]/30">
                  <ResilientImage
                    src={EDITORIAL_ASSETS.signatureKabsa.src}
                    alt={EDITORIAL_ASSETS.signatureKabsa.alt}
                    fallbackTitle="Arabian Chicken Kabsa"
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.02]"
                  />
                </div>
                <figcaption className="text-xs font-serif italic text-[#6F655B]">
                  {EDITORIAL_ASSETS.signatureKabsa.caption}
                </figcaption>
              </figure>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-6">
              <p className="text-xs tracking-[0.22em] uppercase text-[#A65D42] font-semibold">
                Heritage &amp; Origins
              </p>
              <h2
                className="font-serif text-[#29201B] mt-3 leading-[1.06]"
                style={{ fontSize: 'clamp(2.1rem, 3.4vw, 3.25rem)' }}
              >
                {BRAND_CONTENT.storyIntroHeadline}
              </h2>

              <GeometricDivider className="my-7" />

              <p className="text-base sm:text-[17px] text-[#302923] leading-[1.75] font-medium max-w-[58ch]">
                {BRAND_CONTENT.storyIntroLead}
              </p>
              <p className="mt-4 text-base text-[#6F655B] leading-[1.75] max-w-[58ch]">
                {BRAND_CONTENT.storyParagraphs[2]}
              </p>

              <dl className="mt-8 pt-6 border-t border-[#302923]/12 grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
                <div>
                  <dt className="text-xs uppercase tracking-[0.16em] text-[#6F655B]">
                    Established in Dhaka
                  </dt>
                  <dd className="font-serif text-2xl text-[#29201B] mt-1 tabular-nums">
                    Since {BRAND_CONTENT.establishedYear}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-[0.16em] text-[#6F655B]">
                    Sister Concern
                  </dt>
                  <dd className="font-serif text-2xl text-[#29201B] mt-1">
                    {BRAND_CONTENT.sisterConcern}
                  </dd>
                </div>
              </dl>

              <div className="mt-8">
                <EditorialButton variant="dark" onClick={() => onNavigate('about')}>
                  <span>Read Our Full Story</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </EditorialButton>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION C — SIGNATURE PLATTER EXPERIENCES (WARM SAND EDITORIAL SHOWCASE) */}
      <section className="py-20 lg:py-28 bg-[#E7D9C5]/45 border-y border-[#302923]/10">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="max-w-2xl">
                <p className="text-xs tracking-[0.22em] uppercase text-[#A65D42] font-semibold">
                  Communal Feasts
                </p>
                <h2
                  className="font-serif text-[#29201B] mt-3 leading-[1.06]"
                  style={{ fontSize: 'clamp(2.1rem, 3.4vw, 3.25rem)' }}
                >
                  Three Tiers of Arabian Platter Dining
                </h2>
              </div>
              <p className="text-sm sm:text-base text-[#6F655B] max-w-md leading-relaxed">
                Crafted for three to fifteen guests around one generous table, uniting smoked
                rice, charcoal meats, and accompaniments.
              </p>
            </div>
          </Reveal>

          {/* Asymmetric Editorial Grid: 1 Dominant Sultan Showcase + 2 Stacked Companion Tiers */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <Reveal className="lg:col-span-7">
              <article className="h-full bg-[#F8F4EC] border border-[#302923]/12 flex flex-col justify-between">
                <div className="aspect-[16/10] overflow-hidden">
                  <ResilientImage
                    src={EDITORIAL_ASSETS[sultanPlatter.imageKey].src}
                    alt={EDITORIAL_ASSETS[sultanPlatter.imageKey].alt}
                    fallbackTitle={sultanPlatter.title}
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.02]"
                  />
                </div>

                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-6">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3 text-xs tracking-wider uppercase text-[#A65D42] font-semibold">
                      <span>{sultanPlatter.servingRange}</span>
                      <span className="text-[#34483A] tabular-nums">{sultanPlatter.priceRange}</span>
                    </div>
                    <h3 className="font-serif text-3xl sm:text-4xl text-[#29201B] mt-2">
                      {sultanPlatter.title}
                    </h3>
                    <p className="mt-3 text-base text-[#6F655B] leading-relaxed max-w-xl">
                      {sultanPlatter.description}
                    </p>
                  </div>

                  <div className="pt-5 border-t border-[#302923]/12 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
                      {sultanPlatter.tiers.map((t) => (
                        <span key={t.label} className="text-[#302923]">
                          {t.label}{' '}
                          <strong className="font-semibold text-[#34483A] tabular-nums">
                            {t.price}
                          </strong>
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => onNavigate('menu', sultanPlatter.categoryId)}
                      className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase text-[#29201B] hover:text-[#A65D42] transition-colors cursor-pointer shrink-0"
                    >
                      <span>View Sultan Platters</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>

            <div className="lg:col-span-5 flex flex-col gap-8">
              {companionPlatters.map((platter, idx) => {
                const asset = EDITORIAL_ASSETS[platter.imageKey];
                return (
                  <Reveal key={platter.id} delay={0.08 * (idx + 1)} className="flex-1">
                    <article className="h-full bg-[#F8F4EC] border border-[#302923]/12 flex flex-col sm:flex-row lg:flex-col xl:flex-row overflow-hidden">
                      <div className="sm:w-2/5 lg:w-full xl:w-5/12 aspect-[4/3] sm:aspect-auto lg:aspect-[16/10] xl:aspect-auto shrink-0 overflow-hidden">
                        <ResilientImage
                          src={asset.src}
                          alt={asset.alt}
                          fallbackTitle={platter.title}
                          className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                        />
                      </div>

                      <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                        <div>
                          <div className="flex items-center justify-between gap-2 text-xs tracking-wider uppercase text-[#A65D42] font-semibold">
                            <span>{platter.servingRange}</span>
                            <span className="text-[#34483A] tabular-nums">
                              {platter.priceRange}
                            </span>
                          </div>
                          <h3 className="font-serif text-2xl sm:text-[28px] text-[#29201B] mt-2 leading-tight">
                            {platter.title}
                          </h3>
                          <p className="mt-2.5 text-sm text-[#6F655B] leading-relaxed">
                            {platter.description}
                          </p>
                        </div>

                        <div className="pt-3.5 border-t border-[#302923]/10">
                          <button
                            type="button"
                            onClick={() => onNavigate('menu', platter.categoryId)}
                            className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase text-[#29201B] hover:text-[#A65D42] transition-colors cursor-pointer"
                          >
                            <span>Explore Options</span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION D — SIGNATURE DISHES (VARIED EDITORIAL MOSAIC) */}
      <section className="py-20 lg:py-28 bg-[#F8F4EC]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="max-w-2xl">
                <p className="text-xs tracking-[0.22em] uppercase text-[#A65D42] font-semibold">
                  From the Kitchen
                </p>
                <h2
                  className="font-serif text-[#29201B] mt-3 leading-[1.06]"
                  style={{ fontSize: 'clamp(2.1rem, 3.4vw, 3.25rem)' }}
                >
                  Signature Arabian Dishes
                </h2>
              </div>

              <EditorialButton
                variant="secondary"
                onClick={() => onNavigate('menu', 'arabian-cuisine')}
              >
                <span>Full Arabian Menu</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </EditorialButton>
            </div>
          </Reveal>

          {/* Tier 1: Two Lead Marquee Plates */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            {marqueeDishes.map(({ item, imageKey }, idx) => (
              <Reveal key={item.id} delay={idx * 0.06}>
                <FoodCard
                  item={item}
                  imageOverrideKey={imageKey}
                  featured
                  onSelectDish={() => onNavigate('menu', item.categoryId)}
                />
              </Reveal>
            ))}
          </div>

          {/* Tier 2: Six Supporting Signature Plates (4 photographic + 2 bespoke geometric studies) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {secondaryPhotoDishes.map(({ item, imageKey }, idx) => (
              <Reveal key={item.id} delay={idx * 0.04}>
                <FoodCard
                  item={item}
                  imageOverrideKey={imageKey}
                  onSelectDish={() => onNavigate('menu', item.categoryId)}
                />
              </Reveal>
            ))}
            {studyDishes.map(({ item, variant }, idx) => (
              <Reveal key={item.id} delay={(secondaryPhotoDishes.length + idx) * 0.04}>
                <FoodCard
                  item={item}
                  artworkVariant={variant}
                  onSelectDish={() => onNavigate('menu', item.categoryId)}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION E — THE ARABIAN EXPERIENCE (WARM SAND & CHARCOAL RHYTHM) */}
      <section className="py-20 lg:py-28 bg-[#E7D9C5]/40 border-y border-[#302923]/10">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <Reveal className="lg:col-span-5">
              <p className="text-xs tracking-[0.22em] uppercase text-[#A65D42] font-semibold">
                Culinary Philosophy
              </p>
              <h2
                className="font-serif text-[#29201B] mt-3 leading-[1.08]"
                style={{ fontSize: 'clamp(2.1rem, 3.4vw, 3.25rem)' }}
              >
                The Arabian Experience
              </h2>
              <p className="mt-5 text-base sm:text-[17px] text-[#6F655B] leading-[1.75] max-w-md">
                Every gathering at Little Arabia centers on unhurried hospitality—aromatic rice
                dishes, charcoal grills, and generous trays meant to be shared.
              </p>
              <div className="mt-8 pt-6 border-t border-[#302923]/15">
                <p className="font-serif italic text-2xl sm:text-3xl text-[#29201B]">
                  “{BRAND_CONTENT.tagline}”
                </p>
              </div>
            </Reveal>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {BRAND_CONTENT.experiencePillars.map((pillar, idx) => (
                <Reveal key={pillar.index} delay={idx * 0.05}>
                  <div className="h-full p-7 border border-[#302923]/12 bg-[#F8F4EC] space-y-3">
                    <div className="text-xs tracking-[0.2em] text-[#A65D42] font-semibold tabular-nums">
                      {pillar.index}.
                    </div>
                    <h3 className="font-serif text-2xl text-[#29201B]">{pillar.title}</h3>
                    <p className="text-sm sm:text-[15px] text-[#6F655B] leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION F — FAMILY & GROUP DINING (DEEP OLIVE) */}
      <section className="py-20 lg:py-28 bg-[#34483A] text-[#F8F4EC]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <p className="text-xs tracking-[0.22em] uppercase text-[#D4B27D] font-semibold">
                  Family &amp; Group Dining
                </p>
                <h2
                  className="font-serif text-[#F8F4EC] mt-3 leading-[1.06]"
                  style={{ fontSize: 'clamp(2.1rem, 3.4vw, 3.25rem)' }}
                >
                  Sharing Platters for 3 to 15 Guests
                </h2>
                <p className="mt-4 text-base text-[#F8F4EC]/85 leading-relaxed max-w-xl">
                  Compare party sizes across Little Arabia’s three platter families with clear
                  BDT pricing before reserving your table.
                </p>

                {/* Interactive Platter Selector */}
                <div
                  className="mt-7 flex flex-wrap gap-2"
                  role="tablist"
                  aria-label="Platter tiers"
                >
                  {PLATTER_EXPERIENCES.map((platter, index) => (
                    <button
                      key={platter.id}
                      type="button"
                      role="tab"
                      aria-selected={activePlatterIndex === index}
                      onClick={() => setActivePlatterIndex(index)}
                      className={`px-4 py-2.5 min-h-[42px] text-xs font-semibold tracking-wider uppercase border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        activePlatterIndex === index
                          ? 'bg-[#C29A60] text-[#29201B] border-[#C29A60]'
                          : 'bg-transparent text-[#F8F4EC] border-[#F8F4EC]/25 hover:border-[#C29A60]'
                      }`}
                    >
                      {platter.title}
                    </button>
                  ))}
                </div>

                <div className="mt-6 border border-[#F8F4EC]/18 bg-[#293A2E]/85 p-6">
                  <div className="flex items-center justify-between gap-4 pb-3.5 border-b border-[#F8F4EC]/15">
                    <h3 className="font-serif text-2xl sm:text-3xl text-[#F8F4EC]">
                      {selectedPlatter.title}
                    </h3>
                    <span className="inline-flex items-center gap-1.5 text-xs text-[#D4B27D] font-semibold">
                      <Users className="w-4 h-4" aria-hidden="true" />
                      {selectedPlatter.servingRange}
                    </span>
                  </div>

                  <div className="divide-y divide-[#F8F4EC]/12 mt-2">
                    {selectedPlatter.tiers.map((tier) => (
                      <div
                        key={tier.label}
                        className="py-3.5 flex items-center justify-between text-sm sm:text-base"
                      >
                        <span className="text-[#F8F4EC]/90 font-medium">{tier.label}</span>
                        <span className="font-semibold text-[#D4B27D] tabular-nums">
                          {tier.price}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                <EditorialButton
                  variant="primary"
                  onClick={() => onNavigate('menu', selectedPlatter.categoryId)}
                >
                  <span>Explore All Platters</span>
                </EditorialButton>
                <EditorialButton variant="outline-light" onClick={() => onNavigate('contact')}>
                  <span>Reserve for a Group</span>
                </EditorialButton>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-[4/3] lg:h-full overflow-hidden border border-[#F8F4EC]/15 bg-[#29201B]">
                <ResilientImage
                  src={EDITORIAL_ASSETS[selectedPlatter.imageKey].src}
                  alt={EDITORIAL_ASSETS[selectedPlatter.imageKey].alt}
                  fallbackTitle={selectedPlatter.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION G — CUSTOMER FEEDBACK */}
      <TestimonialsSection />

      {/* SECTION H — VISIT US */}
      <section className="py-20 lg:py-24 bg-[#29201B] text-[#F8F4EC] border-t border-[#C29A60]/25">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <p className="text-xs tracking-[0.22em] uppercase text-[#C29A60] font-semibold">
                Visit Little Arabia
              </p>
              <h2
                className="font-serif text-[#F8F4EC] leading-[1.08]"
                style={{ fontSize: 'clamp(2.1rem, 3.4vw, 3.25rem)' }}
              >
                Shantinagar’s Table Awaits Every Day
              </h2>
              <p className="text-base text-[#F8F4EC]/80 max-w-xl leading-relaxed">
                Located at Al Amin Tower in Shantinagar, Dhaka. Call ahead for family sharing
                platters, takeaway orders, or prepare a table inquiry online.
              </p>

              <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#C29A60] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <div className="font-semibold text-[#F8F4EC]">Address</div>
                    <div className="text-[#F8F4EC]/80 mt-1 leading-relaxed">
                      {CONTACT_INFO.fullAddress}
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#C29A60] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <div className="font-semibold text-[#F8F4EC]">Opening Hours</div>
                    <div className="text-[#F8F4EC]/80 mt-1">{CONTACT_INFO.hours}</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#352A24] border border-[#C29A60]/35 p-6 sm:p-8 space-y-5">
              <div className="text-xs tracking-[0.18em] uppercase text-[#C29A60] font-semibold">
                Direct Telephone Lines
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {CONTACT_INFO.phones.map((phone) => (
                  <a
                    key={phone.href}
                    href={phone.href}
                    className="flex items-center gap-2 text-sm text-[#F8F4EC] hover:text-[#C29A60] tabular-nums py-1.5 transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#C29A60] shrink-0" aria-hidden="true" />
                    <span>{phone.display}</span>
                  </a>
                ))}
              </div>

              <div className="pt-4 border-t border-[#F8F4EC]/15 flex flex-col sm:flex-row gap-3">
                <EditorialButton
                  variant="primary"
                  onClick={() => onNavigate('contact')}
                  className="flex-1"
                >
                  <span>Contact &amp; Reservations</span>
                </EditorialButton>

                <a
                  href={CONTACT_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[46px] border border-[#F8F4EC]/35 text-xs font-semibold tracking-[0.12em] uppercase text-[#F8F4EC] hover:border-[#C29A60] hover:text-[#D4B27D] transition-colors"
                >
                  <span>Directions</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
