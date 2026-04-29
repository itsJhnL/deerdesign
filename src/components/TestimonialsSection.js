"use client";

import { useState } from "react";
import Image from "next/image"

const categories = ["FAMILY", "DIVORCE", "CHILD CUSTODY", "DOMESTIC VIOLENCE"];
const quote = [
  {
    image: "/images/qoute.png",
    name: "qoutation",
  },
];

const testimonials = {
  FAMILY: [
    {
      text: "Autumn Osbourne offered top-notch counsel and legal support during a difficult, high-conflict divorce. My family wouldn't be where we are today without her. The entire Deer Designer Family Law team — from Autumn to paralegals to office staff — consistently goes above and beyond for their clients. I can't recommend Autumn and Deer Designer Family Law enough. Thank you!",
      name: "MARY",
      subtitle: "Placeholder",
    },
    {
      text: "We highly recommend the legal services of attorney Buckley. Attorney Buckley has represented us in a very difficult family issue and we have been more than satisfied. The firm is extremely knowledgeable about family law and has consistently conducted themselves with the utmost professionalism. We would not think of going into a courtroom without them.",
      name: "DAVID AND PAM",
      subtitle: "Placeholder",
    },
    {
      text: "From the moment I walked in, the team made me feel heard and supported. Their expertise in family law is unmatched and I couldn't have asked for better representation during such a difficult time.",
      name: "JENNIFER",
      subtitle: "Placeholder",
    },
    {
      text: "Exceptional service and genuine compassion throughout the entire process. The attorneys here truly care about their clients and fight tirelessly on their behalf.",
      name: "ROBERT",
      subtitle: "Placeholder",
    },
  ],
  DIVORCE: [
    {
      text: "Going through a divorce is never easy, but having this team by my side made all the difference. They handled everything with grace, precision, and unwavering support.",
      name: "SARAH",
      subtitle: "Placeholder",
    },
    {
      text: "The attorneys here are second to none when it comes to divorce proceedings. They fought for my rights and ensured a fair settlement. Highly recommend.",
      name: "MICHAEL",
      subtitle: "Placeholder",
    },
  ],
  "CHILD CUSTODY": [
    {
      text: "They helped me navigate a very complicated custody battle with professionalism and care. My children are now safe and I owe it all to this incredible team.",
      name: "AMANDA",
      subtitle: "Placeholder",
    },
    {
      text: "I was overwhelmed and scared going into my custody case. This firm gave me the confidence and legal backing I needed to protect my relationship with my kids.",
      name: "THOMAS",
      subtitle: "Placeholder",
    },
  ],
  "DOMESTIC VIOLENCE": [
    {
      text: "When I needed help most, this firm stepped up immediately. They secured a protective order swiftly and made sure I felt safe throughout the entire process.",
      name: "JESSICA",
      subtitle: "Placeholder",
    },
    {
      text: "Their sensitivity and expertise in domestic violence cases is truly remarkable. They treated me with dignity and fought fiercely for my protection.",
      name: "LISA",
      subtitle: "Placeholder",
    },
  ],
};

const CARDS_PER_PAGE = 2;

export default function TestimonialsSection() {
  const [activeCategory, setActiveCategory] = useState("FAMILY");
  const [currentPage, setCurrentPage] = useState(0);

  const currentTestimonials = testimonials[activeCategory] ?? [];
  const totalPages = Math.ceil(currentTestimonials.length / CARDS_PER_PAGE);
  const visibleCards = currentTestimonials.slice(
    currentPage * CARDS_PER_PAGE,
    currentPage * CARDS_PER_PAGE + CARDS_PER_PAGE,
  );

  const handleCategoryChange = (cat) => {
    setActiveCategory(cat);
    setCurrentPage(0);
  };

  return (
    <section
      className="w-full py-20 px-6"
      style={{ backgroundColor: "#0d1117" }}
    >
      <div className="max-w-5xl mx-auto">
        {/* Label */}
        <p
          className="text-center tracking-[0.25em] text-xs mb-3"
          style={{ color: "#c9a96e", fontFamily: "Georgia, serif" }}
        >
          TESTIMONIALS
        </p>

        {/* Heading */}
        <h2
          className="text-center text-3xl md:text-4xl italic mb-10"
          style={{
            color: "#e8dcc8",
            fontFamily: "Georgia, 'Times New Roman', serif",
            fontWeight: 400,
          }}
        >
          Hear What Our Clients Have to Say
        </h2>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategoryChange(cat)}
              className="px-5 py-2 rounded-full text-xs tracking-widest transition-all duration-300"
              style={{
                border: "1px solid",
                borderColor: activeCategory === cat ? "#c9a96e" : "#3a3a4a",
                backgroundColor:
                  activeCategory === cat ? "#c9a96e" : "transparent",
                color: activeCategory === cat ? "#0d1117" : "#9a8a7a",
                fontFamily: "Georgia, serif",
                fontWeight: activeCategory === cat ? 700 : 400,
                cursor: "pointer",
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {visibleCards.map((t, i) => (
            <div
              key={i}
              className="rounded-lg p-8 flex flex-col justify-between"
              style={{
                backgroundColor: "#131a24",
                border: "1px solid #1e2a38",
              }}
            >
              {/* Quote Icon */}
              {quote.map((quotation, index) => (
                <div
                  key={index}
                  className="relative flex items-center justify-center mb-4 text-5xl leading-none text-center"
                  style={{ color: "#c9a96e", fontFamily: "Georgia, serif" }}
                >
                  <Image
                    src={quotation.image}
                    alt={quotation.name}
                    width={32}
                    height={32}
                    className="object-contain"
                  />
                </div>
              ))}
              {/* Text */}
              <p
                className="italic text-sm text-center leading-relaxed flex-1 mb-6"
                style={{
                  color: "#c8bfb0",
                  fontFamily: "Georgia, 'Times New Roman', serif",
                }}
              >
                {t.text}
              </p>
              {/* Author */}
              <div className="flex items-center justify-center gap-3 mt-4">
                {/* Avatar Placeholder */}
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
                  style={{
                    backgroundColor: "#1e2a38",
                    border: "1px solid #2e3a4e",
                  }}
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#5a6a7a"
                    strokeWidth="1.5"
                  >
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                    <circle cx="12" cy="10" r="3" />
                    <path d="M6 21c0-3.314 2.686-6 6-6s6 2.686 6 6" />
                  </svg>
                </div>
                <div>
                  <p
                    className="text-xs tracking-widest"
                    style={{
                      color: "#e8dcc8",
                      fontFamily: "Georgia, serif",
                    }}
                  >
                    {t.name}
                  </p>
                  <p
                    className="text-xs"
                    style={{ color: "#6a7a8a", fontFamily: "Georgia, serif" }}
                  >
                    {t.subtitle}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination Dots */}
        {totalPages > 1 && (
          <div className="flex justify-center gap-2 mb-10">
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i)}
                className="rounded-full transition-all duration-300"
                style={{
                  width: i === currentPage ? "24px" : "8px",
                  height: "8px",
                  backgroundColor: i === currentPage ? "#c9a96e" : "#2e3a4e",
                  border: "none",
                  cursor: "pointer",
                }}
              />
            ))}
          </div>
        )}

        {/* CTA Button */}
        <div className="flex justify-center">
          <button
            className="inline-flex items-center gap-3 border border-[#c9a96e]/60 bg-[#C49E78] text-[#1a1a1a]/80 text-xs tracking-[0.18em] uppercase font-bold px-8 py-4 hover:border-[#c9a96e] hover:text-[#1a1a1a] transition-colors duration-300"
            style={{
              border: "1px solid #c9a96e",
              // color: "#c9a96e",
              backgroundColor: "transparent",
              fontFamily: "Georgia, serif",
              cursor: "pointer",
              letterSpacing: "0.15em",
              background: "#C49E78",
            }}
          >
            READ MORE TESTIMONIALS &rarr;
          </button>
        </div>
      </div>
    </section>
  );
}
