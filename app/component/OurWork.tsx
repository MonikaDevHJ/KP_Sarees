
"use client";

import React from "react";
import Image from "next/image";
import { Sparkles } from "lucide-react";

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

const gallery = [
  {
    id: 1,
    title: "Saree Pre-Pleating",
    image: RoyalBlue,
  },
  {
    id: 2,
    title: "Fluffy Pleats",
    image: pinkfullyPleats,
  },
  {
    id: 3,
    title: "Saree Draping",
    image: drapping,
  },
  {
    id: 4,
    title: "Vara Mahalakshmi Draping",
    image: varmahalaksmi,
  },
  {
    id: 5,
    title: "Padmasana - Single Border",
    image: padmasanasingleborder,
  },
  {
    id: 6,
    title: "Padmasana - Double Border",
    image: padmasanadoubleborder,
  },
  {
    id: 7,
    title: "Darbar Style",
    image: darbar,
  },
  {
    id: 8,
    title: "Maduvana Gitti Style",
    image: maduvanagittistyle,
  },
  {
    id: 9,
    title: "Saree Rolling",
    image: Rooled,
  },
  {
    id: 10,
    title: "Mobile Numerology",
    image: mobilenumerology,
  },
];

const OurWork = () => {
  const firstRow = [...gallery, ...gallery];
  const secondRow = [...gallery].reverse();
  const reverseRow = [...secondRow, ...secondRow];

  return (
    <section
      id="work"
      className="overflow-hidden bg-[#fffaf4] py-20 sm:py-24"
    >
      {/* Heading */}
      <div className="mb-12 px-5 text-center">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[4px] text-[#a66c38]">
          A Little Glimpse of Our Work
        </p>

        <h2 className="font-serif text-4xl font-semibold text-[#382015] sm:text-5xl">
          Our Beautiful Creations
        </h2>

        <div className="mt-5 flex items-center justify-center gap-3">
          <span className="h-px w-12 bg-[#d5ad76]" />
          <Sparkles size={17} className="text-[#a66c38]" />
          <span className="h-px w-12 bg-[#d5ad76]" />
        </div>

        <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#765b49] sm:text-base">
          A collection of beautiful saree draping styles and perfectly
          crafted pleats. Every detail reflects our love for tradition.
        </p>
      </div>

      {/* First Row - Right to Left */}
      <div className="gallery-track-wrapper mb-7">
        <div className="gallery-track gallery-left">
          {firstRow.map((item, index) => (
            <div
              key={`left-${item.id}-${index}`}
              className="gallery-card group"
            >
              <div className="relative h-full w-full overflow-hidden rounded-2xl">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 220px, 260px"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />

                <h3 className="absolute bottom-5 left-4 right-4 font-serif text-xl font-semibold text-white">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Second Row - Left to Right */}
      <div className="gallery-track-wrapper">
        <div className="gallery-track gallery-right">
          {reverseRow.map((item, index) => (
            <div
              key={`right-${item.id}-${index}`}
              className="gallery-card group"
            >
              <div className="relative h-full w-full overflow-hidden rounded-2xl">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 220px, 260px"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />

                <h3 className="absolute bottom-5 left-4 right-4 font-serif text-xl font-semibold text-white">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Text */}
      <div className="mt-14 px-5 text-center">
        <p className="font-serif text-2xl italic text-[#85472e] sm:text-3xl">
          Every Saree Deserves a Beautiful Drape.
        </p>
      </div>

      {/* Animation Styles */}
      <style jsx>{`
        .gallery-track-wrapper {
          width: 100%;
          overflow: hidden;
        }

        .gallery-track {
          display: flex;
          width: max-content;
          gap: 24px;
        }

        .gallery-card {
          position: relative;
          width: 220px;
          height: 290px;
          flex-shrink: 0;
          overflow: hidden;
          border-radius: 18px;
          background: #f1e3d3;
          padding: 5px;
          border: 1px solid #e8d8c4;
        }

        .gallery-left {
          animation: moveLeft 60s linear infinite;
        }

        .gallery-right {
          animation: moveRight 60s linear infinite;
        }

        .gallery-track-wrapper:hover .gallery-track {
          animation-play-state: paused;
        }

        @keyframes moveLeft {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        @keyframes moveRight {
          from {
            transform: translateX(-50%);
          }
          to {
            transform: translateX(0);
          }
        }

        @media (min-width: 768px) {
          .gallery-card {
            width: 260px;
            height: 340px;
          }

          .gallery-track {
            gap: 30px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .gallery-track {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
};

export default OurWork;
