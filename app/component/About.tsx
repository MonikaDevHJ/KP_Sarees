
import Image from "next/image";
import Marron from "../../public/Marron.png";

const LandingPage = () => {
  return (
    <main className="overflow-hidden bg-[#fffaf4]">
      {/* ABOUT SECTION */}
      <section
        id="about"
        className="relative px-5 py-20 sm:px-8 lg:px-12 lg:py-28"
      >
        {/* Background Decoration */}
        <div className="pointer-events-none absolute -right-32 top-10 h-80 w-80 rounded-full border border-[#e8d3b7] opacity-50" />

        <div className="pointer-events-none absolute -right-20 top-20 h-64 w-64 rounded-full border border-[#e8d3b7] opacity-50" />

        <div className="pointer-events-none absolute -left-32 bottom-0 h-72 w-72 rounded-full bg-[#f4e8d8]/60 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2 lg:gap-20">

          {/* LEFT IMAGE */}
          <div className="relative mx-auto w-full max-w-[500px]">

            {/* Outer Decorative Border */}
            <div className="absolute -inset-3 rounded-t-full rounded-b-[45px] border border-[#c49a67]" />

            {/* Main Image */}
            <div className="relative aspect-[4/5] overflow-hidden rounded-t-full rounded-b-[40px] border-[5px] border-[#fffaf4] shadow-2xl">

              <Image
                src={Marron}
                alt="Elegant Royal Blue Pre-Pleated Saree"
                fill
                priority
                sizes="(max-width: 500px) 90vw, 500px"
                className="object-cover transition duration-700 hover:scale-105"
              />

              {/* Image Overlay */}
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#32170e]/60 to-transparent" />

              <div className="absolute bottom-8 left-6 text-white">
                <p className="font-serif text-2xl italic">
                  Elegance in Every Pleat
                </p>

                <p className="mt-1 text-xs tracking-[3px] text-[#f4d9b8]">
                  BEAUTY • TRADITION • ELEGANCE
                </p>
              </div>
            </div>

            {/* Floating KP Card */}
            <div className="absolute -bottom-8 -right-2 z-10 flex items-center gap-4 rounded-2xl border border-[#d5b58d] bg-[#713c29] px-5 py-4 text-white shadow-2xl sm:-right-8 sm:px-7">

              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#d9b47d] text-2xl text-[#f1d09f]">
                ✿
              </div>

              <div>
                <p className="font-serif text-xl font-semibold">
                  KP Sarees
                </p>

                <p className="text-[10px] tracking-wider text-[#f3d9b9]">
                  BEAUTY • TRADITION • ELEGANCE
                </p>
              </div>
            </div>

            {/* Top Decorative Icon */}
            <div className="absolute -left-5 top-16 flex h-14 w-14 items-center justify-center rounded-full border border-[#c49a67] bg-[#fffaf4] text-3xl text-[#a36c38] shadow-lg">
              ❀
            </div>
          </div>

          {/* RIGHT CONTENT */}
          <div className="flex flex-col items-start pt-4 lg:pt-0">

            {/* Premium Badge */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#d8b98f] bg-[#f5e8d6] px-4 py-2">
              <span className="text-[#9a612e]">✦</span>

              <p className="text-xs font-extrabold uppercase tracking-[2px] text-[#593322]">
                Welcome to KP Sarees
              </p>

              <span className="text-[#9a612e]">✦</span>
            </div>

            {/* Main Heading */}
            <h2 className="font-serif text-4xl font-bold leading-[1.15] tracking-tight text-[#382015] sm:text-5xl lg:text-[56px]">
              Your Saree,

              <span className="mt-2 block italic text-[#995323]">
                Our Art of Pleating.
              </span>

              <span className="mt-2 block text-[#382015]">
                Perfectly Beautiful.
              </span>
            </h2>

            {/* Decorative Divider */}
            <div className="my-6 flex items-center gap-3">
              <div className="h-[2px] w-16 bg-[#b07843]" />

              <span className="text-xl text-[#a66c38]">❋</span>

              <div className="h-[2px] w-8 bg-[#b07843]" />
            </div>

            {/* Description */}
            <div className="max-w-xl space-y-3">

              <p className="text-[15px] font-medium leading-8 text-[#39271e] sm:text-base">
                Experience the beauty of perfectly pre-pleated sarees with{" "}
                <span className="font-extrabold text-[#85472e]">
                  KP Sarees.
                </span>{" "}
                Every pleat is arranged with care to give your saree a
                graceful and elegant look.
              </p>

              <p className="text-[15px] font-medium leading-8 text-[#39271e] sm:text-base">
                From weddings to special celebrations, enjoy effortless
                saree styling and feel confident in every moment.
              </p>
            </div>

            {/* Feature Highlights */}
            <div className="mt-7 grid w-full grid-cols-2 gap-3">

              {/* Feature 1 */}
              <div className="rounded-2xl border border-[#ddc5a5] bg-white p-4 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-5">

                <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-[#f5e8d6] text-2xl text-[#995b30]">
                  ✨
                </div>

                <h3 className="font-serif text-sm font-bold text-[#382015] sm:text-lg">
                  Beautiful Pleats
                </h3>

                <p className="mt-1 text-xs font-medium leading-5 text-[#594438] sm:text-sm">
                  Neat, graceful and perfectly arranged.
                </p>
              </div>

              {/* Feature 2 */}
              <div className="rounded-2xl border border-[#ddc5a5] bg-white p-4 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-5">

                <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-[#f5e8d6] text-2xl text-[#995b30]">
                  ♡
                </div>

                <h3 className="font-serif text-sm font-bold text-[#382015] sm:text-lg">
                  Effortless Draping
                </h3>

                <p className="mt-1 text-xs font-medium leading-5 text-[#594438] sm:text-sm">
                  Ready to drape, easy to wear.
                </p>
              </div>
            </div>

            {/* Premium Trust Strip */}
            <div className="mt-6 flex w-full flex-wrap items-center gap-x-5 gap-y-3 rounded-xl bg-[#713c29] px-5 py-4 text-white shadow-md">

              <div className="flex items-center gap-2">
                <span className="text-lg text-[#f2ce91]">✦</span>

                <span className="text-xs font-bold">
                  Graceful Style
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-lg text-[#f2ce91]">❀</span>

                <span className="text-xs font-bold">
                  Traditional Beauty
                </span>
              </div>
            </div>

            {/* Tagline */}
            <div className="mt-7 flex items-center gap-3">
              <span className="text-2xl text-[#a66c38]">❋</span>

              <p className="font-serif text-base font-bold italic text-[#60351f] sm:text-lg">
                Saree Draping Made Easy With Us
              </p>
            </div>

          </div>
        </div>
      </section>
    </main>
  );
};

export default LandingPage;
