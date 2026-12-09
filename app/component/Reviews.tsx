
"use client";

import React, { useState } from "react";
import {
  Star,
  Quote,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Sparkles,
} from "lucide-react";

const reviews = [
  {
    name: "Priya S.",
    location: "Bengaluru",
    service: "Saree Pre-Pleating",
    review:
      "Very neat and beautiful pleating! My saree was perfectly arranged and so easy to drape. Loved the finishing and service.",
  },
  {
    name: "Ananya R.",
    location: "Bengaluru",
    service: "Fluffy Pleats",
    review:
      "Amazing work and excellent finishing. The fluffy pleats looked so elegant. Very happy with the service!",
  },
  {
    name: "Divya M.",
    location: "Bengaluru",
    service: "Saree Draping",
    review:
      "Beautiful draping and wonderful attention to detail. I felt so confident and comfortable. Highly recommended!",
  },
  {
    name: "Sneha K.",
    location: "Bengaluru",
    service: "Vara Mahalakshmi Draping",
    review:
      "The traditional draping was absolutely beautiful. Everything was done with care and perfection. Thank you KP Saree Studio!",
  },
];

const Reviews = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextReview = () => {
    setActiveIndex((prev) => (prev + 1) % reviews.length);
  };

  const prevReview = () => {
    setActiveIndex((prev) =>
      prev === 0 ? reviews.length - 1 : prev - 1
    );
  };

  const review = reviews[activeIndex];

  return (
    <section
      id="reviews"
      className="relative overflow-hidden bg-[#FBF0DF] px-6 py-20 md:px-10 lg:px-16"
    >
      {/* Decorative Elements */}
      <div className="pointer-events-none absolute -left-20 top-10 h-64 w-64 rounded-full bg-[#D9AD55]/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-10 h-64 w-64 rounded-full bg-[#650D26]/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-14 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#D9AD55]/50 bg-white/60 px-5 py-2">
            <Sparkles size={15} className="text-[#A66C38]" />
            <span className="text-xs font-semibold uppercase tracking-[3px] text-[#85472E]">
              Customer Love
            </span>
          </div>

          <h2 className="font-serif text-3xl font-bold text-[#39251B] md:text-5xl">
            What Our Customers Say
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#765B4B] md:text-base">
            Every saree has a story, and every happy customer makes ours
            more special. Here's what our customers say about their
            experience with KP Saree Studio.
          </p>

          {/* Overall Rating */}
          <div className="mt-7 flex items-center justify-center gap-3">
            <div className="flex gap-1 text-[#D9AD55]">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} size={19} fill="currentColor" />
              ))}
            </div>
            <span className="text-sm font-semibold text-[#650D26]">
              5-Star Experience
            </span>
          </div>
        </div>

        {/* Review Card */}
        <div className="mx-auto max-w-3xl">
          <div className="relative rounded-3xl border border-[#E8D5BB] bg-[#FFFCF7] px-7 py-10 shadow-[0_15px_45px_rgba(101,13,38,0.08)] md:px-14 md:py-14">

            {/* Quote Icon */}
            <div className="mx-auto mb-7 flex h-14 w-14 items-center justify-center rounded-full bg-[#650D26] text-[#E9C879]">
              <Quote size={27} fill="currentColor" />
            </div>

            {/* Stars */}
            <div className="mb-6 flex justify-center gap-1 text-[#D9AD55]">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} size={20} fill="currentColor" />
              ))}
            </div>

            {/* Review Text */}
            <p
              key={activeIndex}
              className="min-h-28 text-center font-serif text-lg leading-9 text-[#531020] md:text-2xl"
            >
              "{review.review}"
            </p>

            {/* Customer Details */}
            <div className="mt-9 flex flex-col items-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#650D26] font-serif text-xl font-bold text-[#E9C879]">
                {review.name.charAt(0)}
              </div>

              <h3 className="mt-3 text-base font-bold text-[#39251B]">
                {review.name}
              </h3>

              <p className="mt-1 text-xs text-[#A66C38]">
                {review.location}
              </p>

              <span className="mt-3 rounded-full bg-[#F5E8D6] px-4 py-2 text-xs font-medium text-[#85472E]">
                {review.service}
              </span>
            </div>

            {/* Navigation */}
            <div className="mt-9 flex items-center justify-center gap-5">
              <button
                onClick={prevReview}
                aria-label="Previous review"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D9AD55] text-[#650D26] transition hover:bg-[#650D26] hover:text-white"
              >
                <ChevronLeft size={21} />
              </button>

              <div className="flex gap-2">
                {reviews.map((item, index) => (
                  <button
                    key={item.name}
                    onClick={() => setActiveIndex(index)}
                    aria-label={`Go to review ${index + 1}`}
                    className={`h-2.5 rounded-full transition-all ${
                      activeIndex === index
                        ? "w-8 bg-[#650D26]"
                        : "w-2.5 bg-[#D9AD55]/50"
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={nextReview}
                aria-label="Next review"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D9AD55] text-[#650D26] transition hover:bg-[#650D26] hover:text-white"
              >
                <ChevronRight size={21} />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <p className="mb-5 font-serif text-xl italic text-[#650D26]">
            Your happiness is our greatest compliment!
          </p>

          <a
            href="https://wa.me/919880765274"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#650D26] px-7 py-3.5 text-sm font-semibold text-[#FFF8ED] shadow-lg transition hover:bg-[#531020]"
          >
            <MessageCircle size={18} />
            Share Your Experience
          </a>
        </div>

      </div>
    </section>
  );
};

export default Reviews;
