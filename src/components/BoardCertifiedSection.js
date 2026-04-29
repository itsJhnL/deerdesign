import Image from "next/image";

const BoardCertifiedSectionImage = [
  {
    image: "/images/Artboard.png",
    name: "Logo",
  },
];

export default function BoardCertifiedSection() {
  return (
    <section className="bg-[#faf3ec] px-8 py-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        {/* Left — Badge */}
        <div className="flex items-center justify-center">
          {BoardCertifiedSectionImage.map((board, index) => (
            <div
              className="w-100 h-100"
              key={index}
              style={{
                position: "relative",
              }}
            >
              <Image
                src={board.image}
                alt={board.name}
                fill
                className="object-contain"
              />
            </div>
          ))}
        </div>

        {/* Right — Text */}
        <div>
          <h2 className="text-3xl md:text-4xl font-serif mb-6 leading-snug">
            <span className="italic font-light text-[#1a1a1a]">
              Caring Representation Led By
            </span>
            <br />
            <span className="text-[#c9a96e] not-italic font-normal">
              Board-Certified Specialists
            </span>
          </h2>

          <p className="text-[#1a1a1a]/65 text-sm font-normal leading-relaxed mb-5">
            When you are facing a divorce or another family law challenge in the
            Triangle area, it can seem like the world is falling apart around
            you. At Deer Designer Family Law, P.L.L.C., we understand the
            turmoil you are going through, and we are committed to guiding you
            toward the best resolution possible.
          </p>

          <p className="text-[#1a1a1a]/65 text-sm font-normal leading-relaxed mb-10">
            Our team of attorneys is led by Gray Deer Designer and Autumn
            Osbourne, both specialists with a board certification in family law
            from the North Carolina State Board of Legal Specialization, and
            includes other board-certified family law specialists as well. You
            can count on our depth of experience and dedication to excellence to
            help you through this difficult time.
          </p>

          <a
            href="#"
            className="inline-flex items-center gap-3 border border-[#c9a96e]/60 bg-[#C49E78] text-[#1a1a1a]/70 text-xs tracking-[0.18em] uppercase font-semibold px-6 py-4 hover:border-[#c9a96e] hover:text-[#1a1a1a] transition-colors duration-300"
          >
            What does it mean to be a Certified Family Law Specialist?
            <svg
              className="w-3.5 h-3.5"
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
          </a>
        </div>
      </div>
    </section>
  );
}
