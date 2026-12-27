
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const navLinks = [
  { label: "Kulüp", href: "#kulup" },
  { label: "Üyelik", href: "#uyelik" },
  { label: "SSS", href: "#sss" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/50 bg-background/70 backdrop-blur-xl">

      <div className="site-container flex items-center justify-between gap-6 py-4 md:py-6">

        {/* Logo */}
        <a href="#anasayfa" className="flex flex-col">
          <span className="font-heading text-2xl font-extrabold leading-none tracking-[0.15em]">
            TROY
          </span>

          <span className="mt-1 text-[9px] font-medium tracking-[0.35em] text-primary">
            SOCIAL CLUB
          </span>
        </a>

        {/* Desktop navigation */}
        <nav
          aria-label="Ana navigasyon"
          className="hidden items-center gap-10 md:flex"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-2 text-sm font-medium text-muted transition-colors after:absolute after:inset-x-0 after:-bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-primary after:transition-transform after:duration-300 hover:text-foreground hover:after:scale-x-100"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <a
          href="#basvuru"
          className="group hidden items-center gap-2 rounded-button bg-primary px-5 py-3 text-sm font-semibold text-background transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary-hover md:inline-flex"
        >
          Ön Üyelik
          <ArrowUpRight size={17} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>

        {/* Mobile menu button */}
        <button
          type="button"
          className="p-2 text-foreground md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Menüyü kapat" : "Menüyü aç"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>

      </div>

      {/* Mobile navigation */}
      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobil navigasyon"
          className="border-t border-border bg-background md:hidden"
        >
          <div className="site-container flex flex-col gap-6 py-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-lg text-muted hover:text-foreground"
              >
                {link.label}
              </a>
            ))}

            <a
              href="#basvuru"
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-center gap-2 rounded-button bg-primary px-6 py-4 font-semibold text-background"
            >
              Ön Üyelik Başvurusu
              <ArrowUpRight size={18} />
            </a>
          </div>
        </nav>
      )}

    </header>
  );
}
