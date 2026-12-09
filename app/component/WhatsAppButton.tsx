
"use client";

import { FaWhatsapp } from "react-icons/fa";

const WhatsAppButton = () => {
  const phoneNumber = "919880765274";

  return (
    <a
      href={`https://wa.me/${phoneNumber}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with KP Saree Studio on WhatsApp"
      className="fixed bottom-24 right-5 z-[100] flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition-transform duration-300 hover:scale-110 md:bottom-8 md:right-8"
    >
      <FaWhatsapp size={32} />
    </a>
  );
};

export default WhatsAppButton;
