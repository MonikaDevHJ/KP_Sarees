
"use client";

import React, { useState, useEffect } from "react";
import {
  MapPin,
  Phone,
  MessageCircle,
  Sparkles,
  ArrowUpRight,
  Navigation,
  CheckCircle2,
} from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: "",
    sarees: "",
    date: "",
    message: "",
  });

  // Set today's date after the component mounts
  const [today, setToday] = useState("");

  useEffect(() => {
    setToday(new Date().toLocaleDateString("en-CA"));
  }, []);

  const phoneNumber = "919880765274";

  const address =
    "Flat No. 301, XGGH+F4P, Govindaraja Nagar Ward, Amarajyothi Nagar, Nagarbhavi, Bengaluru, Karnataka 560079";

  const directionsUrl =
    "https://www.google.com/maps/dir/13.0408417,77.5499009/kp+saree+pre+pleating+and+Box+folding,+flat+no+301,+XGGH%2BF4P,+Govindaraja+Nagar+Ward,+Amarajyothi+Nagar,+Nagarbhavi,+Bengaluru,+Karnataka+560079/@13.0435793,77.5515137,14.81z/data=!4m8!4m7!1m5!1m1!1s0x3bae3f04dcd7a85f:0x13bb56dbc9c64231!2m2!1d77.5278125!2d12.9761875?entry=ttu";

  const mapEmbedUrl =
    "https://maps.google.com/maps?q=KP%20Saree%20Pre%20Pleating%20and%20Box%20Folding%2C%20Flat%20No%20301%2C%20Nagarbhavi%2C%20Bengaluru&t=&z=15&ie=UTF8&iwloc=&output=embed";

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const message = `
Hello KP Saree Studio!

I would like to enquire about an appointment.

Name: ${formData.name}
Phone Number: ${formData.phone}
Service: ${formData.service}
Number of Sarees: ${formData.sarees || "Not specified"}
Preferred Date: ${formData.date || "Not specified"}

Additional Details:
${formData.message || "No additional details"}

Thank you!
`;

    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#FBF0DF] px-5 py-20 sm:px-8 lg:px-12 lg:py-28"
    >
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-[#E9D7B9]/40 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-[#E9D7B9]/40 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mb-14 text-center">
          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-px w-12 bg-[#D9AD55]" />

            <span className="text-[11px] font-bold uppercase tracking-[4px] text-[#9A7138]">
              We'd Love To Hear From You
            </span>

            <span className="h-px w-12 bg-[#D9AD55]" />
          </div>

          <h2 className="font-serif text-4xl font-semibold leading-tight text-[#650D26] sm:text-5xl lg:text-6xl">
            Let's Connect
            <span className="mt-2 block italic text-[#A87935]">
              With KP Saree Studio.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-[#766052] sm:text-base">
            Your special occasions deserve a beautiful drape.
            Get in touch with us for appointments, enquiries
            and personalised saree services.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid items-start gap-8 lg:grid-cols-[1.1fr_0.9fr]">

          {/* LEFT: Appointment Form */}
          <div className="rounded-[28px] border border-[#E8D7C2] bg-[#FFFCF7] p-6 shadow-[0_15px_45px_rgba(101,13,38,0.07)] sm:p-9 lg:p-10">

            <div className="mb-8">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#F7EBD8] px-4 py-2 text-[10px] font-bold uppercase tracking-[2px] text-[#8A5B27]">
                <CalendarIcon />
                Appointment Booking
              </span>

              <h3 className="mt-5 font-serif text-3xl font-semibold text-[#650D26] sm:text-4xl">
                How can we help?
              </h3>

              <p className="mt-3 text-sm leading-7 text-[#857265]">
                Tell us what you need. Our team will be happy
                to assist you with your enquiry.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">

              {/* Name and Phone */}
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-[10px] font-bold uppercase tracking-[1.5px] text-[#650D26]">
                    Your Name *
                  </label>

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    required
                    className="w-full rounded-xl border border-[#E8D7C2] bg-white px-4 py-3.5 text-sm text-[#493025] outline-none transition placeholder:text-[#AA9B8D] focus:border-[#A87935] focus:ring-2 focus:ring-[#D9AD55]/20"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-[10px] font-bold uppercase tracking-[1.5px] text-[#650D26]">
                    Phone Number *
                  </label>

                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter mobile number"
                    pattern="[0-9+\-\s]{10,15}"
                    required
                    className="w-full rounded-xl border border-[#E8D7C2] bg-white px-4 py-3.5 text-sm text-[#493025] outline-none transition placeholder:text-[#AA9B8D] focus:border-[#A87935] focus:ring-2 focus:ring-[#D9AD55]/20"
                  />
                </div>
              </div>

              {/* Service */}
              <div>
                <label className="mb-2 block text-[10px] font-bold uppercase tracking-[1.5px] text-[#650D26]">
                  Select Your Service *
                </label>

                <select
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  required
                  className="w-full rounded-xl border border-[#E8D7C2] bg-white px-4 py-3.5 text-sm text-[#493025] outline-none transition focus:border-[#A87935] focus:ring-2 focus:ring-[#D9AD55]/20"
                >
                  <option value="">Choose a service</option>
                  <option>Saree Pre-Pleating & Box Folding</option>
                  <option>Fluffy Pleats – Hanger Folding</option>
                  <option>Fluffy Pleats – Box Folding</option>
                  <option>Saree Draping</option>
                  <option>Vara Mahalakshmi Draping</option>
                  <option>Saree Rolling</option>
                  <option>Mobile Numerology & Name Correction</option>
                </select>
              </div>

              {/* Sarees and Date */}
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-[10px] font-bold uppercase tracking-[1.5px] text-[#650D26]">
                    Number of Sarees
                  </label>

                  <input
                    type="number"
                    name="sarees"
                    value={formData.sarees}
                    onChange={handleChange}
                    min="1"
                    placeholder="e.g. 2"
                    className="w-full rounded-xl border border-[#E8D7C2] bg-white px-4 py-3.5 text-sm text-[#493025] outline-none transition placeholder:text-[#AA9B8D] focus:border-[#A87935] focus:ring-2 focus:ring-[#D9AD55]/20"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-[10px] font-bold uppercase tracking-[1.5px] text-[#650D26]">
                    Preferred Date
                  </label>

                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    min={today || undefined}
                    className="w-full rounded-xl border border-[#E8D7C2] bg-white px-4 py-3.5 text-sm text-[#493025] outline-none transition focus:border-[#A87935] focus:ring-2 focus:ring-[#D9AD55]/20"
                  />
                </div>
              </div>

              {/* Message */}
              <div>
                <label className="mb-2 block text-[10px] font-bold uppercase tracking-[1.5px] text-[#650D26]">
                  Additional Details
                </label>

                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Tell us about your occasion, preferred style or special requirements..."
                  className="w-full resize-y rounded-xl border border-[#E8D7C2] bg-white px-4 py-4 text-sm leading-7 text-[#493025] outline-none transition placeholder:text-[#AA9B8D] focus:border-[#A87935] focus:ring-2 focus:ring-[#D9AD55]/20"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="group flex w-full items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#D9AD55] to-[#EACB82] px-6 py-4 text-sm font-bold text-[#531020] shadow-md shadow-[#A87935]/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <MessageCircle size={19} />
                Send Enquiry via WhatsApp
                <ArrowUpRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </button>

              <p className="text-center text-xs text-[#9A8879]">
                Your enquiry will open directly in WhatsApp.
              </p>
            </form>
          </div>

          {/* RIGHT: Studio Details */}
          <div className="space-y-6">

            {/* Studio Information Card */}
            <div className="relative overflow-hidden rounded-[28px] bg-[#650D26] p-7 text-[#FFF8ED] shadow-xl shadow-[#650D26]/15 sm:p-9">

              {/* Decorative Design */}
              <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border border-[#D9AD55]/20" />
              <div className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full border border-[#D9AD55]/20" />

              <div className="relative">

                {/* Brand */}
                <div className="mb-7 flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#D9AD55] bg-[#7B1C35] font-serif text-xl font-bold text-[#E9C879]">
                    KP
                  </div>

                  <div>
                    <h3 className="font-serif text-2xl font-bold text-white">
                      KP Saree Studio
                    </h3>

                    <p className="mt-1 text-[9px] font-bold uppercase tracking-[2px] text-[#E9C879]">
                      Pre-Pleating & Box Folding
                    </p>
                  </div>
                </div>

                <div className="mb-7 h-px bg-[#D9AD55]/30" />

                <h4 className="font-serif text-3xl font-semibold text-white">
                  Visit Our Studio
                </h4>

                <p className="mt-2 text-sm leading-7 text-[#F3DFCE]">
                  We'd love to welcome you. Visit us for
                  beautiful saree styling and personalised services.
                </p>

                {/* Address */}
                <div className="mt-7 flex gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#D9AD55]/30 bg-white/10 text-[#E9C879]">
                    <MapPin size={21} />
                  </div>

                  <div>
                    <h5 className="text-sm font-bold text-[#E9C879]">
                      Our Address
                    </h5>

                    <p className="mt-2 text-sm leading-7 text-[#F5E4D4]">
                      {address}
                    </p>

                    <a
                      href={directionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-[#E9C879] underline underline-offset-4 transition hover:text-white"
                    >
                      Get Directions
                      <ArrowUpRight size={15} />
                    </a>
                  </div>
                </div>

                <div className="my-6 h-px bg-[#D9AD55]/30" />

                {/* Call */}
                <a
                  href="tel:+919880765274"
                  className="flex items-center gap-4 rounded-xl p-3 transition hover:bg-white/10"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-[#E9C879]">
                    <Phone size={20} />
                  </div>

                  <div>
                    <p className="text-xs font-semibold text-[#E9C879]">
                      Call Us
                    </p>

                    <p className="mt-1 text-sm font-bold text-white">
                      +91 98807 65274
                    </p>
                  </div>

                  <ArrowUpRight size={17} className="ml-auto text-[#E9C879]" />
                </a>

                {/* WhatsApp */}
                <a
                  href={`https://wa.me/${phoneNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 rounded-xl p-3 transition hover:bg-white/10"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-[#E9C879]">
                    <MessageCircle size={20} />
                  </div>

                  <div>
                    <p className="text-xs font-semibold text-[#E9C879]">
                      WhatsApp
                    </p>

                    <p className="mt-1 text-sm font-bold text-white">
                      Chat With Us
                    </p>
                  </div>

                  <ArrowUpRight size={17} className="ml-auto text-[#E9C879]" />
                </a>

                <div className="my-6 h-px bg-[#D9AD55]/30" />

                {/* Services */}
                <div>
                  <h5 className="mb-3 text-sm font-bold text-[#E9C879]">
                    What We Offer
                  </h5>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {[
                      "Saree Pre-Pleating",
                      "Box Folding",
                      "Fluffy Pleats",
                      "Saree Draping",
                      "Vara Mahalakshmi Draping",
                      "Saree Rolling",
                      "Mobile Numerology",
                    ].map((service) => (
                      <div
                        key={service}
                        className="flex items-center gap-2 text-xs text-[#F5E4D4]"
                      >
                        <CheckCircle2
                          size={14}
                          className="shrink-0 text-[#E9C879]"
                        />
                        {service}
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <a
                  href={`https://wa.me/${phoneNumber}?text=${encodeURIComponent(
                    "Hello KP Saree Studio! I would like to enquire about your services."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 flex items-center justify-center gap-3 rounded-full bg-[#E9C879] px-6 py-4 text-sm font-bold text-[#531020] transition duration-300 hover:-translate-y-1 hover:bg-white"
                >
                  <MessageCircle size={19} />
                  Enquire on WhatsApp
                  <ArrowUpRight size={17} />
                </a>
              </div>
            </div>

            {/* Google Map */}
            <div className="overflow-hidden rounded-[28px] border border-[#E8D7C2] bg-[#FFFCF7] shadow-lg shadow-[#650D26]/5">
              <div className="flex items-center justify-between px-6 py-5 sm:px-7">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[2px] text-[#A87935]">
                    Find Our Location
                  </span>

                  <h3 className="mt-1 font-serif text-2xl font-bold text-[#650D26]">
                    Find Us on Map
                  </h3>
                </div>

                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F4E5D0] text-[#A87935]">
                  <MapPin size={23} />
                </div>
              </div>

              <iframe
                src={mapEmbedUrl}
                width="100%"
                height="270"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="KP Saree Studio Location"
                allowFullScreen
                className="w-full"
              />

              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-5 py-4 text-sm font-bold text-[#650D26] transition hover:bg-[#F7EBD8]"
              >
                <Navigation size={17} />
                Open Google Maps Directions
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Brand Message */}
        <div className="mt-16 rounded-[24px] bg-[#650D26] px-6 py-10 text-center shadow-lg shadow-[#650D26]/10 sm:px-10">
          <Sparkles
            size={25}
            className="mx-auto mb-4 text-[#E9C879]"
          />

          <h3 className="font-serif text-2xl font-semibold text-white sm:text-3xl">
            Your Saree, Our Perfect Finish!
          </h3>

          <p className="mt-3 text-sm text-[#F2DFCE]">
            Bringing beauty, tradition and elegance together.
          </p>

          <div className="mx-auto mt-5 h-px w-20 bg-[#D9AD55]" />
        </div>
      </div>
    </section>
  );
};

function CalendarIcon() {
  return <span aria-hidden="true">✦</span>;
}

export default Contact;
