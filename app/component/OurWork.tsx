
"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Sparkles,
  Images,
  ChevronDown,
  ChevronUp,
  ArrowUpRight,
} from "lucide-react";

type Category =
  | "All"
  | "Saree Pleating"
  | "Fluffy Pleats"
  | "Saree Draping"
  | "Devi Items"
  | "Saree Rolling"
  | "Mobile Numerology";

const categories: Category[] = [
  "All",
  "Saree Pleating",
  "Fluffy Pleats",
  "Saree Draping",
  "Devi Items",
  "Saree Rolling",
  "Mobile Numerology",
];

const gallery = [
  {
    id: 1,
    name: "Gold Box Pleats",
    category: "Saree Pleating",
    image: "/01_Gold_Brown_Saree_Box_Pleats.jpg",
  },
  {
    id: 2,
    name: "Olive Saree Draping",
    category: "Saree Draping",
    image: "/02_Olive_Green_Orange_Saree_Draping.jpg",
  },
  {
    id: 3,
    name: "Traditional Draping",
    category: "Saree Draping",
    image: "/03_Beige_Purple_Traditional_Saree_Draping.jpg",
  },
  {
    id: 4,
    name: "Purple Border Detail",
    category: "Saree Draping",
    image: "/04_Purple_Border_Saree_Draping_Detail.jpg",
  },
  {
    id: 5,
    name: "Colorful Saree Folding",
    category: "Saree Pleating",
    image: "/05_Colorful_Traditional_Saree_Folding.jpg",
  },
  {
    id: 6,
    name: "Royal Blue Pleats",
    category: "Saree Pleating",
    image: "/06_Royal_Blue_Gold_Saree_Pleats.jpg",
  },
  {
    id: 7,
    name: "Pink Devi Decoration",
    category: "Devi Items",
    image: "/07_Goddess_Saree_Decoration_Pink.jpg",
  },
  {
    id: 8,
    name: "Blue Devi Decoration",
    category: "Devi Items",
    image: "/08_Goddess_Saree_Decoration_Blue.jpg",
  },
  {
    id: 9,
    name: "Maroon Devi Decoration",
    category: "Devi Items",
    image: "/09_Goddess_Saree_Decoration_Maroon.jpg",
  },
  {
    id: 10,
    name: "Brown Hanger Pleats",
    category: "Fluffy Pleats",
    image: "/10_Brown_Gold_Saree_Hanger_Pleats.jpg",
  },
  {
    id: 11,
    name: "Purple Box Folding",
    category: "Saree Pleating",
    image: "/11_Purple_Gold_Saree_Box_Folding.jpg",
  },
  {
    id: 12,
    name: "Pink Gold Pleats",
    category: "Fluffy Pleats",
    image: "/12_Pink_Gold_Saree_Pleats_Detail.jpg",
  },
  {
    id: 13,
    name: "Purple Folding Styles",
    category: "Saree Pleating",
    image: "/13_Purple_Saree_Folding_Styles_Collage.jpg",
  },
  {
    id: 14,
    name: "Emerald Green Pleats",
    category: "Saree Pleating",
    image: "/14_Emerald_Green_Gold_Saree_Box_Pleats.jpg",
  },
  {
    id: 15,
    name: "Cream Gold Pleats",
    category: "Saree Pleating",
    image: "/15_Cream_Brown_Gold_Saree_Pleats.jpg",
  },
  {
    id: 16,
    name: "Saree Rolling",
    category: "Saree Rolling",
    image: "/Rooled.png",
  },
  {
    id: 17,
    name: "Mobile Numerology",
    category: "Mobile Numerology",
    image: "/mobilenumerology.png",
  },
];

const INITIAL_COUNT = 8;
const LOAD_COUNT = 4;

const OurWork = () => {
  const [activeCategory, setActiveCategory] =
    useState<Category>("All");

  const [visibleCount, setVisibleCount] =
    useState(INITIAL_COUNT);

  const filteredGallery =
    activeCategory === "All"
      ? gallery
      : gallery.filter(
          (item) => item.category === activeCategory
        );

  const visibleGallery = filteredGallery.slice(0, visibleCount);

  const handleCategoryChange = (category: Category) => {
    setActiveCategory(category);
    setVisibleCount(INITIAL_COUNT);
  };

  const showMore = () => {
    setVisibleCount((previous) =>
      Math.min(previous + LOAD_COUNT, filteredGallery.length)
    );
  };

  const showLess = () => {
    setVisibleCount(INITIAL_COUNT);
  };

  return (
    <section
      id="work"
      className="relative overflow-hidden bg-[#F9F1E9] px-4 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20"
    >
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-[#ead8c1]/30 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-10 h-72 w-72 rounded-full bg-[#e9c879]/15 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">

        {/* Gallery Heading */}
        <div className="mb-9 text-center sm:mb-12">

          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#ddc5a5] bg-white/80 px-4 py-2">
            <Sparkles size={14} className="text-[#a66c38]" />

            <span className="text-[9px] font-bold uppercase tracking-[2.5px] text-[#85472e] sm:text-[10px]">
              A Glimpse of Our Creations
            </span>
          </div>

          <h2 className="font-serif text-3xl font-medium leading-tight text-[#382015] sm:text-4xl lg:text-5xl">
            Our Work
            <span className="block italic text-[#995323]">
              Gallery
            </span>
          </h2>

          <div className="my-5 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-[#d5ad76]" />
            <Sparkles size={15} className="text-[#a66c38]" />
            <span className="h-px w-10 bg-[#d5ad76]" />
          </div>

          <p className="mx-auto max-w-xl text-xs leading-6 text-[#765b49] sm:text-sm sm:leading-7">
            Every fold tells a story. Explore our beautiful
            saree creations, elegant draping and traditional designs.
          </p>
        </div>

        {/* Category Filters */}
        <div className="mb-10 flex flex-wrap justify-center gap-2 sm:mb-12">

          {categories.map((category) => {
            const isActive = activeCategory === category;

            return (
              <button
                key={category}
                type="button"
                onClick={() => handleCategoryChange(category)}
                aria-pressed={isActive}
                className={`rounded-full border px-3.5 py-2.5 text-[10px] font-bold transition-all duration-300 sm:px-5 sm:text-xs ${
                  isActive
                    ? "border-[#713c29] bg-[#713c29] text-white shadow-md shadow-[#713c29]/20"
                    : "border-[#ddc5a5] bg-white/80 text-[#713c29] hover:border-[#713c29] hover:bg-white"
                }`}
              >
                {category === "All" ? (
                  <span className="inline-flex items-center gap-1.5">
                    <Images size={13} />
                    All Work
                  </span>
                ) : (
                  category
                )}
              </button>
            );
          })}

        </div>

        {/* Gallery Subheading */}
        <div className="mb-5 flex items-center justify-between border-b border-[#ddc5a5] pb-3">

          <div>
            <h3 className="font-serif text-base font-semibold text-[#382015] sm:text-lg">
              {activeCategory === "All"
                ? "Our Beautiful Creations"
                : activeCategory}
            </h3>

            <p className="mt-1 text-[10px] text-[#876b5b] sm:text-xs">
              Showing {visibleGallery.length} of {filteredGallery.length} images
            </p>
          </div>

          {activeCategory !== "All" && (
            <button
              type="button"
              onClick={() => handleCategoryChange("All")}
              className="inline-flex items-center gap-1 text-xs font-bold text-[#995323] transition hover:text-[#650d26]"
            >
              View All
              <ArrowUpRight size={14} />
            </button>
          )}

        </div>

        {/* Gallery Images */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4 lg:gap-6">

          {visibleGallery.map((item) => (
            <article
              key={item.id}
              className="gallery-item group overflow-hidden rounded-2xl border border-[#e8d8c4] bg-white shadow-[0_5px_20px_rgba(87,53,30,0.07)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(87,53,30,0.14)]"
            >
              {/* Image */}
              <div className="relative aspect-[4/5] overflow-hidden bg-[#f3e5dc]">

                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Image Overlay */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#21110d]/65 via-[#21110d]/10 to-transparent p-3 pt-12">
                  <span className="rounded-full border border-white/40 bg-white/90 px-2.5 py-1 text-[9px] font-semibold text-[#713c29]">
                    {item.category}
                  </span>
                </div>

                {/* Image Number */}
                <span className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full border border-white/60 bg-black/20 text-[10px] font-semibold text-white backdrop-blur-sm">
                  {String(item.id).padStart(2, "0")}
                </span>

              </div>

              {/* Image Name */}
              <div className="flex min-h-[54px] items-center justify-center px-2 py-3 text-center sm:min-h-[60px]">
                <h4 className="font-serif text-xs font-semibold text-[#382015] sm:text-sm">
                  {item.name}
                </h4>
              </div>

            </article>
          ))}

        </div>

        {/* View More / Show Less */}
        {filteredGallery.length > INITIAL_COUNT && (
          <div className="mt-10 flex flex-col items-center">

            {visibleCount < filteredGallery.length ? (
              <button
                type="button"
                onClick={showMore}
                className="group inline-flex items-center gap-2 rounded-full border border-[#713c29] bg-[#713c29] px-7 py-3 text-xs font-bold text-white shadow-lg shadow-[#713c29]/15 transition-all duration-300 hover:-translate-y-1 hover:bg-[#85472e] hover:shadow-xl sm:text-sm"
              >
                View More Creations

                <ChevronDown
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-y-1"
                />
              </button>
            ) : (
              <button
                type="button"
                onClick={showLess}
                className="group inline-flex items-center gap-2 rounded-full border border-[#ddc5a5] bg-white/80 px-7 py-3 text-xs font-bold text-[#713c29] transition-all duration-300 hover:-translate-y-1 hover:bg-white sm:text-sm"
              >
                Show Less

                <ChevronUp
                  size={17}
                  className="transition-transform duration-300 group-hover:-translate-y-1"
                />
              </button>
            )}

            <p className="mt-3 text-[10px] text-[#876b5b]">
              {visibleCount < filteredGallery.length
                ? "Discover more of our beautiful work"
                : "You have seen all our creations"}
            </p>

          </div>
        )}

        {/* Bottom Brand Message */}
        <div className="mt-14 text-center sm:mt-16">

          <div className="mx-auto mb-5 h-px max-w-[180px] bg-gradient-to-r from-transparent via-[#c49a67] to-transparent" />

          <h3 className="font-serif text-xl italic text-[#713c29] sm:text-2xl">
            Your Saree, Our Art of Perfection.
          </h3>

          <p className="mt-2 text-[9px] font-semibold uppercase tracking-[3px] text-[#a1846a]">
            KP Saree Studio
          </p>

        </div>

      </div>

      {/* Gallery Animation */}
      <style jsx>{`
        .gallery-item {
          animation: galleryFade 0.5s ease both;
        }

        @keyframes galleryFade {
          from {
            opacity: 0;
            transform: translateY(12px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .gallery-item {
            animation: none;
          }
        }
      `}</style>

    </section>
  );
};

export default OurWork;
