import Link from "next/link";

const practiceAreas = [
  {
    title: "Divorce & Separation",
    description:
      "Steady, strategic guidance through divorce, with a focus on protecting your future at every stage.",
    icon: (
      <svg
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        className="h-10 w-10"
      >
        <circle cx="14" cy="12" r="5" />
        <circle cx="26" cy="12" r="5" />
        <path
          d="M4 34c0-5.523 4.477-10 10-10h12c5.523 0 10 4.477 10 10"
          strokeLinecap="round"
        />
        <line x1="20" y1="18" x2="20" y2="34" strokeDasharray="2 2" />
      </svg>
    ),
  },
  {
    title: "High-Asset Divorce",
    description:
      "Sophisticated representation for divorces involving substantial assets, complex finances, and long-term financial interests.",
    icon: (
      <svg
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        className="h-10 w-10"
      >
        <rect x="8" y="18" width="24" height="16" rx="1" />
        <path d="M14 18v-4a6 6 0 0112 0v4" />
        <line x1="20" y1="24" x2="20" y2="28" strokeLinecap="round" />
        <circle cx="20" cy="24" r="2" />
        <path d="M8 10h24" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Child Custody",
    description:
      "Thoughtful advocacy for parenting arrangements that protect your children and preserve what matters most.",
    icon: (
      <svg
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        className="h-10 w-10"
      >
        <path d="M20 6 C14 10 8 14 8 22 C8 30 14 35 20 36 C26 35 32 30 32 22 C32 14 26 10 20 6Z" />
        <path
          d="M15 22 l4 4 l7-8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "Child Support",
    description:
      "Clear, informed guidance on establishing, modifying, and enforcing child support with care and precision.",
    icon: (
      <svg
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        className="h-10 w-10"
      >
        <circle cx="20" cy="13" r="6" />
        <path
          d="M10 34c0-5.523 4.477-10 10-10s10 4.477 10 10"
          strokeLinecap="round"
        />
        <path d="M26 20 l4-4 M26 20 l4 4" strokeLinecap="round" />
        <line x1="28" y1="16" x2="34" y2="16" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Property Division",
    description:
      "Strategic counsel for dividing assets and debts in a way that safeguards your financial future.",
    icon: (
      <svg
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        className="h-10 w-10"
      >
        <path d="M20 6 L34 18 L34 36 L6 36 L6 18 Z" />
        <path d="M20 6 L6 18" strokeLinecap="round" />
        <rect x="15" y="26" width="10" height="10" />
        <line x1="20" y1="6" x2="20" y2="36" strokeDasharray="2 2" />
      </svg>
    ),
  },
  {
    title: "Spousal Support",
    description:
      "Experienced representation in alimony matters involving lifestyle, earning capacity, and long-term stability.",
    icon: (
      <svg
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        className="h-10 w-10"
      >
        <circle cx="20" cy="20" r="12" />
        <line x1="8" y1="8" x2="32" y2="32" strokeLinecap="round" />
        <path d="M14 14 A8 8 0 0 0 20 32" />
      </svg>
    ),
  },
  {
    title: "Prenuptial Agreements",
    description:
      "Carefully crafted agreements designed to protect assets, set clear expectations, and support peace of mind.",
    icon: (
      <svg
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        className="h-10 w-10"
      >
        <rect x="10" y="8" width="20" height="26" rx="1" />
        <line x1="15" y1="16" x2="25" y2="16" strokeLinecap="round" />
        <line x1="15" y1="21" x2="25" y2="21" strokeLinecap="round" />
        <line x1="15" y1="26" x2="20" y2="26" strokeLinecap="round" />
        <path
          d="M22 28 l2 2 l4-4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "Estate Planning",
    description:
      "Personalized estate planning services to help you protect your wishes, your assets, and the people you love.",
    icon: (
      <svg
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        className="h-10 w-10"
      >
        <rect x="10" y="8" width="20" height="26" rx="1" />
        <line x1="15" y1="15" x2="25" y2="15" strokeLinecap="round" />
        <line x1="15" y1="20" x2="25" y2="20" strokeLinecap="round" />
        <line x1="15" y1="25" x2="20" y2="25" strokeLinecap="round" />
        <circle cx="26" cy="30" r="1.5" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    title: "Domestic Violence",
    description:
      "Compassionate, decisive legal support when your safety, stability, and next steps cannot wait.",
    icon: (
      <svg
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        className="h-10 w-10"
      >
        <path d="M20 34 C20 34 8 26 8 17 A7 7 0 0 1 20 13 A7 7 0 0 1 32 17 C32 26 20 34 20 34Z" />
        <path
          d="M16 22 l3 3 l6-7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

export default function PracticeAreasSection() {
  return (
    <section className="bg-[linear-gradient(180deg,#181c23_0%,#15191f_100%)] px-6 py-24 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 text-center">
          <p className="mb-4 text-[11px] uppercase tracking-[0.34em] text-[#c49e78]/80">
            Deer Designer Family Practice Areas
          </p>
          <h2 className="font-serif text-4xl text-[#f4eadf] md:text-[3.35rem]">
            <span className="font-light italic">
              Legal Guidance For Every Step Forward
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {practiceAreas.map((area) => (
            <article
              key={area.title}
              className="group rounded-[16px] border border-white/8 bg-[linear-gradient(145deg,#2a2f36_0%,#22262d_45%,#1d2128_100%)] p-7 shadow-[-10px_-10px_22px_rgba(255,255,255,0.03),14px_14px_32px_rgba(8,10,14,0.55),inset_1px_1px_0_rgba(255,255,255,0.04),inset_-1px_-1px_0_rgba(0,0,0,0.22)] transition-all duration-300 hover:-translate-y-1 hover:border-[#c49e78]/35 hover:bg-[linear-gradient(145deg,#2d3239_0%,#242931_45%,#1f232b_100%)] hover:shadow-[-12px_-12px_24px_rgba(255,255,255,0.035),18px_18px_36px_rgba(8,10,14,0.62),inset_1px_1px_0_rgba(255,255,255,0.05),inset_-1px_-1px_0_rgba(0,0,0,0.24)]"
            >
              <div className="text-[#c49e78]">{area.icon}</div>

              <h3 className="mt-5 font-serif text-[1.15rem] uppercase tracking-[0.06em] text-[#efe5d9]">
                {area.title}
              </h3>

              <p className="mt-4 min-h-[120px] text-[0.98rem] leading-8 text-[#d0c6bb]/70">
                {area.description}
              </p>

              <Link
                href="#"
                className="mt-7 inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-[#c49e78] transition-colors hover:text-[#e0bb95]"
              >
                Learn More
                <svg
                  className="h-3.5 w-3.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
