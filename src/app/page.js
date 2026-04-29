import Image from "next/image";
import Link from "next/link";
import NewsletterSection from "@/components/NewsletterSection";
import PracticeAreasSection from "@/components/PracticeAreasSection";
import BoardCertifiedSection from "@/components/BoardCertifiedSection";
import MeetPartnersSection from "@/components/MeetPartnersSection";
import ProcessSection from "@/components/ProcessSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import OfficesAndFooter from "@/components/OfficesAndFooter";

const navItems = [
  "About",
  "Family Law",
  "Estate Planning",
  "Testimonials",
  "Resources",
  "Contact",
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#15191f] text-white">
      <div className="border-b border-white/10 bg-[#171b22] px-4 sm:px-6 lg:px-10">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between py-3">
          <div className="flex items-center gap-2.5">
            <a
              href="#"
              aria-label="Facebook"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#c49e78]/60 text-[#c49e78] transition-colors hover:border-[#d9b690] hover:text-[#d9b690]"
            >
              <svg
                className="h-3.5 w-3.5"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
              </svg>
            </a>
            <a
              href="#"
              aria-label="LinkedIn"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#c49e78]/60 text-[#c49e78] transition-colors hover:border-[#d9b690] hover:text-[#d9b690]"
            >
              <svg
                className="h-3.5 w-3.5"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
            <a
              href="#"
              aria-label="YouTube"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#c49e78]/60 text-[#c49e78] transition-colors hover:border-[#d9b690] hover:text-[#d9b690]"
            >
              <svg
                className="h-3.5 w-3.5"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M22.54 6.42a2.78 2.78 0 00-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 00-1.95 1.96A29 29 0 001 12a29 29 0 00.46 5.58 2.78 2.78 0 001.95 1.95C5.12 20 12 20 12 20s6.88 0 8.59-.47a2.78 2.78 0 001.95-1.95A29 29 0 0023 12a29 29 0 00-.46-5.58z" />
                <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" />
              </svg>
            </a>
          </div>

          <span className="text-[10px] uppercase tracking-[0.38em] text-[#c49e78] sm:text-xs">
            Call 919-626-9148
          </span>
        </div>
      </div>

      <nav className="border-b border-white/10 bg-[#171b22]/95 px-4 backdrop-blur-sm sm:px-6 lg:px-10">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-6 py-4">
          <Link href="/" className="relative block h-8 w-[168px] shrink-0">
            <Image
              src="/images/Deer-Designer---Horizontal---White-in-Transparent-Background 1.png"
              alt="Deer Designer"
              fill
              priority
              className="object-contain object-left"
            />
          </Link>

          <div className="hidden items-center gap-7 lg:flex">
            {navItems.map((item) => (
              <Link
                key={item}
                href="#"
                className="text-[11px] uppercase tracking-[0.22em] text-[#ece2d4] transition-colors hover:text-[#c49e78]"
              >
                {item}
              </Link>
            ))}
          </div>

          <Link
            href="#"
            className="hidden border border-[#c49e78]/80 px-5 py-3 text-[11px] uppercase tracking-[0.22em] text-[#c49e78] transition-colors hover:bg-[#c49e78] hover:text-[#171b22] md:inline-flex"
          >
            Schedule a Consultation
          </Link>
        </div>
      </nav>

      <section className="relative isolate flex min-h-[calc(100vh-125px)] items-center justify-center overflow-hidden bg-[#171b22] px-4 py-20 sm:px-6 lg:px-10">
        <Image
          src="/images/family.png"
          alt="Family walking together outdoors"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[#11151b]/65" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.08),transparent_55%)]" />

        <div className="pointer-events-none absolute inset-y-0 left-[-210px] w-[440px] opacity-40 sm:left-[-170px] sm:w-[520px] lg:left-[-130px] lg:w-[19rem]">
          <Image
            src="/images/Vector1.png"
            alt=""
            fill
            sizes="(min-width: 1024px) 19rem, (min-width: 640px) 520px, 440px"
            className="object-contain object-right"
          />
        </div>
        <div className="pointer-events-none absolute inset-y-0 right-[-210px] w-[440px] opacity-40 sm:right-[-170px] sm:w-[520px] lg:right-[-130px] lg:w-[19rem]">
          <Image
            src="/images/Vector.png"
            alt=""
            fill
            sizes="(min-width: 1024px) 19rem, (min-width: 640px) 520px, 440px"
            className="object-contain object-left"
          />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1440px]">
          <div className="mx-auto max-w-4xl rounded-[28px] border border-white/18 bg-white/6 px-6 py-12 text-center shadow-[0_30px_90px_rgba(0,0,0,0.25)] backdrop-blur-[3px] sm:px-10 sm:py-14 lg:px-16 lg:py-16">
            <h1 className="font-serif text-[2.8rem] leading-none text-[#f2e8dd] sm:text-[4.25rem] lg:text-[5rem]">
              <span className="font-light italic">Your Future </span>
              <span className="font-normal text-[#c49e78]">Starts Here</span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[#efe6db]/85 sm:text-[1.15rem]">
              Divorce &amp; Family Law Attorneys Serving Durham, Raleigh, Cary,
              the Triangle, and Throughout North Carolina.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-[#c49e78]">
              <span className="text-sm">★</span>
              <span className="text-[11px] uppercase tracking-[0.34em] sm:text-xs">
                Led by Board Certified Specialists in Family Law
              </span>
              <span className="text-sm">★</span>
            </div>

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="tel:9196269148"
                className="inline-flex min-w-[220px] items-center justify-center gap-3 bg-[#c49e78] px-8 py-4 text-[11px] uppercase tracking-[0.28em] text-[#171b22] transition-colors hover:bg-[#d9b690]"
              >
                Call Now
                <svg
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </Link>

              <Link
                href="#"
                className="inline-flex min-w-[220px] items-center justify-center border border-white/45 px-8 py-4 text-[11px] uppercase tracking-[0.28em] text-[#f2e8dd] transition-colors hover:border-white hover:bg-white/10"
              >
                Schedule a Consultation
              </Link>
            </div>
          </div>
        </div>
      </section>

      <NewsletterSection />
      <PracticeAreasSection />
      <BoardCertifiedSection />
      <MeetPartnersSection />
      <ProcessSection />
      <TestimonialsSection />
      <OfficesAndFooter />
    </main>
  );
}
