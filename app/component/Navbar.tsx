
"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import kp_logo from "../../public/kp_logo.png";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav className="w-full bg-gradient-to-r from-[#713c29] to-[#a05235] text-white shadow-md">

      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 sm:px-8 lg:px-12">

        {/* Logo & Brand */}
        <Link href="/" className="flex items-center gap-3">

          <Image
            src={kp_logo}
            alt="KP Sarees Logo"
            width={55}
            height={55}
            priority
            className="h-12 w-12 rounded-full object-cover sm:h-14 sm:w-14"
          />

          <div>
            <h1 className="text-xl font-bold tracking-wide sm:text-2xl">
              KP Sarees
            </h1>

            <p className="text-[10px] tracking-wider text-orange-100 sm:text-xs">
              Saree Draping Made Easy With Us
            </p>
          </div>

        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">

          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium transition duration-300 hover:text-orange-200"
            >
              {link.name}
            </Link>
          ))}

        </div>

        {/* Right Side Buttons */}
        <div className="flex items-center gap-3">

          {/* Call Button */}
          <a
            href="tel:+919876543210"
            aria-label="Call us"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-white/20 transition hover:bg-white/30"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="21"
              height="21"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.11L8.1 9.9a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.84.58 2.8.7A2 2 0 0 1 22 16.92z" />
            </svg>
          </a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={isOpen}
            className="flex h-12 w-12 items-center justify-center rounded-xl border-2 border-orange-200 text-white transition hover:bg-white/10 md:hidden"
          >

            {isOpen ? (
              <svg
                width="27"
                height="27"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            ) : (
              <svg
                width="27"
                height="27"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <path d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}

          </button>

        </div>

      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="border-t border-white/20 px-6 py-4 md:hidden">

          <div className="flex flex-col gap-4">

            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-sm font-medium transition hover:text-orange-200"
              >
                {link.name}
              </Link>
            ))}

          </div>

        </div>
      )}

    </nav>
  );
};

export default Navbar;
