export default function NewsletterSection() {
  return (
    <section className="bg-[#faf3ec] px-8 py-16">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <div>
          <p className="text-xs tracking-[0.2em] text-[#1a1a1a]/60 uppercase mb-4 font-light">
            Newsletter Signup
          </p>
          <h2 className="text-4xl md:text-5xl font-serif mb-6 leading-tight">
            <span className="italic font-light text-[#1a1a1a]">Ex Files featuring </span>
            <span className="text-[#c9a96e] font-normal not-italic">Pour Decisions</span>
          </h2>

          <ul className="space-y-2 mb-6">
            {[
              "Stay up to date on changes in North Carolina law",
              "Get specialist legal insights to your most pressing family law questions",
              "Access exclusive guides and resources you won't find anywhere else",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2 text-[#1a1a1a]/70 text-sm font-light">
                <span className="mt-1 text-[#1a1a1a]/50 text-xs">•</span>
                {item}
              </li>
            ))}
          </ul>

          <p className="text-sm italic text-[#1a1a1a]/60 font-light leading-relaxed max-w-md">
            And for a fun twist: don't miss our "Pour Decisions" section, featuring wine tips from
            our lawyer-wine specialist <span className="not-italic font-normal text-[#1a1a1a]/80">Deer Designer</span>!
          </p>
        </div>

        {/* Right Form */}
        <div className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Enter your Name"
            className="w-full border border-[#1a1a1a]/20 bg-white text-[#1a1a1a] placeholder-[#1a1a1a]/40 text-sm font-light px-5 py-4 outline-none focus:border-[#c9a96e] transition-colors"
          />
          <input
            type="email"
            placeholder="Enter your Email"
            className="w-full border border-[#1a1a1a]/20 bg-white text-[#1a1a1a] placeholder-[#1a1a1a]/40 text-sm font-light px-5 py-4 outline-none focus:border-[#c9a96e] transition-colors"
          />
          <button className="w-full bg-[#c9a96e] hover:bg-[#b8945a] text-white text-xs tracking-[0.2em] uppercase font-light py-4 transition-colors duration-300">
            Subscribe Now
          </button>
        </div>
      </div>
    </section>
  );
}