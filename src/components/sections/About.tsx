
import { useReveal } from "../../hooks/useReveal";

export default function About() {
  const sectionRef = useReveal<HTMLElement>();

  return (
    <section
      ref={sectionRef}
      id="kulup"
      className="scroll-mt-20 border-b border-border py-20 md:py-28"
    >
      <div className="site-container">

        <p data-reveal className="mb-8 text-xs font-semibold uppercase tracking-[0.25em] text-primary">
          Troy Social Club hakkında
        </p>

        <div className="grid items-center gap-8 md:grid-cols-2 md:gap-20">

          <h2 data-reveal className="font-heading text-4xl font-bold leading-tight md:text-5xl">
            Bir spor salonundan
            <span className="block text-primary">
              daha fazlası.
            </span>
          </h2>

          <div data-reveal="delay-1">
            <p className="text-lg leading-relaxed text-muted">
              Sporu günlük yaşamın bir parçası haline getiren,
              hareketi ve sosyal yaşamı aynı çatı altında
              buluşturan yeni bir kulüp konsepti.
            </p>

            <p className="mt-6 font-medium text-primary">
              Çanakkale'de çok yakında.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
