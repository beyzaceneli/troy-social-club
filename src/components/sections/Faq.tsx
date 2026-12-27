
import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { useReveal } from "../../hooks/useReveal";

const faqs = [
  {
    question: "Üyelik süresi ne kadar?",
    answer: "Sınav senaryosuna göre üyelik süresi 12 aydır.",
  },
  {
    question: "Kulüp ne zaman açılacak?",
    answer: "Kesin açılış tarihi henüz belirtilmemiştir.",
  },
  {
    question: "Ön üyelik başvurusu nasıl yapılır?",
    answer:
      "Ön başvuru formu üzerinden demo başvuru işlemini tamamlayabilirsiniz.",
  },
  {
    question: "Ön başvuru sırasında ödeme yapılması gerekiyor mu?",
    answer:
      "Bu demo sayfası herhangi bir ödeme almamaktadır.",
  },
];

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const sectionRef = useReveal<HTMLElement>();

  return (
    <section ref={sectionRef} id="sss" className="scroll-mt-20 py-20 md:py-28">
      <div className="site-container flex flex-col gap-10">

      <div data-reveal className="text-center">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-primary">
            Sık Sorulan Sorular
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">
            Merak edilenler.
          </h2>
        </div>

        <div data-reveal="delay-1">
          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;

            return (
              <div
                key={faq.question}
                className="border-b border-border transition-colors duration-300 hover:border-primary/60"
              >
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${index}`}
                    onClick={() =>
                      setActiveIndex(isOpen ? null : index)
                    }
                    className="flex w-full items-center justify-between gap-4 py-6 text-left font-medium"
                  >
                    {faq.question}

                    {isOpen ? (
                      <Minus className="shrink-0 text-primary transition-transform duration-300" />
                    ) : (
                      <Plus className="shrink-0 text-primary transition-transform duration-300" />
                    )}
                  </button>
                </h3>

                <div id={`faq-answer-${index}`} hidden={!isOpen}>
                  <p className="pb-6 leading-relaxed text-muted">
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
