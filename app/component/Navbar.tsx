
"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import kp_logo from "../../public/kp_logo.png";

import {
  Phone,
  MapPin,
  MessageCircle,
  Menu,
  X,
  ArrowUpRight,
} from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const phoneNumber = "919880765274";

  const directionsUrl =
    "https://www.google.com/maps/dir/13.0408417,77.5499009/kp+saree+pre+pleating+and+Box+folding,+flat+no+301,+XGGH%2BF4P,+Govindaraja+Nagar+Ward,+Amarajyothi+Nagar,+Nagarbhavi,+Bengaluru,+Karnataka+560079/@13.0435793,77.5515137,14.81z/data=!4m8!4m7!1m0!1m5!1m1!1s0x3bae3f04dcd7a85f:0x13bb56dbc9c64231!2m2!1d77.5278125!2d12.9761875?entry=ttu";

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/#about" },
    { name: "Services", href: "/services" },
    { name: "Our Work", href: "/#gallery" },
    { name: "Contact Us", href: "/contact" },
  ];

  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-[#D9AD55]/30 bg-[#650D26] text-white shadow-lg shadow-[#3d0716]/15">

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 sm:px-8 lg:px-10">

        {/* Logo and Brand */}
        <Link
          href="/"
          onClick={closeMenu}
          className="group flex shrink-0 items-center gap-3"
        >
          <div className="relative h-12 w-12 overflow-hidden rounded-full border-2 border-[#D9AD55] shadow-md transition duration-300 group-hover:scale-105 sm:h-14 sm:w-14">
            <Image
              src={kp_logo}
              alt="KP Saree Studio Logo"
              fill
              priority
              sizes="56px"
              className="object-cover"
            />
          </div>

          <div>
            <h1 className="font-serif text-xl font-bold tracking-wide text-[#FFF8ED] sm:text-2xl">
              KP Saree Studio
            </h1>

            <p className="mt-1 text-[8px] font-bold uppercase tracking-[1.8px] text-[#E9C879] sm:text-[10px]">
              Pre-Pleating & Box Folding
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-6 xl:gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="group relative whitespace-nowrap py-2 text-[13px] font-semibold tracking-wide text-[#F8E9DC] transition duration-300 hover:text-[#E9C879]"
            >
              {link.name}

              <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#D9AD55] transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </div>

        {/* Desktop Contact Buttons */}
        <div className="hidden items-center gap-2 lg:flex">

          {/* Call */}
          <a
            href="tel:+919880765274"
            title="Call KP Saree Studio"
            aria-label="Call KP Saree Studio"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D9AD55]/50 bg-white/5 text-[#E9C879] transition-all duration-300 hover:-translate-y-1 hover:bg-[#D9AD55] hover:text-[#650D26]"
          >
            <Phone size={18} />
          </a>

          {/* Location */}
          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            title="Find our location"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D9AD55]/50 bg-white/5 text-[#E9C879] transition-all duration-300 hover:-translate-y-1 hover:bg-[#D9AD55] hover:text-[#650D26]"
          >
            <MapPin size={18} />
          </a>

          {/* WhatsApp */}
          <a
            href={`https://wa.me/${phoneNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group ml-1 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#D9AD55] to-[#E9C879] px-5 py-3 text-xs font-bold text-[#531020] shadow-md shadow-black/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
          >
            <MessageCircle size={17} />
            WhatsApp
            <ArrowUpRight
              size={15}
              className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>
        </div>

        {/* Mobile Phone and Menu ONLY */}
        <div className="flex items-center gap-2 md:hidden">

          {/* Phone Button */}
          <a
            href="tel:+919880765274"
            aria-label="Call KP Saree Studio"
            title="Call Us"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D9AD55]/60 bg-white/5 text-[#E9C879] shadow-md transition hover:bg-[#D9AD55] hover:text-[#650D26]"
          >
            <Phone size={19} />
          </a>

          {/* Menu Button */}
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={isOpen}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#D9AD55]/60 text-[#E9C879] transition hover:bg-white/10"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="border-t border-[#D9AD55]/30 bg-[#650D26] px-5 pb-6 pt-4 shadow-xl md:hidden">

          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={closeMenu}
                className="rounded-lg px-4 py-3 text-sm font-semibold text-[#FFF8ED] transition hover:bg-white/10 hover:text-[#E9C879]"
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Mobile Contact Actions */}
          <div className="mt-5 grid grid-cols-2 gap-3 border-t border-[#D9AD55]/30 pt-5">

            {/* Call Us */}
            <a
              href="tel:+919880765274"
              className="flex items-center justify-center gap-2 rounded-full border border-[#D9AD55]/50 px-3 py-3 text-xs font-bold text-[#E9C879] transition hover:bg-white/10"
            >
              <Phone size={16} />
              Call Us
            </a>

            {/* Location */}
            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
              className="flex items-center justify-center gap-2 rounded-full border border-[#D9AD55]/50 px-3 py-3 text-xs font-bold text-[#E9C879] transition hover:bg-white/10"
            >
              <MapPin size={16} />
              Location
            </a>

            {/* WhatsApp */}
            <a
              href={`https://wa.me/${phoneNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
              className="col-span-2 flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D9AD55] to-[#E9C879] px-4 py-3.5 text-sm font-bold text-[#531020] transition hover:brightness-105"
            >
              <MessageCircle size={18} />
              WhatsApp Us
              <ArrowUpRight size={16} />
            </a>
          </div>

          <p className="mt-5 text-center text-[10px] tracking-wider text-[#D9AD55]">
            BEAUTY • TRADITION • ELEGANCE
          </p>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
