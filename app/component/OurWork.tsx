
"use client";

import React from "react";
import Image, { type StaticImageData } from "next/image";
import { Sparkles, ArrowUpRight } from "lucide-react";

import RoyalBlue from "../../public/RoyalBlue.png";
import pinkfullyPleats from "../../public/pinkfullyPleats.png";
import drapping from "../../public/drapping.png";
import varmahalaksmi from "../../public/varmahalaksmi.png";
import padmasanasingleborder from "../../public/padmasanasingleborder.png";
import padmasanadoubleborder from "../../public/padmasanadoubleborder.png";
import darbar from "../../public/darbar.png";
import maduvanagittistyle from "../../public/maduvanagittistyle.png";
import mobilenumerology from "../../public/mobilenumerology.png";
import Rooled from "../../public/Rooled.png";

type GalleryItem = {
  id: number;
  title: string;
  category: string;
  image: StaticImageData;
};

const gallery: GalleryItem[] = [
  { id: 1, title: "Saree Pre-Pleating", category: "Perfect Pleats", image: RoyalBlue },
  { id: 2, title: "Fluffy Pleats", category: "Beautiful Volume", image: pinkfullyPleats },
  { id: 3, title: "Saree Draping", category: "Graceful Styling", image: drapping },
  { id: 4, title: "Vara Mahalakshmi", category: "Traditional Elegance", image: varmahalaksmi },
  { id: 5, title: "Padmasana Single Border", category: "Traditional Style", image: padmasanasingleborder },
  { id: 6, title: "Padmasana Double Border", category: "Classic Styling", image: padmasanadoubleborder },
  { id: 7, title: "Darbar Style", category: "Royal Collection", image: darbar },
  { id: 8, title: "Maduvana Gitti Style", category: "Wedding Elegance", image: maduvanagittistyle },
  { id: 9, title: "Saree Rolling", category: "Neat Organisation", image: Rooled },
  { id: 10, title: "Mobile Numerology", category: "Personalised Guidance", image: mobilenumerology },
];

const GalleryCard = ({
  item,
  index,
}: {
  item: GalleryItem;
  index: number;
}) => {
  return (
    <article className="gallery-card group">
      <div className="relative h-full w-full overflow-hidden rounded-[18px]">

        <Image
          src={item.image}
          alt={item.title}
          fill
          sizes="(max-width: 640px) 190px, (max-width: 1024px) 240px, 280px"
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#21110d]/85 via-transparent to-transparent" />

        <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border border-white/60 bg-black/20 font-serif text-xs text-white backdrop-blur-sm">
          {String(index + 1).padStart(2, "0")}
        </span>

        <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">

          <p className="mb-1.5 text-[8px] font-bold uppercase tracking-[2px] text-[#e9c879] sm:text-[9px]">
            {item.category}
          </p>

          <div className="flex items-end justify-between gap-2">
            <h3 className="font-serif text-base font-semibold leading-snug text-white sm:text-xl">
              {item.title}
            </h3>

            <span className="mb-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#e9c879] text-[#650d26] transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRight size={15} />
            </span>
          </div>
        </div>
      </div>
    </article>
  );
};

const OurWork = () => {
  const firstRow = [...gallery, ...gallery];
  const secondRow = [...gallery].reverse();
  const reverseRow = [...secondRow, ...secondRow];

  return (
    <section
      id="work"
      className="relative overflow-hidden bg-[#fffaf4] py-12 sm:py-16 lg:py-20"
    >
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-[#ead8c1]/30 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-10 h-72 w-72 rounded-full bg-[#e9c879]/15 blur-3xl" />

      <div className="relative">

        {/* Heading */}
        <div className="mx-auto mb-9 max-w-3xl px-5 text-center sm:mb-12">

          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#ddc5a5] bg-white/80 px-4 py-2">
            <Sparkles size={13} className="text-[#a66c38]" />
            <span className="text-[9px] font-bold uppercase tracking-[2.5px] text-[#85472e]">
              Our Signature Collection
            </span>
          </div>

          <h2 className="font-serif text-3xl font-medium leading-tight text-[#382015] sm:text-5xl">
            A Touch of
            <span className="block italic text-[#995323]">
              Beauty & Tradition
            </span>
          </h2>

          <div className="my-4 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-[#d5ad76]" />
            <Sparkles size={15} className="text-[#a66c38]" />
            <span className="h-px w-10 bg-[#d5ad76]" />
          </div>

          <p className="mx-auto max-w-xl text-xs leading-6 text-[#765b49] sm:text-sm sm:leading-7">
            Every pleat, every fold and every drape reflects our passion
            for creating beautiful saree styles. Take a look at our work.
          </p>
        </div>

        {/* First Row - Right to Left */}
        <div className="gallery-track-wrapper mb-5 sm:mb-7">
          <div className="gallery-track gallery-left">
            {firstRow.map((item, index) => (
              <GalleryCard
                key={`first-${item.id}-${index}`}
                item={item}
                index={item.id}
              />
            ))}
          </div>
        </div>

        {/* Second Row - Left to Right */}
        <div className="gallery-track-wrapper">
          <div className="gallery-track gallery-right">
            {reverseRow.map((item, index) => (
              <GalleryCard
                key={`second-${item.id}-${index}`}
                item={item}
                index={item.id}
              />
            ))}
          </div>
        </div>

        {/* Bottom Brand Message */}
        <div className="mt-10 px-5 text-center sm:mt-14">
          <div className="mx-auto mb-4 h-px max-w-[150px] bg-gradient-to-r from-transparent via-[#c49a67] to-transparent" />

          <h3 className="font-serif text-xl italic text-[#713c29] sm:text-3xl">
            Your Saree, Our Art of Perfection.
          </h3>

          <p className="mt-2 text-[9px] font-semibold uppercase tracking-[3px] text-[#a1846a]">
            KP Saree Studio
          </p>
        </div>
      </div>

      {/* Global Gallery Animation Styles */}
      <style jsx global>{`
        .gallery-track-wrapper {
          width: 100%;
          overflow: hidden;
          -webkit-mask-image: linear-gradient(
            to right,
            transparent,
            black 4%,
            black 96%,
            transparent
          );
          mask-image: linear-gradient(
            to right,
            transparent,
            black 4%,
            black 96%,
            transparent
          );
        }

        .gallery-track {
          display: flex;
          width: max-content;
          gap: 16px;
          will-change: transform;
        }

        .gallery-card {
          position: relative;
          width: 190px;
          height: 250px;
          flex-shrink: 0;
          padding: 4px;
          border: 1px solid #eadbc7;
          border-radius: 22px;
          background: white;
          box-shadow: 0 6px 20px rgba(87, 53, 30, 0.09);
          transition: transform 0.4s ease, box-shadow 0.4s ease;
        }

        .gallery-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 12px 28px rgba(87, 53, 30, 0.16);
        }

        .gallery-left {
          animation: galleryMoveLeft 65s linear infinite;
        }

        .gallery-right {
          animation: galleryMoveRight 65s linear infinite;
        }

        .gallery-track-wrapper:hover .gallery-track {
          animation-play-state: paused;
        }

        @keyframes galleryMoveLeft {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        @keyframes galleryMoveRight {
          from {
            transform: translateX(-50%);
          }
          to {
            transform: translateX(0);
          }
        }

        @media (min-width: 640px) {
          .gallery-track {
            gap: 22px;
          }

          .gallery-card {
            width: 240px;
            height: 310px;
            padding: 5px;
          }
        }

        @media (min-width: 1024px) {
          .gallery-track {
            gap: 28px;
          }

          .gallery-card {
            width: 280px;
            height: 360px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .gallery-track {
            animation: none !important;
            transform: none !important;
          }
        }
      `}</style>
    </section>
  );
};

export default OurWork;
