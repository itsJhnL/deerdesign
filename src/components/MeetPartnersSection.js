const partners = [
  {
    name: "Deer Designer",
    role: "Managing Partner",
    image: "/images/Rectangle1.png",
  },
  {
    name: "Amanda C. Knight",
    role: "Partner",
    image: "/images/Rectangle2.png",
  },
  {
    name: "Autumn D. Osbourne",
    role: "Partner",
    image: "/images/Rectangle3.png",
  },
];

export default function MeetPartnersSection() {
  return (
    <section className="bg-[#faf3ec] px-8 py-20">
      {/* Header */}
      <div className="text-center mb-14">
        <h2 className="text-4xl md:text-5xl font-serif italic font-light text-[#1a1a1a] mb-4">
          Meet Our Partners
        </h2>
        <p className="text-[#1a1a1a]/60 text-sm font-light leading-relaxed max-w-md mx-auto">
          Get to know the experienced leaders guiding our firm with strength, strategy, and a
          commitment to exceptional client service.
        </p>
      </div>

      {/* Cards */}
      <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6 mb-14">
        {partners.map((partner) => (
          <div
            key={partner.name}
            className="relative overflow-hidden rounded-sm group cursor-pointer"
            style={{ aspectRatio: "3/4" }}
          >
            {/* Photo */}
            <img
              src={partner.image}
              alt={partner.name}
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
            />

            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/10 to-transparent" />

            {/* Name & Role */}
            <div className="absolute bottom-0 left-0 right-0 p-5">
              <p className="text-white text-xs tracking-[0.15em] uppercase font-light mb-1">
                {partner.name}
              </p>
              <p className="text-[#c9a96e] text-xs italic font-light">
                {partner.role}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="flex justify-center">
        <a
          href="#"
          className="inline-flex items-center gap-3 border border-[#c9a96e]/60 bg-[#C49E78] text-[#1a1a1a]/70 text-xs tracking-[0.18em] uppercase font-bold px-8 py-4 hover:border-[#c9a96e] hover:text-[#1a1a1a] transition-colors duration-300"
        >
          Meet All Attorneys
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </a>
      </div>
    </section>
  );
}