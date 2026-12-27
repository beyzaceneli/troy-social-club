
import { ArrowUp } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="site-container py-10">

        <div className="flex items-center justify-between gap-6">

          <a href="#anasayfa" className="flex flex-col">
            <span className="font-heading text-2xl font-extrabold tracking-[0.15em]">
              TROY
            </span>

            <span className="text-[9px] tracking-[0.35em] text-primary">
              SOCIAL CLUB
            </span>
          </a>

          <a
            href="#anasayfa"
            className="group flex items-center gap-2 text-sm text-primary"
          >
            Yukarı çık
            <ArrowUp size={16} className="transition-transform duration-300 group-hover:-translate-y-1" />
          </a>

        </div>

        <div className="mt-8 flex flex-col justify-between gap-3 border-t border-border pt-6 text-xs text-muted sm:flex-row">
          <p>© {new Date().getFullYear()} Troy Social Club</p>
          <p>Değerlendirme amaçlı demo çalışmasıdır.</p>
        </div>

      </div>
    </footer>
  );
}
