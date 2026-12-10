
"use client";

import { FaWhatsapp } from "react-icons/fa";
import { Phone } from "lucide-react";

const WhatsAppButton = () => {
  const phoneNumber = "919880765274";

  return (
    <div className="fixed bottom-24 right-5 z-[100] flex flex-col items-center gap-3 md:bottom-8 md:right-8">

      {/* Phone Button */}
      <a
        href={`tel:+${phoneNumber}`}
        aria-label="Call KP Saree Studio"
        title="Call Us"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-[#650D26] text-white shadow-xl transition-transform duration-300 hover:scale-110"
      >
        <Phone size={26} />
      </a>

      {/* WhatsApp Button */}
      <a
        href={`https://wa.me/${phoneNumber}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with KP Saree Studio on WhatsApp"
        title="WhatsApp Us"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition-transform duration-300 hover:scale-110"
      >
        <FaWhatsapp size={32} />
      </a>

    </div>
  );
};

export default WhatsAppButton;
