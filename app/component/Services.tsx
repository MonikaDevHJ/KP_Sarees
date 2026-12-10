
"use client";

import React from "react";
import Image from "next/image";

import RoyalBlue from "../../public/RoyalBlue.png";
import pinkfullyPleats from "../../public/pinkfullyPleats.png";
import drapping from "../../public/drapping.png";
import varmahalaksmi from "../../public/varmahalaksmi.png";
import Rooled from "../../public/Rooled.png";
import mobilenumerology from "../../public/mobilenumerology.png";

import {
  Flower2,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

const services = [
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
    title: "Vara Mahalakshmi",
    image: varmahalaksmi,
  },
  {
    id: 5,
    title: "Saree Rolling",
    image: Rooled,
  },
  {
    id: 6,
    title: "Mobile Numerology",
    image: mobilenumerology,
  },
];

const benefits = [
  {
    id: 1,
    icon: Flower2,
    title: "Neat & Elegant Finish",
    description: "Careful finishing in every fold",
  },
  {
    id: 2,
    icon: ShieldCheck,
    title: "Fabric Safe & Secure",
    description: "Handled with thoughtful care",
  },
  {
    id: 3,
    icon: Sparkles,
    title: "Time-Saving & Hassle-Free",
    description: "Ready for your special moments",
  },
];

const Services = () => {
  return (
    <section
      id="services"
      className="overflow-hidden bg-[#f7e0d2] px-4 py-10 sm:px-8 sm:py-14 lg:px-12 lg:py-16"
    >
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mb-8 text-center sm:mb-10">
          <p className="mb-2 text-[9px] font-bold uppercase tracking-[3px] text-[#a66c38] sm:text-[10px] sm:tracking-[4px]">
            Thoughtful Care for Every Saree
          </p>

          <h2 className="font-serif text-3xl font-medium text-[#650d26] sm:text-4xl lg:text-[42px]">
            Explore Our Services
          </h2>
        </div>

        {/* Services Gallery */}
        <div className="grid grid-cols-3 gap-x-3 gap-y-7 sm:gap-x-6 sm:gap-y-9 lg:grid-cols-6 lg:gap-8">

          {services.map((service) => (
            <div
              key={service.id}
              className="group flex flex-col items-center text-center"
            >
              {/* Circular Image */}
              <div className="relative h-[86px] w-[86px] overflow-hidden rounded-full border-[3px] border-white shadow-[0_5px_18px_rgba(101,13,38,0.12)] transition-all duration-500 group-hover:-translate-y-1 group-hover:shadow-lg sm:h-[112px] sm:w-[112px] lg:h-[124px] lg:w-[124px]">

                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  sizes="(max-width: 640px) 86px, (max-width: 1024px) 112px, 124px"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />

              </div>

              {/* Service Name */}
              <h3 className="mt-3 max-w-[115px] font-serif text-[11px] font-semibold leading-5 text-[#650d26] sm:mt-4 sm:max-w-[150px] sm:text-sm lg:text-[15px]">
                {service.title}
              </h3>
            </div>
          ))}

        </div>

        {/* Bottom Benefits */}
        <div className="mt-9 border-t border-[#d9bfae] pt-5 sm:mt-12 sm:pt-7">

          <div className="grid grid-cols-1 divide-y divide-[#d9bfae] md:grid-cols-3 md:divide-x md:divide-y-0">

            {benefits.map((benefit) => {
              const Icon = benefit.icon;

              return (
                <div
                  key={benefit.id}
                  className="flex items-center gap-4 px-4 py-3 md:justify-center md:px-3 md:py-2 lg:gap-5"
                >
                  {/* Icon */}
                  <div className="flex shrink-0 items-center justify-center text-[#995323]">
                    <Icon size={21} strokeWidth={1.5} />
                  </div>

                  {/* Text */}
                  <div>
                    <h3 className="font-serif text-[14px] font-semibold text-[#650d26] sm:text-base">
                      {benefit.title}
                    </h3>

                    <p className="mt-1 text-[10px] text-[#876b5b] sm:text-xs">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              );
            })}

          </div>
        </div>

      </div>
    </section>
  );
};

export default Services;
