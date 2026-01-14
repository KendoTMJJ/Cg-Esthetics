import { MessageCircle, CheckCircle } from "lucide-react";

interface WhatsAppButtonProps {
  size?: "small" | "medium" | "large";
  fullWidth?: boolean;
  withAnimation?: boolean;
  customMessage?: string;
}

const WhatsAppButton = ({
  size = "medium",
  fullWidth = false,
  withAnimation = false,
  customMessage = "¡Hola! Me gustaría reservar una cita en Cg Esthetics. ¿Podrían ayudarme con información?",
}: WhatsAppButtonProps) => {
  // Configuración
  const PHONE_NUMBER = "3012767017";
  const DEFAULT_MESSAGE = customMessage;

  const sizes = {
    small: "px-4 py-2 text-sm",
    medium: "px-6 py-3 text-base",
    large: "px-8 py-4 text-lg",
  };

  const handleWhatsAppClick = () => {
    const encodedMessage = encodeURIComponent(DEFAULT_MESSAGE);
    const whatsappUrl = `https://wa.me/${PHONE_NUMBER}?text=${encodedMessage}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");

    // Opcional: Tracking de clics
    if (typeof window !== "undefined" && (window as any).gtag) {
      (window as any).gtag("event", "whatsapp_click", {
        event_category: "contact",
        event_label: "reserva_whatsapp",
      });
    }
  };

  return (
    <div className={`${fullWidth ? "w-full" : "inline-block"}`}>
      <button
        onClick={handleWhatsAppClick}
        className={`
          ${sizes[size]}
          ${fullWidth ? "w-full" : ""}
          ${withAnimation ? "animate-pulse-slow hover:animate-none" : ""}
          bg-linear-to-r from-[#25D366] to-[#128C7E]
          hover:from-[#1DA851] hover:to-[#0D7F5C]
          text-white font-semibold rounded-full
          transition-all duration-300
          shadow-lg hover:shadow-xl
          transform hover:scale-[1.02] active:scale-[0.98]
          flex items-center justify-center gap-3
          group relative overflow-hidden
        `}
        aria-label="Reservar cita por WhatsApp"
      >
        {/* Efecto de brillo */}
        <div
          className="absolute inset-0 bg-linear-to-r from-white/0 via-white/20 to-white/0 
                      translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"
        ></div>

        <MessageCircle className="h-5 w-5" />
        <span>Reservar por WhatsApp</span>
        <CheckCircle className="h-5 w-5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </button>

      {/* Info adicional */}
      <div className="mt-2 text-center">
        <p className="text-xs text-[#B08968]">
          <span className="inline-flex items-center gap-1">
            <span className="h-2 w-2 bg-[#25D366] rounded-full animate-pulse"></span>
            En línea ahora
          </span>
        </p>
      </div>
    </div>
  );
};

export default WhatsAppButton;
