
import { FaWhatsapp } from "react-icons/fa";

const phoneNumber =
  import.meta.env.VITE_WHATSAPP_NUMBER?.trim() || "";

const hasValidNumber = /^[1-9]\d{7,14}$/.test(phoneNumber);

export default function WhatsAppButton() {
  const message =
    "Merhaba, Troy Social Club üyeliği hakkında bilgi almak istiyorum.";

  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  const styles = `
    fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))]
    sm:right-6 sm:bottom-[max(1.5rem,env(safe-area-inset-bottom))]
    z-40 flex items-center justify-center gap-2
    rounded-full bg-[#25D366] text-[#075E54]
    shadow-lg transition-all duration-300
    hover:bg-[#2BE477] hover:scale-105
    motion-reduce:transform-none
  `;

  if (!hasValidNumber) {
    return (
      <a
        href="#basvuru"
        className={`${styles} px-4 py-3`}
        aria-label="WhatsApp henüz aktif değil, başvuru formuna git"
      >
        <FaWhatsapp size={28} />

        <span className="flex flex-col text-left">
          <span className="text-[10px]">
            WhatsApp henüz aktif değil
          </span>
          <span className="text-xs font-semibold">
            Başvuru formuna git
          </span>
        </span>
      </a>
    );
  }

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp üzerinden iletişime geç"
      title="WhatsApp üzerinden iletişime geç"
      className={`${styles} h-14 w-14 sm:h-16 sm:w-16`}
    >
      <FaWhatsapp size={34} />
    </a>
  );
}
