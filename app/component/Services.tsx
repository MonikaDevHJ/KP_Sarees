
"use client";

import React, { useState } from "react";
import Image, { type StaticImageData } from "next/image";
import { usePathname } from "next/navigation";

import RoyalBlue from "../../public/RoyalBlue.png";
import pinkfullyPleats from "../../public/pinkfullyPleats.png";
import drapping from "../../public/drapping.png";
import varmahalaksmi from "../../public/varmahalaksmi.png";
import padmasanasingleborder from "../../public/padmasanasingleborder.png";
import padmasanadoubleborder from "../../public/padmasanadoubleborder.png";
import darbar from "../../public/darbar.png";
import maduvanagittistyle from "../../public/maduvanagittistyle.png";
import sareerolling from "../../public/sareerolling.png";
import mobilenumerology from "../../public/mobilenumerology.png";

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
    image: mobilenumerology,
  },
];

const Services = () => {
  const [showAll, setShowAll] = useState(false);
  const pathname = usePathname();

  const isServicesPage = pathname === "/services";

  const visibleServices =
    showAll || isServicesPage ? services : services.slice(0, 3);

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[#fffaf4] px-5 py-20 sm:px-8 lg:px-12 lg:py-28"
    >
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -right-40 -top-20 h-[420px] w-[420px] rounded-full bg-[#ead9c2]/40 blur-3xl" />

      <div className="pointer-events-none absolute -left-40 bottom-0 h-[400px] w-[400px] rounded-full bg-[#f1e4d2]/60 blur-3xl" />

      <div className="pointer-events-none absolute right-10 top-32 h-64 w-64 rounded-full border border-[#d9bd96]/40" />

      <div className="pointer-events-none absolute right-20 top-44 h-44 w-44 rounded-full border border-[#d9bd96]/40" />

      <Sparkles
        className="pointer-events-none absolute left-10 top-24 text-[#bd9461]/40"
        size={34}
        strokeWidth={1.2}
      />

      <Flower2
        className="pointer-events-none absolute bottom-20 right-10 text-[#bd9461]/30"
        size={42}
        strokeWidth={1}
      />

      <div className="relative mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mx-auto mb-16 max-w-3xl text-center">

          <div className="mb-5 inline-flex items-center gap-3 rounded-full border border-[#ddc5a5] bg-white/80 px-5 py-2.5 shadow-sm">
            <Sparkles size={15} className="text-[#a66c38]" />

            <span className="text-xs font-bold uppercase tracking-[3px] text-[#85472e]">
              What We Offer
            </span>

            <Sparkles size={15} className="text-[#a66c38]" />
          </div>

          <h2 className="font-serif text-4xl font-bold leading-tight text-[#382015] sm:text-5xl lg:text-6xl">
            Our Services

            <span className="mt-2 block italic text-[#995323]">
              Designed with Elegance.
            </span>
          </h2>

          <div className="my-7 flex items-center justify-center gap-3">
            <div className="h-[2px] w-14 bg-[#b07843]" />

            <Flower2
              size={22}
              className="text-[#a66c38]"
              strokeWidth={1.3}
            />

            <div className="h-[2px] w-14 bg-[#b07843]" />
          </div>

          <p className="mx-auto max-w-2xl text-sm font-medium leading-8 text-[#594438] sm:text-base">
            Every saree deserves a perfect finish! From flawless pleats
            to traditional draping and personalised numerology services,
            we bring care, creativity and attention to every detail.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid items-stretch gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-9">

          {visibleServices.map((service) => {
            const Icon = service.icon;

            return (
              <article
                key={service.number}
                className={`group relative flex flex-col overflow-hidden rounded-[26px] border bg-white shadow-[0_10px_35px_rgba(87,53,30,0.07)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_45px_rgba(87,53,30,0.14)] ${
                  service.special
                    ? "border-[#bd9461] ring-2 ring-[#bd9461]/20"
                    : "border-[#e8d8c4]"
                }`}
              >

                {/* Top Gold Line */}
                <div className="absolute left-0 top-0 z-10 h-1.5 w-full bg-gradient-to-r from-[#713c29] via-[#e0bb82] to-[#713c29]" />

                {/* Service Image */}
                <div className="relative h-60 w-full overflow-hidden sm:h-64">

                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#29150d]/60 via-transparent to-transparent" />

                  {/* Service Tag */}
                  <span className="absolute bottom-5 left-5 rounded-full border border-white/70 bg-[#fffaf4]/95 px-4 py-2 text-[10px] font-bold uppercase tracking-[2px] text-[#713c29] shadow-md">
                    {service.tag}
                  </span>

                  {/* Service Number */}
                  <span className="absolute right-5 top-6 font-serif text-4xl font-bold text-white drop-shadow-lg">
                    {service.number}
                  </span>

                  {/* Special Badge */}
                  {service.special && (
                    <span className="absolute left-5 top-5 flex items-center gap-1.5 rounded-full bg-[#713c29] px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-[#f7dfb6]">
                      <Crown size={13} />
                      Special Service
                    </span>
                  )}
                </div>

                {/* Card Content */}
                <div className="flex flex-1 flex-col p-6 sm:p-7">

                  {/* Service Icon */}
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-[#e5d0b3] bg-[#f8efe3] text-[#85472e] transition-all duration-300 group-hover:border-[#713c29] group-hover:bg-[#713c29] group-hover:text-[#fffaf4]">
                    <Icon size={24} strokeWidth={1.6} />
                  </div>

                  {/* Title */}
                  <h3 className="mb-3 font-serif text-xl font-bold leading-snug text-[#382015] sm:text-2xl">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm leading-7 text-[#695346]">
                    {service.description}
                  </p>

                  {/* Fluffy Pleats Options */}
                  {service.options && (
                    <div className="mt-6 rounded-2xl border border-[#eadbc7] bg-[#fffaf4] p-4">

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
                              size={16}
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
                    <div className="mt-6 rounded-2xl border border-[#eadbc7] bg-[#fffaf4] p-4">

                      <p className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#85472e]">
                        <Crown size={15} />
                        Signature Traditional Styles
                      </p>

                      <div className="space-y-4">
                        {service.styles.map((style) => (
                          <div
                            key={style.name}
                            className="flex items-center gap-3"
                          >
                            <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-[#ddc5a5] shadow-sm">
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
                  <div className="mt-auto flex items-center justify-between border-t border-[#eadbc7] pt-5 mt-6">

                    <div>
                      <p className="font-serif text-sm font-bold text-[#713c29]">
                        KP Saree Studio
                      </p>

                      <p className="mt-1 text-[10px] tracking-wider text-[#a1846a]">
                        BEAUTY • TRADITION
                      </p>
                    </div>

                    <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#ddc5a5] bg-[#f8efe3] text-[#85472e] transition-all duration-300 group-hover:border-[#713c29] group-hover:bg-[#713c29] group-hover:text-white">
                      <ArrowUpRight size={19} />
                    </div>
                  </div>

                </div>
              </article>
            );
          })}

        </div>

        {/* View More / View Less */}
        {!isServicesPage && (
          <div className="mt-14 flex justify-center">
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
          <div className="relative mt-20 overflow-hidden rounded-[28px] border border-[#a77b50] bg-gradient-to-br from-[#713c29] via-[#85472e] to-[#593322] px-6 py-12 text-center shadow-xl sm:px-10">

            {/* Decorative Circles */}
            <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full border border-[#e9c894]/20" />

            <div className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full border border-[#e9c894]/20" />

            <div className="relative">
              <Flower2
                className="mx-auto mb-5 text-[#e7c38e]"
                size={34}
                strokeWidth={1.3}
              />

              <h3 className="font-serif text-2xl font-bold leading-snug text-[#fffaf4] sm:text-3xl lg:text-4xl">
                Every Detail Matters.
                <span className="mt-2 block italic text-[#f0d2a3]">
                  Every Drape Tells a Story.
                </span>
              </h3>

              <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#f0ddc6]">
                Bringing tradition, beauty and elegance together
                with KP Saree Studio.
              </p>

              <div className="mx-auto mt-7 flex items-center justify-center gap-3">
                <div className="h-px w-12 bg-[#d5ad76]" />
                <Sparkles size={17} className="text-[#e7c38e]" />
                <div className="h-px w-12 bg-[#d5ad76]" />
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};

export default Services;
