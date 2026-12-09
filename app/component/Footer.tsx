
"use client";

import React from "react";
import Link from "next/link";
import {
  Phone,
  MapPin,
  MessageCircle,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

import { FaInstagram } from "react-icons/fa";

const Footer = () => {
  const phoneNumber = "919880765274";

  const whatsappUrl = `https://wa.me/${phoneNumber}`;

  const instagramUrl =
    "https://www.instagram.com/sareeboxfolding_vijaynagar?jplx=MThlMzEyNGtpdWJtZw==";

  const address =
    "Flat No. 301, XGGH+F4P, Amarajyothi Nagar, Nagarbhavi, Bengaluru, Karnataka 560079";

  const services = [
    "Saree Pre-Pleating & Box Folding",
    "Fluffy Pleats",
    "Saree Draping",
    "Vara Mahalakshmi Draping",
    "Saree Rolling",
    "Mobile Numerology",
  ];

  const quickLinks = [
    { name: "Home", href: "#home" },
    { name: "About Us", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Our Work", href: "#work" },
    { name: "Contact Us", href: "#contact" },
  ];

  return (
    <footer className="bg-[#650D26] text-[#FFF8ED]">
      <div className="mx-auto max-w-7xl px-6 pb-10 pt-16 md:px-10 lg:px-8">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">

          {/* Brand */}
          <div>
            <h2 className="text-3xl font-serif font-bold tracking-wide text-[#E9C879]">
              KP Saree Studio
            </h2>

            <p className="mt-2 text-xs uppercase tracking-[3px] text-[#D9AD55]">
              Elegance in Every Pleat
            </p>

            <p className="mt-6 max-w-xs text-sm leading-7 text-[#F5E5D5]">
              Bringing beauty, grace and perfection to every saree.
              Experience professional saree pre-pleating, draping and
              traditional styling with us.
            </p>

            {/* Social Media */}
            <div className="mt-6 flex items-center gap-3">

              {/* Instagram */}
              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit KP Saree Studio on Instagram"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D9AD55]/50 text-[#E9C879] transition hover:bg-[#D9AD55] hover:text-[#650D26]"
              >
                <FaInstagram size={19} />
              </a>

              {/* WhatsApp */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with us on WhatsApp"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D9AD55]/50 text-[#E9C879] transition hover:bg-[#D9AD55] hover:text-[#650D26]"
              >
                <MessageCircle size={19} />
              </a>
            </div>

            <p className="mt-3 text-xs text-[#E9C879]/80">
              Follow us on Instagram
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-6 text-lg font-semibold text-[#E9C879]">
              Quick Links
            </h3>

            <ul className="space-y-4 text-sm text-[#F5E5D5]">
              {quickLinks.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-2 transition hover:translate-x-1 hover:text-[#E9C879]"
                  >
                    <ArrowUpRight size={14} />
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-6 text-lg font-semibold text-[#E9C879]">
              Our Services
            </h3>

            <ul className="space-y-4 text-sm text-[#F5E5D5]">
              {services.map((service) => (
                <li key={service} className="flex items-start gap-2">
                  <Sparkles
                    size={14}
                    className="mt-1 shrink-0 text-[#D9AD55]"
                  />
                  <span>{service}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-6 text-lg font-semibold text-[#E9C879]">
              Get In Touch
            </h3>

            <div className="space-y-5 text-sm text-[#F5E5D5]">

              {/* Phone */}
              <a
                href={`tel:+${phoneNumber}`}
                className="flex items-start gap-3 transition hover:text-[#E9C879]"
              >
                <Phone
                  size={18}
                  className="mt-1 shrink-0 text-[#D9AD55]"
                />

                <span>
                  <span className="block font-medium text-white">
                    Call Us
                  </span>
                  +91 98807 65274
                </span>
              </a>

              {/* Address */}
              <div className="flex items-start gap-3">
                <MapPin
                  size={19}
                  className="mt-1 shrink-0 text-[#D9AD55]"
                />

                <span>
                  <span className="mb-1 block font-medium text-white">
                    Visit Our Studio
                  </span>
                  {address}
                </span>
              </div>

              {/* WhatsApp Button */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#D9AD55] px-5 py-3 font-semibold text-[#650D26] transition hover:bg-[#E9C879]"
              >
                <MessageCircle size={17} />
                Enquire on WhatsApp
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </div>

        {/* Decorative Divider */}
        <div className="my-12 flex items-center gap-4">
          <div className="h-px flex-1 bg-[#D9AD55]/40" />

          <Sparkles size={18} className="text-[#E9C879]" />

          <div className="h-px flex-1 bg-[#D9AD55]/40" />
        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
          <p className="text-sm text-[#F5E5D5]/80">
            © 2026 KP Saree Studio. All rights reserved.
          </p>

          <p className="font-serif text-base italic text-[#E9C879]">
            Your Saree, Our Perfect Finish!
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
