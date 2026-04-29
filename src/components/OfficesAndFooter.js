import Image from "next/image";
import Link from "next/link";

const footers = [
  {
    id: 1,
    image: "/images/deerdesigner1.png",
    name: "Logo",
  },
];

const offices = [
  {
    name: "DURHAM OFFICE",
    address: "3511 Shannon Road Suite 150",
    cityState: "Durham, NC, 27707",
    image: "/images/durham-office.jpg",
  },
  {
    name: "CARY OFFICE",
    address: "201 Shannon Oaks Circle Suite 100",
    cityState: "Cary, NC, 27511",
    image: "/images/cary-office.jpg",
  },
  {
    name: "WAKE FOREST OFFICE",
    address: "1740 Heritage Center Drive Suite 202",
    cityState: "Wake Forest, NC, 27587",
    image: "/images/wake-forest-office.jpg",
  },
  {
    name: "PITTSBORO OFFICE",
    address: "27 Hillsboro Street Pittsboro,",
    cityState: "NC, 27312",
    image: "/images/pittsboro-office.jpg",
  },
];

const quickLinks = [
  { label: "ABOUT US", href: "/about" },
  { label: "BLOG", href: "/blog" },
  { label: "TESTIMONIALS", href: "/testimonials" },
  { label: "RESOURCES", href: "/resources" },
  { label: "CONTACT", href: "/contact" },
  { label: "SCHEDULE A CONSULTATION", href: "/consultation" },
];

const familyLawLinks = [
  { label: "DIVORCE", href: "/divorce" },
  { label: "HIGH-ASSET DIVORCE", href: "/high-asset-divorce" },
  { label: "CHILD CUSTODY", href: "/child-custody" },
  { label: "CHILD SUPPORT", href: "/child-support" },
  { label: "PROPERTY DIVISION", href: "/property-division" },
  { label: "SPOUSAL SUPPORT", href: "/spousal-support" },
  { label: "PRENUPTIAL AGREEMENTS", href: "/prenuptial-agreements" },
  { label: "DOMESTIC VIOLENCE", href: "/domestic-violence" },
];

const estatePlanningLinks = [
  { label: "WILL AND TRUST", href: "/will-and-trust" },
  { label: "POWER OF ATTORNEY", href: "/power-of-attorney" },
];

export default function OfficesAndFooter() {
  return (
    <>
      {/* Offices Section */}
      <section
        style={{ backgroundColor: "#0d1117" }}
        className="w-full pt-16 pb-16"
      >
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {offices.map((office, i) => (
              <div key={i} className="flex flex-col">
                {/* Info Card */}
                <div
                  className="flex flex-col items-center text-center px-4 py-6"
                  style={{
                    backgroundColor: "#131a24",
                    border: "1px solid #1e2a38",
                    borderBottom: "none",
                  }}
                >
                  {/* Pin Icon */}
                  <div className="mb-3">
                    <svg
                      width="28"
                      height="28"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#c9a96e"
                      strokeWidth="1.2"
                    >
                      <circle cx="12" cy="10" r="3" />
                      <path d="M12 2C8.134 2 5 5.134 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.866-3.134-7-7-7z" />
                    </svg>
                  </div>

                  {/* Office Name */}
                  <p
                    className="text-xs tracking-widest mb-2"
                    style={{
                      color: "#e8dcc8",
                      fontFamily: "Georgia, serif",
                      letterSpacing: "0.15em",
                    }}
                  >
                    {office.name}
                  </p>

                  {/* Address */}
                  <p
                    className="text-xs leading-relaxed"
                    style={{ color: "#7a8a9a", fontFamily: "Georgia, serif" }}
                  >
                    {office.address}
                    <br />
                    {office.cityState}
                  </p>
                </div>

                {/* Image Placeholder */}
                <div
                  className="w-full overflow-hidden"
                  style={{
                    backgroundColor: "#8a9aaa",
                    aspectRatio: "4/3",
                    position: "relative",
                  }}
                >
                  {/* Placeholder graphic */}
                  <div
                    className="w-full h-full flex items-center justify-center"
                    style={{ backgroundColor: "#8a9aaa" }}
                  >
                    <svg width="60" height="48" viewBox="0 0 60 48" fill="none">
                      <rect width="60" height="48" fill="#7a8a9a" />
                      <rect
                        x="8"
                        y="6"
                        width="44"
                        height="36"
                        rx="2"
                        fill="#6a7a8a"
                      />
                      <circle cx="22" cy="18" r="5" fill="#5a6a7a" />
                      <path
                        d="M8 36 L22 22 L32 32 L40 24 L52 36Z"
                        fill="#5a6a7a"
                      />
                    </svg>
                  </div>
                  {/* Uncomment below when real images are available */}
                  {/* <Image src={office.image} alt={office.name} fill className="object-cover" /> */}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        className="w-full pt-16 pb-8 px-6"
        style={{ backgroundColor: "#0f1520" }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
            {/* Logo + Social */}
            <div className="flex flex-col gap-6">
              {/* Deer Logo SVG */}
              {footers.map((footer, index) => (
                <div
                  key={index}
                  style={{
                    position: "relative",
                    width: "120px",
                    height: "60px",
                  }}
                >
                  <Image
                    src={footer.image}
                    alt={footer.name}
                    fill
                    className="object-contain"
                  />
                </div>
              ))}
              {/* Social Icons */}
              <div className="flex gap-3">
                {/* Facebook */}
                <a
                  href="#"
                  className="w-8 h-8 rounded-full flex items-center justify-center transition-opacity hover:opacity-70"
                  style={{ border: "1px solid #3a4a5a" }}
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="#7a8a9a"
                  >
                    <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
                  </svg>
                </a>
                {/* LinkedIn */}
                <a
                  href="#"
                  className="w-8 h-8 rounded-full flex items-center justify-center transition-opacity hover:opacity-70"
                  style={{ border: "1px solid #3a4a5a" }}
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="#7a8a9a"
                  >
                    <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                </a>
                {/* YouTube */}
                <a
                  href="#"
                  className="w-8 h-8 rounded-full flex items-center justify-center transition-opacity hover:opacity-70"
                  style={{ border: "1px solid #3a4a5a" }}
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="#7a8a9a"
                  >
                    <path d="M22.54 6.42a2.78 2.78 0 00-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 001.46 6.42 29 29 0 001 12a29 29 0 00.46 5.58 2.78 2.78 0 001.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 001.95-1.96A29 29 0 0023 12a29 29 0 00-.46-5.58z" />
                    <polygon
                      points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"
                      fill="#0f1520"
                    />
                  </svg>
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <p
                className="text-xs tracking-widest mb-5"
                style={{
                  color: "#c9a96e",
                  fontFamily: "Georgia, serif",
                  letterSpacing: "0.2em",
                }}
              >
                QUICK LINKS
              </p>
              <ul className="flex flex-col gap-2">
                {quickLinks.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-xs tracking-widest transition-opacity hover:opacity-70"
                      style={{
                        color: "#7a8a9a",
                        fontFamily: "Georgia, serif",
                        textDecoration: "none",
                        letterSpacing: "0.1em",
                      }}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Family Law */}
            <div>
              <p
                className="text-xs tracking-widest mb-5"
                style={{
                  color: "#c9a96e",
                  fontFamily: "Georgia, serif",
                  letterSpacing: "0.2em",
                }}
              >
                FAMILY LAW
              </p>
              <ul className="flex flex-col gap-2">
                {familyLawLinks.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-xs tracking-widest transition-opacity hover:opacity-70"
                      style={{
                        color: "#7a8a9a",
                        fontFamily: "Georgia, serif",
                        textDecoration: "none",
                        letterSpacing: "0.1em",
                      }}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Estate Planning */}
            <div>
              <p
                className="text-xs tracking-widest mb-5"
                style={{
                  color: "#c9a96e",
                  fontFamily: "Georgia, serif",
                  letterSpacing: "0.2em",
                }}
              >
                ESTATE PLANNING
              </p>
              <ul className="flex flex-col gap-2">
                {estatePlanningLinks.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-xs tracking-widest transition-opacity hover:opacity-70"
                      style={{
                        color: "#7a8a9a",
                        fontFamily: "Georgia, serif",
                        textDecoration: "none",
                        letterSpacing: "0.1em",
                      }}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Divider */}
          <div style={{ borderTop: "1px solid #1e2a38" }} className="pt-6">
            <div className="flex flex-col md:flex-row justify-between items-center gap-3">
              {/* Left links */}
              <div className="flex gap-6">
                <Link
                  href="/privacy-policy"
                  className="text-xs tracking-widest transition-opacity hover:opacity-70"
                  style={{
                    color: "#5a6a7a",
                    fontFamily: "Georgia, serif",
                    textDecoration: "none",
                    letterSpacing: "0.1em",
                  }}
                >
                  PRIVACY POLICY
                </Link>
                <Link
                  href="/disclaimer"
                  className="text-xs tracking-widest transition-opacity hover:opacity-70"
                  style={{
                    color: "#5a6a7a",
                    fontFamily: "Georgia, serif",
                    textDecoration: "none",
                    letterSpacing: "0.1em",
                  }}
                >
                  DISCLAIMER
                </Link>
              </div>

              {/* Copyright */}
              <p
                className="text-xs tracking-widest text-center"
                style={{
                  color: "#5a6a7a",
                  fontFamily: "Georgia, serif",
                  letterSpacing: "0.08em",
                }}
              >
                © DEER DESIGNER FAMILY LAW, P.L.L.C.
              </p>

              {/* Designer credit */}
              <p
                className="text-xs tracking-widest"
                style={{
                  color: "#5a6a7a",
                  fontFamily: "Georgia, serif",
                  letterSpacing: "0.1em",
                }}
              >
                DESIGNED BY SECOND CLICK MEDIA
              </p>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
