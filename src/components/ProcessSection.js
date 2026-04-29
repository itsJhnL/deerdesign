const steps = [
  { number: "01", label: "Consult" },
  { number: "02", label: "Match" },
  { number: "03", label: "Advocate" },
];

export default function ProcessSection() {
  return (
    <section className="bg-[#faf3ec] px-8 py-20">
      {/* Header */}
      <div className="text-center mb-14">
        <h2 className="text-4xl md:text-5xl font-serif italic font-light text-[#1a1a1a]">
          Close Attention To What You Need
        </h2>
      </div>

      {/* Steps */}
      <div className="max-w-2xl mx-auto flex items-center justify-center gap-4 mb-12">
        {steps.map((step, i) => (
          <div key={step.number} className="flex items-center gap-4">
            {/* Circle */}
            <div className="flex flex-col items-center gap-3">
              <div className="w-16 h-16 rounded-full bg-[#2a2520] flex items-center justify-center">
                <span className="text-[#c9a96e] text-sm font-serif italic tracking-wide">
                  {step.number}
                </span>
              </div>
              <span className="text-xs tracking-[0.2em] uppercase text-[#1a1a1a]/70 font-light">
                {step.label}
              </span>
            </div>

            {/* Arrow */}
            {i < steps.length - 1 && (
              <svg
                className="w-10 h-4 text-[#1a1a1a]/40 mb-6 shrink-0"
                viewBox="0 0 40 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
              >
                <line x1="0" y1="8" x2="32" y2="8" strokeLinecap="round" />
                <path d="M28 3 L36 8 L28 13" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            )}
          </div>
        ))}
      </div>

      {/* Body Text */}
      <div className="max-w-2xl mx-auto text-center space-y-5 mb-12">
        <p className="text-[#1a1a1a]/65 text-sm font-light leading-relaxed">
          When you have your first consultation with our firm, you will personally speak with Deer
          Designer or another senior level attorney to tell your story. From there, you will work with
          one lawyer for the duration of your case. You will not get passed to a junior associate or
          be lost in the shuffle.
        </p>
        <p className="text-[#1a1a1a]/65 text-sm font-light leading-relaxed">
          We take care to match you with the attorney at our firm who can be of the most help in your
          unique situation. We respect that this is your life, and what happens now can have cascading
          effects in the future. We aim to ensure that you can face the future from a position of
          strength and hope.
        </p>
      </div>

      {/* CTA */}
      <div className="flex justify-center">
        <a
          href="#"
          className="inline-flex items-center gap-3 border border-[#c9a96e]/60 bg-[#C49E78] text-[#1a1a1a]/70 text-xs tracking-[0.18em] uppercase font-bold px-8 py-4 hover:border-[#c9a96e] hover:text-[#1a1a1a] transition-colors duration-300"
        >
          Learn More About Us
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </a>
      </div>
    </section>
  );
}