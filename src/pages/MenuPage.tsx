import React, { useMemo, useState } from 'react';
import { Phone, AlertCircle, MessageCircle } from 'lucide-react';
import {
  DRINKS_DESSERT_NOTICE,
  FEATURED_DISH_IDS,
  MENU_CATEGORIES,
  MENU_ITEMS,
  MenuCategoryId,
  formatBDT,
} from '../data/menu';
import { PLATTER_EXPERIENCES } from '../data/restaurant';
import { EDITORIAL_ASSETS } from '../data/assets';
import { CONTACT_INFO } from '../data/contact';
import { MenuFilterBar } from '../components/MenuFilterBar';
import { ResilientImage } from '../components/ResilientImage';
import { GeometricDivider } from '../components/GeometricMark';

interface MenuPageProps {
  initialCategory?: MenuCategoryId | 'all';
}

export const MenuPage: React.FC<MenuPageProps> = ({ initialCategory = 'all' }) => {
  const [selectedCategory, setSelectedCategory] = useState<MenuCategoryId | 'all'>(
    initialCategory
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [activePlatterId, setActivePlatterId] = useState(PLATTER_EXPERIENCES[0].id);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredCategories = useMemo(() => {
    return MENU_CATEGORIES.filter((cat) =>
      selectedCategory === 'all' ? true : cat.id === selectedCategory
    )
      .map((cat) => {
        const items = MENU_ITEMS.filter((item) => {
          if (item.categoryId !== cat.id) return false;
          if (!normalizedQuery) return true;
          const haystack = `${item.name} ${item.description ?? ''} ${cat.name}`.toLowerCase();
          return haystack.includes(normalizedQuery);
        });
        return { category: cat, items };
      })
      .filter((group) => group.items.length > 0);
  }, [selectedCategory, normalizedQuery]);

  const totalCount = useMemo(
    () => filteredCategories.reduce((sum, group) => sum + group.items.length, 0),
    [filteredCategories]
  );

  const featuredDishes = useMemo(
    () =>
      FEATURED_DISH_IDS.map((id) => MENU_ITEMS.find((item) => item.id === id)).filter(
        (item): item is NonNullable<typeof item> => Boolean(item)
      ),
    []
  );

  const activePlatter =
    PLATTER_EXPERIENCES.find((p) => p.id === activePlatterId) ?? PLATTER_EXPERIENCES[0];

  return (
    <div className="pt-16 lg:pt-[72px]">
      {/* Page Header */}
      <section className="bg-[#34483A] text-[#F8F4EC] py-16 lg:py-22 border-b border-[#C29A60]/25">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <p className="text-xs tracking-[0.22em] uppercase text-[#D4B27D] font-semibold">
                Complete Culinary Archive
              </p>
              <h1
                className="font-serif text-[#F8F4EC] mt-3 leading-[1.04]"
                style={{ fontSize: 'clamp(2.5rem, 4.5vw, 4.25rem)' }}
              >
                Our Menu
              </h1>
              <p className="mt-4 text-base sm:text-[17px] text-[#F8F4EC]/85 max-w-2xl leading-[1.7]">
                Authentic Arabian rice specialties, charcoal-grilled meats, sharing platters for
                3 to 15 guests, special set menus, Italian pizza, and Pan-Asian selections. All
                prices listed in Bangladeshi Taka (BDT / ৳).
              </p>
            </div>

            <div className="lg:col-span-4 flex lg:justify-end">
              <a
                href={CONTACT_INFO.phones[0].href}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[46px] bg-[#C29A60] text-[#29201B] text-xs font-semibold tracking-[0.12em] uppercase hover:bg-[#D4B27D] transition-colors"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>Call to Order · {CONTACT_INFO.phones[0].display}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Featured & Platter Spotlight Strip */}
      <section className="py-12 bg-[#E7D9C5]/45 border-b border-[#302923]/10">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Platter Size Explorer */}
          <div className="lg:col-span-7 bg-[#F8F4EC] border border-[#302923]/12 p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#302923]/10">
                <div>
                  <p className="text-xs tracking-[0.18em] uppercase text-[#A65D42] font-semibold">
                    Platter Size Guide
                  </p>
                  <h2 className="font-serif text-2xl sm:text-3xl text-[#29201B] mt-0.5">
                    Sharing Platters (3–15 Persons)
                  </h2>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {PLATTER_EXPERIENCES.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setActivePlatterId(p.id)}
                      className={`px-3.5 py-2 text-xs font-semibold tracking-wider uppercase border transition-colors cursor-pointer ${
                        activePlatter.id === p.id
                          ? 'bg-[#29201B] text-[#F8F4EC] border-[#29201B]'
                          : 'bg-transparent text-[#302923] border-[#302923]/20 hover:border-[#C29A60]'
                      }`}
                    >
                      {p.id === 'traditional'
                        ? 'Traditional'
                        : p.id === 'royal'
                          ? 'Royal'
                          : 'Sultan'}
                    </button>
                  ))}
                </div>
              </div>

              <p className="text-sm sm:text-[15px] text-[#6F655B] mt-4 leading-relaxed">
                {activePlatter.description}
              </p>

              <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 gap-3">
                {activePlatter.tiers.map((tier) => (
                  <div
                    key={tier.label}
                    className="p-3.5 border border-[#302923]/12 bg-[#E7D9C5]/30"
                  >
                    <div className="text-xs text-[#6F655B]">{tier.label}</div>
                    <div className="text-base font-semibold text-[#29201B] tabular-nums mt-0.5">
                      {tier.price}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Signature Platter Photo */}
          <div className="lg:col-span-5 bg-[#F8F4EC] border border-[#302923]/12 overflow-hidden flex flex-col">
            <div className="aspect-[4/3] sm:aspect-[16/9] lg:aspect-[4/3] overflow-hidden">
              <ResilientImage
                src={EDITORIAL_ASSETS[activePlatter.imageKey].src}
                alt={EDITORIAL_ASSETS[activePlatter.imageKey].alt}
                fallbackTitle={activePlatter.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-5 flex items-center justify-between gap-4 border-t border-[#302923]/10">
              <div>
                <div className="text-xs uppercase tracking-widest text-[#A65D42] font-semibold">
                  Signature Selection
                </div>
                <div className="font-serif text-xl sm:text-2xl text-[#29201B] mt-0.5">
                  {activePlatter.title}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCategory(activePlatter.categoryId)}
                className="text-xs font-semibold tracking-wider uppercase text-[#34483A] hover:text-[#29201B] shrink-0 cursor-pointer"
              >
                Filter Category
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Menu Browser */}
      <section className="py-16 lg:py-22 bg-[#F8F4EC]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <MenuFilterBar
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            resultCount={totalCount}
          />

          {/* Signature Highlights Quick Links */}
          {!normalizedQuery && selectedCategory === 'all' && (
            <div className="mt-8 pt-6 border-t border-[#302923]/10">
              <div className="text-xs tracking-[0.18em] uppercase text-[#6F655B] mb-3 font-semibold">
                Signature Dishes at a Glance
              </div>
              <div className="flex flex-wrap gap-x-6 gap-y-2.5 text-sm">
                {featuredDishes.map((dish) => (
                  <button
                    key={dish.id}
                    type="button"
                    onClick={() => setSearchQuery(dish.name)}
                    className="text-[#29201B] hover:text-[#A65D42] underline underline-offset-4 decoration-[#C29A60]/70 transition-colors cursor-pointer"
                  >
                    {dish.name}{' '}
                    <span className="text-[#6F655B] tabular-nums">({formatBDT(dish.price)})</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Menu Sections */}
          <div className="mt-12 space-y-16">
            {filteredCategories.length === 0 ? (
              <div className="border border-[#302923]/15 bg-[#E7D9C5]/35 p-10 text-center space-y-3">
                <p className="font-serif text-2xl text-[#29201B]">
                  No dishes matched “{searchQuery}”
                </p>
                <p className="text-sm text-[#6F655B]">
                  Try clearing your search or selecting another menu category.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('all');
                  }}
                  className="inline-flex items-center justify-center px-5 py-2.5 bg-[#29201B] text-[#F8F4EC] text-xs font-semibold tracking-wider uppercase cursor-pointer"
                >
                  Reset Menu Filters
                </button>
              </div>
            ) : (
              filteredCategories.map(({ category, items }) => (
                <section key={category.id} aria-labelledby={`cat-${category.id}`}>
                  <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-[#302923]/15">
                    <div>
                      <span className="text-xs tracking-[0.2em] text-[#A65D42] font-semibold tabular-nums">
                        {category.sectionNumber}.
                      </span>
                      <h2
                        id={`cat-${category.id}`}
                        className="font-serif text-3xl sm:text-4xl text-[#29201B] mt-1"
                      >
                        {category.name}
                      </h2>
                      <p className="text-sm sm:text-[15px] text-[#6F655B] mt-1.5">
                        {category.subtitle}
                      </p>
                    </div>
                    <span className="text-xs text-[#6F655B] tabular-nums">
                      {items.length} {items.length === 1 ? 'item' : 'items'}
                    </span>
                  </div>

                  {category.notes && (
                    <div className="mt-4 p-4 border border-[#C29A60]/45 bg-[#E7D9C5]/40 text-xs sm:text-sm text-[#302923] flex items-start gap-2.5">
                      <AlertCircle
                        className="w-4 h-4 text-[#A65D42] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{category.notes}</span>
                    </div>
                  )}

                  <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                    {items.map((item) => (
                      <article
                        key={item.id}
                        className={`p-5 sm:p-6 border transition-colors ${
                          item.needsConfirmation
                            ? 'border-[#A65D42] bg-[#A65D42]/6'
                            : 'border-[#302923]/12 bg-[#F8F4EC] hover:border-[#C29A60]'
                        }`}
                      >
                        <div className="flex items-baseline justify-between gap-4">
                          <h3 className="font-serif text-2xl text-[#29201B] leading-snug">
                            {item.name}
                          </h3>
                          <span
                            className={`text-base font-semibold tabular-nums shrink-0 ${
                              item.needsConfirmation ? 'text-[#A65D42]' : 'text-[#34483A]'
                            }`}
                          >
                            {formatBDT(item.price)}
                          </span>
                        </div>

                        {item.description && (
                          <p className="mt-2 text-sm sm:text-[15px] text-[#6F655B] leading-relaxed">
                            {item.description}
                          </p>
                        )}

                        {(item.isSignature || item.servingSize) && (
                          <div className="mt-3 text-xs text-[#6F655B]">
                            {[
                              item.isSignature ? 'House Signature' : null,
                              item.servingSize ? `Serves ${item.servingSize}` : null,
                            ]
                              .filter(Boolean)
                              .join(' · ')}
                          </div>
                        )}

                        {item.reviewNote && (
                          <div className="mt-3 pt-3 border-t border-[#A65D42]/25 flex items-start gap-2 text-xs text-[#A65D42]">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
                            <span>{item.reviewNote}</span>
                          </div>
                        )}
                      </article>
                    ))}
                  </div>
                </section>
              ))
            )}
          </div>

          <GeometricDivider className="my-14" />

          {/* Drinks & Dessert Transparency Notice + Call to Order */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-6 p-6 border border-[#302923]/15 bg-[#E7D9C5]/40">
              <p className="text-xs tracking-[0.18em] uppercase text-[#6F655B] font-semibold">
                Drinks &amp; Dessert Category Note
              </p>
              <p className="mt-2 text-sm sm:text-[15px] text-[#302923] leading-relaxed">
                {DRINKS_DESSERT_NOTICE}
              </p>
            </div>

            <div className="lg:col-span-6 p-6 bg-[#29201B] text-[#F8F4EC] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs tracking-[0.18em] uppercase text-[#C29A60]">
                  Ready to Order?
                </p>
                <p className="font-serif text-2xl mt-1">
                  Call or WhatsApp for Direct Ordering
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5 shrink-0">
                <a
                  href={CONTACT_INFO.phones[0].href}
                  className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] bg-[#C29A60] text-[#29201B] text-xs font-semibold tracking-wider uppercase hover:bg-[#D4B27D] transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Call Desk</span>
                </a>
                <a
                  href={`https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(
                    'Hello Little Arabia Restaurant, I would like to place an order or confirm today’s menu.'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] border border-[#F8F4EC]/30 text-[#F8F4EC] text-xs font-semibold tracking-wider uppercase hover:border-[#C29A60] transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
