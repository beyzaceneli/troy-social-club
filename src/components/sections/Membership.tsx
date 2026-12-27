
import { useState } from "react";
import type { FormEvent } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { useReveal } from "../../hooks/useReveal";

export default function Membership() {
  const [submitted, setSubmitted] = useState(false);
  const sectionRef = useReveal<HTMLElement>();

function handleSubmit(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();

  if (submitted || !event.currentTarget.checkValidity()) return;

  const analyticsWindow = window as Window & {
    dataLayer?: Record<string, unknown>[];
  };

  analyticsWindow.dataLayer ??= [];

  analyticsWindow.dataLayer.push({
    event: "demo_lead_success",
  });

  setSubmitted(true);
  event.currentTarget.reset();
}
  return (
    <section
      ref={sectionRef}
      id="uyelik"
      className="scroll-mt-20 bg-surface py-20 md:py-28"
    >
      <div className="site-container grid items-center gap-12 md:grid-cols-2 lg:gap-24">

        {/* Membership offer */}
        <div data-reveal>
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.25em] text-primary">
            Ön Üyelik
          </p>

          <h2 className="text-4xl font-bold leading-tight md:text-5xl">
            Yeni bir başlangıca hazır mısın?
          </h2>

          <div className="mt-10 border-y border-border py-8">
            <p className="text-sm text-muted">
              12 aylık üyelik
            </p>

            <p className="mt-2 font-heading text-5xl font-bold text-primary">
              40.000 ₺
            </p>

            <p className="mt-3 text-xs text-muted">
              Sınav senaryosu fiyatı
            </p>
          </div>
        </div>

        {/* Application form */}
        <div
          data-reveal="delay-1"
          id="basvuru"
          className="scroll-mt-28 rounded-card border border-border bg-background p-6 transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-primary/60 md:p-10"
        >
          <h3 className="text-2xl font-bold">
            Ön Üyelik Başvurusu
          </h3>

          <form
            onSubmit={handleSubmit}
            onChange={() => setSubmitted(false)}
            className="mt-8 flex flex-col gap-5"
          >
            <div>
              <label htmlFor="fullName" className="mb-2 block text-sm">
                Ad Soyad
              </label>

              <input
                id="fullName"
                name="fullName"
                type="text"
                autoComplete="name"
                required
                minLength={3}
                maxLength={100}
                placeholder="Adınız ve soyadınız"
                className="w-full rounded-button border border-border bg-surface px-4 py-3 text-foreground focus:border-primary"
              />
            </div>

            <div>
              <label htmlFor="phone" className="mb-2 block text-sm">
                Telefon
              </label>

              <input
                id="phone"
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel-national"
                required
                pattern="5[0-9]{9}"
                maxLength={10}
                placeholder="5XXXXXXXXX"
                title="Başında sıfır olmadan 10 haneli telefon numarası girin."
                className="w-full rounded-button border border-border bg-surface px-4 py-3 text-foreground focus:border-primary"
              />

              <p className="mt-2 text-xs text-muted">
                Başında sıfır olmadan giriniz.
              </p>
            </div>

            <button
              type="submit"
              className="flex items-center justify-center gap-2 rounded-button bg-primary px-6 py-4 font-semibold text-background transition-colors hover:bg-primary-hover"
            >
              Başvuruyu Gönder
              <ArrowUpRight size={18} />
            </button>

            <p className="text-xs leading-relaxed text-muted">
              Bu bir demo formudur. Bilgileriniz herhangi
              bir sunucuya gönderilmez veya kaydedilmez.
            </p>

            {submitted && (
              <div
                role="status"
                className="flex items-center gap-2 text-sm text-success"
              >
                <CheckCircle2 size={20} />
                Test başvurusu başarıyla tamamlandı.
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
