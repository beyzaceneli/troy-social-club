
import { ArrowDown, ArrowUpRight } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="anasayfa"
      className="relative isolate flex min-h-svh items-center overflow-hidden bg-background"
    >
      {/* Background */}
      <img
       src="/images/hero-bg.webp"
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        className="absolute inset-0 -z-30 h-full w-full object-cover object-[65%_center] md:object-center"
      />

      {/* Gradient overlays */}
      <div className="absolute inset-0 -z-20 bg-linear-to-r from-background via-background/55 to-background/20" />

      <div className="absolute inset-0 -z-10 bg-linear-to-t from-background/90 via-transparent to-background/30" />

      {/* Content */}
      <div className="site-container pb-28 pt-32 md:py-36">

        <div className="max-w-4xl">

         <p className="mb-6 text-xs font-semibold uppercase tracking-[0.25em] text-primary animate-fade-up">
  Çanakkale · Ön Üyelik
</p>

          <h1 className="animate-fade-up animation-delay-100 font-heading text-[clamp(2.8rem,5.5vw,5.5rem)] font-bold leading-[1.05] tracking-tight">
           Potansiyelini Keşfet
            <span className="block text-primary">
             Spor Sadece Bir Hobi Değil, Bir Yaşam Tarzıdır
            </span>
          </h1>

          <p className="animate-fade-up animation-delay-200 mt-6 max-w-xl text-base leading-relaxed text-foreground/75 md:text-lg">
           Son teknoloji ekipmanlar ve uzman kadromuzla benzersiz bir deneyim sizi bekliyor.
          </p>

          <div className="animate-fade-up animation-delay-300 mt-9 flex flex-col items-stretch gap-4 sm:flex-row sm:items-center">

            <a
              href="#basvuru"
              className=" group transition-all duration-300 inline-flex items-center justify-center gap-3 rounded-button bg-primary px-7 py-4 font-semibold text-background transition-colors hover:bg-primary-hover"
            >
              Ön Üyelik Başvurusu
              <ArrowUpRight
  size={20}
  className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 motion-reduce:transform-none"
/>
            </a>

            <a
              href="#kulup"
              className="inline-flex items-center justify-center gap-3 rounded-button border border-foreground/40 px-7 py-4 font-medium transition-colors hover:border-primary hover:text-primary"
            >
              Kulübü Keşfet
              <ArrowDown size={18} />
            </a>

          </div>
        </div>

      </div>

      <span className="absolute bottom-4 right-6 text-[10px] text-foreground/60">
        Konsept görsel
      </span>
    </section>
  );
}
