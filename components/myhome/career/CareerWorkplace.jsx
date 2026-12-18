import React, { useMemo, useRef, useState } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { registerGsap } from "@/lib/gsapSetup";
import { Play, Check, ChevronLeft, ChevronRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, A11y, Autoplay } from "swiper/modules";
import "swiper/css";
import { mediaUrl } from "@/lib/strapi";
import useFancybox from "@/components/common/useFancybox";

const RED = "#ef493d";
const TARTUFFO =
  '"Tartuffo_Trial_Regular","Tartuffo Trial","Cormorant Garamond","Playfair Display",serif';

/**
 * Card categories and filter values are typed by hand in the CMS, so they
 * rarely match character-for-character ("Recruitment Drive" vs
 * "recruitment drive"). Compare on a slug instead of the raw string.
 */
function slugify(value) {
  return String(value ?? "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Normalise a raw workplace card into the flat shape the UI consumes. */
function normaliseCard(raw, idx) {
  return {
    id: raw?.id ?? `${raw?.category || "card"}-${idx}`,
    title: raw?.title || "",
    category: slugify(raw?.category) || "all",
    image:
      mediaUrl(raw?.image) ||
      (typeof raw?.image === "string" ? raw.image : null),
  };
}

/**
 * CareerWorkplace — "More Than a Workplace" (Inside My Home) gallery (Career
 * page, section 3).
 *
 * Layout mirrors the Figma design: a vertical "Inside My Home" side-label, a
 * centred serif heading, a wide featured image with a circular play button, a
 * single bordered filter bar (the active tab filled red, "All" prefixed with a
 * check) and a 2-row photo slider (7s autoplay + Fancybox lightbox) with side
 * navigation arrows.
 *
 * Driven entirely by the `workplace` component on the Career single type —
 * nothing is invented locally, so an empty CMS section renders no tabs and no
 * cards rather than placeholder content.
 */
export default function CareerWorkplace({ section }) {
  const sideLabel = section?.sideLabel || "Inside My Home";
  const heading = section?.heading || "More Than a Workplace";
  const featuredImage = mediaUrl(section?.featuredImage);
  const videoUrl = section?.videoUrl || "";

  const items = useMemo(() => {
    const raw = Array.isArray(section?.cards) ? section.cards : [];
    return raw.map(normaliseCard).filter((c) => c.image);
  }, [section]);

  const tabs = useMemo(() => {
    const defined = Array.isArray(section?.filters) ? section.filters : [];
    const mapped = defined
      // `value` is optional in the CMS — fall back to the label so a filter
      // that only has a label still works.
      .map((f) => ({ value: slugify(f?.value || f?.label), name: f?.label || "" }))
      .filter((f) => f.value && f.name);

    // No filters authored → no tab bar at all.
    if (!mapped.length) return [];

    // The CMS list holds only the real categories, so supply the "All" tab
    // that the design leads with unless an editor already added one.
    return mapped.some((t) => t.value === "all")
      ? mapped
      : [{ value: "all", name: "All" }, ...mapped];
  }, [section]);

  const [active, setActive] = useState("all");

  const visible = useMemo(() => {
    // Guard against an `active` tab that no longer exists (CMS edit) — fall
    // back to showing everything instead of an empty row.
    const known = active === "all" || tabs.some((t) => t.value === active);
    if (!known || active === "all") return items;
    return items.filter((i) => i.category === active || i.category === "all");
  }, [items, active, tabs]);

  // Desktop shows 4 columns. With 4 or fewer cards, keep a single row so
  // they sit side-by-side (no half-empty 2×2). With more, stack in pairs.
  const DESKTOP_COLUMNS = 4;
  const perColumn = visible.length > DESKTOP_COLUMNS ? 2 : 1;
  const columns = useMemo(() => {
    const cols = [];
    for (let i = 0; i < visible.length; i += perColumn) {
      cols.push(visible.slice(i, i + perColumn));
    }
    return cols;
  }, [visible, perColumn]);

  // Arrows when there are more columns than the desktop view shows.
  const showArrows = columns.length > DESKTOP_COLUMNS;

  const rootRef = useRef(null);
  const swiperRef = useRef(null);
  const [fancyboxRoot] = useFancybox();
  const attachRoot = (el) => {
    rootRef.current = el;
    fancyboxRoot(el);
  };

  useGSAP(
    () => {
      registerGsap();
      gsap.registerPlugin(ScrollTrigger);
      const root = rootRef.current;
      const targets = root?.querySelectorAll("[data-reveal]");
      if (!targets?.length) return undefined;
      // Motion only — do not toggle opacity/visibility (that left the gallery
      // stuck hidden when ScrollTrigger did not fire after the Swiper mount).
      gsap.from(targets, {
        y: 28,
        duration: 0.9,
        stagger: 0.08,
        ease: "expo.out",
        immediateRender: false,
        scrollTrigger: {
          trigger: root,
          start: "top 90%",
          toggleActions: "play none none none",
        },
      });
      requestAnimationFrame(() => ScrollTrigger.refresh());
    },
    { scope: rootRef, dependencies: [visible.length] }
  );

  // Nothing authored for this section at all — render nothing rather than a
  // bare heading over empty space.
  if (!section) return null;

  return (
    <section
      ref={attachRoot}
      data-section="career-workplace"
      className="relative w-full overflow-hidden bg-white text-[#333]
                 pt-[30px] pb-[26px] lg:pt-[3.646vw] lg:pb-[5.208vw]"
    >
      {/* Vertical side label */}
      <div
        className="lg:absolute z-[5] flex flex-col items-center
                   left-[8px] top-[-10px] w-[18px] gap-[10px]
                   lg:left-[4.166vw] lg:top-[3.646vw] lg:w-[2.812vw] lg:gap-[1.094vw] max-lg:static max-lg:!w-full max-lg:flex-row max-lg:!justify-center max-lg:items-center max-lg:!gap-[8px] max-lg:mt-[15px] max-lg:mb-[18px]"
        style={{ color: RED }}
      >
        <span className="block w-px h-[26px] lg:h-[3.125vw] max-lg:!w-[28px] max-lg:!h-px" style={{ background: RED }} />
        <span
          className="font-medium capitalize whitespace-nowrap text-[11px] lg:text-[1.25vw] max-lg:[writing-mode:horizontal-tb] lg:[writing-mode:vertical-rl] lg:rotate-180"
          style={{
            fontFamily: "Montserrat, sans-serif",
          }}
        >
          {sideLabel}
        </span>
      </div>

      {/* Heading */}
      <h2
        data-reveal
        className="text-center capitalize leading-[1.1] tracking-[0.02em] px-5
                   text-[30px] xs:text-[36px] sm:text-[48px] md:text-[60px] lg:text-[3.438vw]"
        style={{ fontFamily: TARTUFFO, fontWeight: 300 }}
      >
        {heading}
      </h2>

      {/* Featured image + play — omitted entirely when the CMS has no image */}
      {featuredImage && (
        <div data-reveal className="mt-[28px] lg:mt-[2.5vw] px-5 md:px-10 lg:px-[8.333vw]">
          <a
            role={videoUrl ? "button" : undefined}
            tabIndex={videoUrl ? 0 : undefined}
            onClick={
              videoUrl
                ? (e) => {
                    e.preventDefault();
                    window.open(videoUrl, "_blank", "noopener,noreferrer");
                  }
                : undefined
            }
            className={`group relative block w-full overflow-hidden rounded-[8px] lg:rounded-[0.417vw] aspect-[1616/725] ${
              videoUrl ? "cursor-pointer" : "cursor-default"
            }`}
            aria-label={videoUrl ? "Play video" : undefined}
          >
            <Image
              src={featuredImage}
              alt={heading}
              fill
              unoptimized
              sizes="(max-width: 1024px) 100vw, 84vw"
              className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-black/20" />
            {videoUrl && (
              <span
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 inline-flex items-center justify-center rounded-full
                           w-[56px] h-[40px] lg:w-[4.125vw] lg:h-[2.719vw] transition-transform duration-300 group-hover:scale-110"
                style={{ background: RED }}
              >
                <Play className="w-[18px] h-[18px] lg:w-[1.125vw] lg:h-[1.125vw] text-white" fill="currentColor" />
              </span>
            )}
          </a>
        </div>
      )}

      {/* Filter tabs — CMS-driven only; hidden when nothing is authored */}
      {tabs.length > 0 && (
        <div data-reveal className="mt-[28px] lg:mt-[2.5vw] flex justify-center px-5">
          <div
            className="flex flex-wrap lg:flex-nowrap justify-center items-stretch
                       border border-[#e7e7e7] max-w-full h-auto lg:h-[3.854vw] max-sm:p-[8px] max-sm:gap-[8px]"
          >
            {tabs.map((t) => {
              const isActive = active === t.value;
              return (
                <button
                  key={t.value}
                  type="button"
                  onClick={() => setActive(t.value)}
                  aria-pressed={isActive}
                  className={`flex items-center justify-center gap-[8px] lg:gap-[0.521vw] lg:shrink-0 capitalize
                              transition-colors duration-300
                              px-[14px] sm:px-[20px] lg:px-[1.146vw]
                              py-[10px] sm:py-[12px] lg:py-0
                              text-[13px] sm:text-[15px] lg:text-[1.042vw]
                              ${
                                isActive
                                  ? "bg-[#ef493d] text-white"
                                  : "bg-transparent text-[#454545] hover:text-[#ef493d]"
                              }`}
                  style={{ fontFamily: "Montserrat, sans-serif" }}
                >
                  {isActive && (
                    <Check className="w-[16px] h-[16px] lg:w-[1.042vw] lg:h-[1.042vw]" strokeWidth={2.5} />
                  )}
                  <span className="whitespace-nowrap">{t.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Cards slider — 2 rows, 7s autoplay, lightbox; clipped so peeks never spill */}
      {columns.length > 0 && (
        <div data-reveal className="relative mt-[36px] lg:mt-[3.125vw] px-5 md:px-10 lg:px-[7.865vw]">
          <div className="relative lg:px-[4.5vw]">
            {showArrows && (
              <>
                <button
                  type="button"
                  onClick={() => swiperRef.current?.slidePrev()}
                  aria-label="Previous"
                  className="hidden lg:flex absolute z-[5] left-0 top-1/2 -translate-y-1/2
                             items-center justify-center rounded-full border border-black/15 bg-white
                             w-[3.646vw] h-[3.646vw] text-[#333]
                             hover:bg-[#ef493d] hover:border-[#ef493d] hover:text-white transition-colors duration-300"
                >
                  <ChevronLeft className="w-[1.25vw] h-[1.25vw]" strokeWidth={1.5} />
                </button>
                <button
                  type="button"
                  onClick={() => swiperRef.current?.slideNext()}
                  aria-label="Next"
                  className="hidden lg:flex absolute z-[5] right-0 top-1/2 -translate-y-1/2
                             items-center justify-center rounded-full border border-black/15 bg-white
                             w-[3.646vw] h-[3.646vw] text-[#333]
                             hover:bg-[#ef493d] hover:border-[#ef493d] hover:text-white transition-colors duration-300"
                >
                  <ChevronRight className="w-[1.25vw] h-[1.25vw]" strokeWidth={1.5} />
                </button>
              </>
            )}

            <div className="w-full overflow-hidden">
              <Swiper
                key={active}
                modules={[Navigation, A11y, Autoplay]}
                onSwiper={(s) => {
                  swiperRef.current = s;
                  // Re-measure after layout/padding so slides fill the track
                  // and the next column does not peek beside a short swiper.
                  requestAnimationFrame(() => {
                    s.update();
                    s.slideTo(0, 0);
                  });
                }}
                observer
                observeParents
                spaceBetween={18}
                slidesPerView={1.15}
                loop={columns.length > 4}
                autoplay={{
                  delay: 7000,
                  disableOnInteraction: false,
                  pauseOnMouseEnter: true,
                }}
                breakpoints={{
                  640: { slidesPerView: 2, spaceBetween: 18 },
                  1024: { slidesPerView: 4, spaceBetween: 28 },
                }}
                className="w-full"
              >
                {columns.map((col, colIndex) => (
                  <SwiperSlide key={`${active}-col-${colIndex}`} className="!h-auto">
                    <div className="flex h-full flex-col gap-[18px] lg:gap-[1.823vw]">
                      {col.map((c) => (
                        <article
                          key={c.id}
                          className="group flex flex-col items-center gap-[18px] lg:gap-[1.563vw]"
                        >
                          <div className="relative w-full overflow-hidden rounded-[6px] lg:rounded-[0.313vw] aspect-[378/492] bg-[#f7f7f7]">
                            <a
                              href="javascript:void(0)"
                              data-src={c.image}
                              data-fancybox={`careers-gallery-${active}`}
                              data-caption={c.title}
                              rel="nofollow"
                              className="absolute inset-0 z-[1] cursor-zoom-in"
                              aria-label={`View ${c.title || "photo"}`}
                            >
                              <Image
                                src={c.image}
                                alt={c.title}
                                fill
                                unoptimized
                                sizes="(max-width: 640px) 78vw, (max-width: 1024px) 46vw, 20vw"
                                className="object-contain object-center transition-transform duration-700 group-hover:scale-[1.03]"
                              />
                            </a>
                          </div>
                          <p
                            className="text-center text-[#454545] text-[20px] sm:text-[24px] lg:text-[1.563vw]"
                            style={{ fontFamily: TARTUFFO, fontWeight: 400 }}
                          >
                            {c.title}
                          </p>
                        </article>
                      ))}
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>

          {showArrows && (
            <div className="mt-[20px] flex lg:hidden items-center justify-center gap-[12px]">
              <button
                type="button"
                onClick={() => swiperRef.current?.slidePrev()}
                aria-label="Previous"
                className="inline-flex items-center justify-center rounded-full border border-black/15
                           w-[40px] h-[40px] text-[#333] hover:bg-[#ef493d] hover:border-[#ef493d] hover:text-white transition-colors"
              >
                <ChevronLeft className="w-[18px] h-[18px]" strokeWidth={1.5} />
              </button>
              <button
                type="button"
                onClick={() => swiperRef.current?.slideNext()}
                aria-label="Next"
                className="inline-flex items-center justify-center rounded-full border border-black/15
                           w-[40px] h-[40px] text-[#333] hover:bg-[#ef493d] hover:border-[#ef493d] hover:text-white transition-colors"
              >
                <ChevronRight className="w-[18px] h-[18px]" strokeWidth={1.5} />
              </button>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
