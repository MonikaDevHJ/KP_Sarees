
"use client";

import Image from "next/image";
import Link from "next/link";
import Marron from "../../public/Marron.png";
import { ArrowUpRight, Sparkles } from "lucide-react";

const LandingPage = () => {
  return (
    <main className="overflow-hidden bg-[#fff4e9]">
      <section
        id="about"
        className="relative px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 md:grid-cols-[1.05fr_0.95fr] md:gap-12 lg:gap-20">

          {/* LEFT CONTENT */}
          <div className="order-1">

            <div className="mb-4 flex items-center gap-2">
              <Sparkles size={14} className="text-[#a66c38]" />
              <p className="text-[10px] font-bold uppercase tracking-[3px] text-[#995323] sm:text-xs">
                Elegance in Every Pleat
              </p>
            </div>

            <h1 className="max-w-xl font-serif text-[38px] font-medium leading-[1.12] text-[#4b211d] sm:text-5xl lg:text-[58px]">
              Perfect Pleats.
              <span className="block italic text-[#a66c38]">
                Beautiful Draping.
              </span>
              <span className="block">
                Timeless Tradition.
              </span>
            </h1>

            <p className="mt-5 max-w-lg text-[13px] leading-6 text-[#795d4b] sm:text-sm sm:leading-7">
              From everyday elegance to grand celebrations, we make
              your saree beautifully pleated, perfectly folded and
              gracefully draped.
            </p>

            {/* Buttons */}
            <div className="mt-6 flex flex-wrap items-center gap-3">

              <a
                href="https://wa.me/919880765274"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#d6a84d] to-[#e8c475] px-5 py-3 text-[11px] font-bold tracking-wide text-[#4a211a] shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:px-7 sm:text-xs"
              >
                Enquire / Book on WhatsApp
                <ArrowUpRight size={14} />
              </a>

              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#995323] px-5 py-3 text-[11px] font-bold tracking-wide text-[#713c29] transition-all duration-300 hover:bg-[#713c29] hover:text-white sm:px-7 sm:text-xs"
              >
                Explore Our Services
                <ArrowUpRight size={14} />
              </Link>

            </div>

            {/* Small Tagline */}
            <div className="mt-7 flex items-center gap-3">
              <span className="h-px w-8 bg-[#c49a67]" />
              <p className="font-serif text-sm italic text-[#995323] sm:text-base">
                Saree Draping Made Easy With Us
              </p>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="relative order-2 mx-auto w-full max-w-[420px] md:order-2">

            <div className="absolute -inset-2 rounded-t-[180px] rounded-b-3xl border border-[#c9a16e]/70 sm:-inset-3" />

            <div className="relative aspect-[4/5] overflow-hidden rounded-t-[170px] rounded-b-3xl border-[5px] border-[#fffaf4] shadow-xl">
              <Image
                src={Marron}
                alt="Beautiful traditional saree styling by KP Saree Studio"
                fill
                priority
                sizes="(max-width: 768px) 85vw, 420px"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>

            {/* Small Image Label */}
            <div className="absolute bottom-5 left-3 right-3 rounded-xl border border-white/40 bg-[#4b211d]/75 px-4 py-3 text-center text-white backdrop-blur-sm sm:bottom-7">
              <p className="font-serif text-lg italic sm:text-xl">
                Beauty in Every Drape
              </p>
              <p className="mt-1 text-[9px] tracking-[2px] text-[#f3d9b9]">
                KP SAREE STUDIO
              </p>
            </div>

          </div>
        </div>
      </section>
    </main>
  );
};

export default LandingPage;
