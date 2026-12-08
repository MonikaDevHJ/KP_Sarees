
"use client";

import React, { useState } from "react";
import Image, { type StaticImageData } from "next/image";
import { usePathname } from "next/navigation";
import RoyalBlue from "../../public/RoyalBlue.png";
import pinkfullyPleats from "../../public/pinkfullyPleats.png"
import drapping from "../../public/drapping.png"
import varmahalaksmi from "../../public/varmahalaksmi.png"
import padmasanasingleborder from "../../public/padmasanasingleborder.png"
import padmasanadoubleborder from "../../public/padmasanadoubleborder.png"
import darbar from "../../public/darbar.png"
import maduvanagittistyle from "../../public/maduvanagittistyle.png"
import sareerolling from "../../public/sareerolling.png"
import mobilenumerology from "../../public/mobilenumerology.png"
import {
  Sparkles,
  Layers3,
  Wind,
  Flower2,
  Crown,
  ScrollText,
  Smartphone,
  CheckCircle2,
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

type ServiceStyle = {
  name: string;
  description: string;
  image: string | StaticImageData;
};

type Service = {
  number: string;
  title: string;
  description: string;
  icon: React.ElementType;
  tag: string;
  image: string | StaticImageData;
  options?: string[];
  styles?: ServiceStyle[];
  special?: boolean;
};

const services: Service[] = [
  {
    number: "01",
    title: "Saree Pre-Pleating & Box Folding",
    description:
      "Perfectly aligned pleats with a neat, elegant finish. Enjoy quick, effortless draping and beautifully organised sarees.",
    icon: Layers3,
    tag: "Perfectly Pleated",
    image: RoyalBlue,
  },
  {
    number: "02",
    title: "Fluffy Pleats",
    description:
      "Add beautiful volume and graceful fullness to your saree with our specially crafted fluffy pleats.",
    icon: Wind,
    tag: "Beautiful Volume",
    image: pinkfullyPleats,
    options: [
      "Fluffy Pleats – Hanger Folding",
      "Fluffy Pleats – Box Folding",
    ],
  },
  {
    number: "03",
    title: "Saree Draping",
    description:
      "Look effortlessly elegant on every occasion with professionally styled saree draping, tailored to your look and preference.",
    icon: Flower2,
    tag: "Graceful Styling",
    image: drapping,
  },
  {
    number: "04",
    title: "Vara Mahalakshmi Draping",
    description:
      "Celebrate tradition with beautiful and graceful Vara Mahalakshmi saree draping. Choose from our signature traditional styles.",
    icon: Crown,
    tag: "Traditional Elegance",
    image: varmahalaksmi,
    special: true,
    styles: [
      {
        name: "Temple Style",
        description: "Divine traditional elegance.",
        image: varmahalaksmi,
      },
      {
        name: "Padmasana – Single Border",
        description: "Classic and graceful.",
        image: padmasanasingleborder,
      },
      {
        name: "Padmasana – Double Border",
        description: "Rich and majestic finish.",
        image: padmasanadoubleborder,
      },
      {
        name: "Darbar Style",
        description: "Grand and regal appearance.",
        image: darbar,
      },
      {
        name: "Maduvana Gitti Style",
        description: "",
        image: maduvanagittistyle,
      },
    ],
  },
  {
    number: "05",
    title: "Saree Rolling",
    description:
      "Keep your sarees neat, organised and easy to store with our careful saree rolling service. Enjoy a beautiful traditional presentation.",
    icon: ScrollText,
    tag: "Neat Organisation",
    image: sareerolling,
  },
  {
    number: "06",
    title: "Mobile Numerology & Name Correction",
    description:
      "Get personalised mobile number numerology guidance and name analysis. Assistance with selecting a mobile number or refining a name based on numerology preferences.",
    icon: Smartphone,
    tag: "Personalised Guidance",
    image:mobilenumerology,
  },
];

const Services = () => {
  const [showAll, setShowAll] = useState(false);
  const pathname = usePathname();

  // Show all services when opened from the Services navigation link.
  const isServicesPage = pathname === "/services";

  const visibleServices =
    showAll || isServicesPage ? services : services.slice(0, 3);

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[#f8f0e5] px-5 py-20 sm:px-8 lg:px-12 lg:py-28"
    >
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -right-40 top-0 h-96 w-96 rounded-full border border-[#d9bd96]/40" />

      <div className="pointer-events-none absolute -right-28 top-12 h-72 w-72 rounded-full border border-[#d9bd96]/40" />

      <div className="pointer-events-none absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-[#e9d7bd]/40 blur-3xl" />

      <Sparkles
        className="pointer-events-none absolute left-12 top-20 text-[#bd9461]/40"
        size={35}
        strokeWidth={1}
      />

      <div className="relative mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-[#a66c38]" />

            <span className="text-xs font-bold uppercase tracking-[4px] text-[#85472e]">
              What We Offer
            </span>

            <span className="h-px w-10 bg-[#a66c38]" />
          </div>

          <h2 className="font-serif text-4xl font-bold leading-tight text-[#39251b] sm:text-5xl lg:text-6xl">
            Our Services
            <span className="mt-2 block italic text-[#a66c38]">
              Designed with Elegance.
            </span>
          </h2>

          <div className="my-6 flex items-center justify-center gap-3">
            <div className="h-[2px] w-12 bg-[#b07843]" />

            <Flower2
              size={20}
              className="text-[#a66c38]"
              strokeWidth={1.3}
            />

            <div className="h-[2px] w-12 bg-[#b07843]" />
          </div>

          <p className="mx-auto max-w-2xl text-sm font-medium leading-8 text-[#594438] sm:text-base">
            Every saree deserves a perfect finish! From flawless
            pleats to traditional draping and personalised
            numerology services, we bring care and attention
            to every detail.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {visibleServices.map((service) => {
            const Icon = service.icon;

            return (
              <article
                key={service.number}
                className={`group relative flex flex-col overflow-hidden rounded-2xl border bg-[#fffdf9] shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-xl ${
                  service.special
                    ? "border-[#bd9461] ring-1 ring-[#bd9461]/30"
                    : "border-[#e5d2b8]"
                }`}
              >
                {/* Top Decorative Line */}
                <div className="absolute left-0 top-0 z-10 h-1 w-full bg-gradient-to-r from-[#713c29] via-[#d2a66f] to-[#713c29]" />

                {/* Main Service Image */}
                <div className="relative h-56 w-full overflow-hidden sm:h-60">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/35 to-transparent" />

                  <span className="absolute bottom-4 left-5 rounded-full border border-white/60 bg-white/90 px-4 py-2 text-[10px] font-bold uppercase tracking-[2px] text-[#713c29]">
                    {service.tag}
                  </span>

                  <span className="absolute right-5 top-5 font-serif text-4xl font-bold text-white drop-shadow-md">
                    {service.number}
                  </span>
                </div>

                {/* Card Content */}
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#f3e6d4] text-[#85472e] transition-all duration-300 group-hover:bg-[#713c29] group-hover:text-white">
                    <Icon size={24} strokeWidth={1.6} />
                  </div>

                  <h3 className="mb-3 font-serif text-xl font-bold leading-snug text-[#39251b] sm:text-2xl">
                    {service.title}
                  </h3>

                  <p className="text-sm leading-7 text-[#695346]">
                    {service.description}
                  </p>

                  {/* Fluffy Pleats Options */}
                  {service.options && (
                    <div className="mt-5 border-t border-[#eadbc7] pt-4">
                      <p className="mb-4 text-xs font-bold uppercase tracking-wider text-[#85472e]">
                        Available Options
                      </p>

                      <div className="space-y-3">
                        {service.options.map((option) => (
                          <div
                            key={option}
                            className="flex items-center gap-2 text-xs font-semibold text-[#594438]"
                          >
                            <CheckCircle2
                              size={15}
                              className="shrink-0 text-[#a66c38]"
                            />
                            {option}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Vara Mahalakshmi Styles */}
                  {service.styles && (
                    <div className="mt-5 border-t border-[#eadbc7] pt-4">
                      <p className="mb-4 text-xs font-bold uppercase tracking-wider text-[#85472e]">
                        Signature Traditional Styles
                      </p>

                      <div className="space-y-4">
                        {service.styles.map((style) => (
                          <div
                            key={style.name}
                            className="flex items-center gap-3"
                          >
                            <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg border border-[#e5d2b8]">
                              <Image
                                src={style.image}
                                alt={style.name}
                                fill
                                sizes="56px"
                                className="object-cover transition-transform duration-500 hover:scale-110"
                              />
                            </div>

                            <div>
                              <p className="text-xs font-bold text-[#493025]">
                                {style.name}
                              </p>

                              {style.description && (
                                <p className="mt-1 text-xs leading-5 text-[#806b5d]">
                                  {style.description}
                                </p>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Card Footer */}
                  <div className="mt-auto mt-6 flex items-center justify-between border-t border-[#eadbc7] pt-5">
                    <span className="text-xs font-semibold text-[#85472e]">
                      KP Sarees
                    </span>

                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f3e6d4] text-[#85472e] transition-all duration-300 group-hover:bg-[#713c29] group-hover:text-white">
                      <ArrowUpRight size={17} />
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* View More / View Less Button */}
        {!isServicesPage && (
          <div className="mt-12 flex justify-center">
            <button
              onClick={() => setShowAll(!showAll)}
              className="group inline-flex items-center gap-3 rounded-full border border-[#a66c38] bg-[#713c29] px-8 py-4 text-sm font-bold tracking-wide text-white shadow-lg shadow-[#713c29]/20 transition-all duration-300 hover:-translate-y-1 hover:bg-[#85472e] hover:shadow-xl"
            >
              {showAll ? "View Less Services" : "View More Services"}

              {showAll ? (
                <ChevronUp
                  size={19}
                  className="transition-transform group-hover:-translate-y-1"
                />
              ) : (
                <ChevronDown
                  size={19}
                  className="transition-transform group-hover:translate-y-1"
                />
              )}
            </button>
          </div>
        )}

        {/* Bottom Brand Message */}
        {isServicesPage && (
          <div className="mt-16 rounded-2xl bg-[#713c29] px-6 py-10 text-center shadow-lg sm:px-10">
            <Flower2
              className="mx-auto mb-4 text-[#e7c38e]"
              size={30}
              strokeWidth={1.3}
            />

            <h3 className="font-serif text-2xl font-bold text-white sm:text-3xl">
              Every Detail Matters. Every Drape Tells a Story.
            </h3>

            <p className="mt-3 text-sm text-[#f0ddc6]">
              Bringing tradition, beauty and elegance together with KP Sarees.
            </p>

            <div className="mx-auto mt-5 h-[2px] w-20 bg-[#d5ad76]" />
          </div>
        )}
      </div>
    </section>
  );
};

export default Services;
