"use client";

const InstagramIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
    <circle cx="12" cy="12" r="4"/>
    <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none"/>
  </svg>
);

const LinkedinIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
    <rect width="4" height="12" x="2" y="9"/>
    <circle cx="4" cy="4" r="2"/>
  </svg>
);

const YoutubeIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/>
    <polygon points="10,15 15,12 10,9"/>
  </svg>
);

const footerLinks = {
  Company: ["About Us", "What We Do", "Products", "Careers"],
  Services: ["Retail Interiors", "Industrial Interiors", "Premium Residential", "Commercial Interiors"],
  Connect: ["Home", "Gallery", "Contact Us", "Become Our Partner"],
};

export default function Footer() {
  return (
    <footer className="bg-[#1E1C1A] pt-20 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 pb-16 border-b border-[#35322E]">
          <div className="col-span-2 md:col-span-1">
            <p
              className="text-2xl tracking-[0.2em] text-[#F5F0E8] mb-4"
              style={{ fontFamily: "var(--font-cormorant)", fontWeight: 400 }}
            >
              D2B
            </p>
            <p className="text-[10px] tracking-[0.2em] uppercase text-[#6B6560] mb-3"
              style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 300 }}>INTERIORS STUDIO</p>
            <div className="w-8 h-px bg-[#B8965A] mb-4" />
            <p
              className="text-xs text-[#6B6560] leading-relaxed mb-2"
              style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 300 }}
            >
              Tamil Nadu's trusted interior design studio. Homes, offices & commercial spaces crafted with precision.
            </p>
            <a href="https://instagram.com/d2binteriorsstudio" target="_blank" rel="noopener noreferrer"
              className="text-[10px] text-[#B8965A] hover:text-[#D4B07A] transition-colors mb-4 inline-block"
              style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 300 }}>@d2binteriorsstudio · 2,066 followers
            </a>
            <div className="flex gap-3">
              {[
                { icon: InstagramIcon, href: "#", label: "Instagram" },
                { icon: LinkedinIcon, href: "#", label: "LinkedIn" },
                { icon: YoutubeIcon, href: "#", label: "YouTube" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-8 h-8 border border-[#35322E] flex items-center justify-center text-[#6B6560] hover:border-[#B8965A] hover:text-[#B8965A] transition-all duration-300"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <p
                className="text-xs tracking-[0.2em] uppercase text-[#B8965A] mb-6"
                style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 400 }}
              >
                {category}
              </p>
              <ul className="flex flex-col gap-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-xs text-[#6B6560] hover:text-[#F5F0E8] transition-colors duration-300"
                      style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 300 }}
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p
            className="text-xs text-[#6B6560]"
            style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 300 }}
          >
            © {new Date().getFullYear()} D2B Interiors Studio. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service"].map((link) => (
              <a
                key={link}
                href="#"
                className="text-xs text-[#6B6560] hover:text-[#F5F0E8] transition-colors duration-300"
                style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 300 }}
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
