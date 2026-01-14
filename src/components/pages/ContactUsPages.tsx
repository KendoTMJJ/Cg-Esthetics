import { MessageCircle, Clock, MapPin, CheckCircle } from "lucide-react";
import {
  BusinessHours,
  ContactHeader,
  LocationMap,
  SEO,
  WhatsAppButton,
} from "../contact";

const ContactUsPage = () => {
  return (
    <div className="min-h-screen bg-linear-to-b from-white to-[#FDFAF7]">
      <SEO
        title="Contacto | Cg Esthetics"
        description="Reserva tu cita, conoce nuestros horarios y ubicación en Duitama, Boyacá. Contacta con Cg Esthetics para tu bienestar y belleza."
      />

      {/* Header de contacto */}
      <ContactHeader />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        {/* Grid principal */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Columna izquierda: Información de contacto */}
          <div className="space-y-8">
            {/* WhatsApp Button (Centro de atención) */}
            <div className="text-center">
              <h2 className="text-2xl font-serif text-[#7F5539] mb-6">
                Reserva tu cita ahora
              </h2>
              <WhatsAppButton size="large" fullWidth withAnimation />
              <p className="mt-4 text-[#B08968] text-sm">
                Respuesta en menos de 15 minutos durante horario laboral
              </p>
            </div>

            {/* Información de contacto */}
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-[#EDE0D4]">
              <h3 className="text-xl font-serif text-[#7F5539] mb-6">
                Información de contacto
              </h3>

              <div className="space-y-4">
                <div>
                  <p className="text-sm font-medium text-[#9C6644]">Teléfono</p>
                  <a
                    href="tel:+573012767017"
                    className="text-lg text-[#7F5539] hover:text-[#9C6644] transition-colors"
                  >
                    +57 301 276 7017
                  </a>
                  <p className="text-sm text-[#B08968] mt-1">
                    Horario de llamadas: 9:00 am - 6:00 pm
                  </p>
                </div>

                <div>
                  <p className="text-sm font-medium text-[#9C6644]">
                    Dirección
                  </p>
                  <div className="space-y-1">
                    <p className="text-lg text-[#7F5539]">Cra. 9a #14-45</p>
                    <p className="text-[#B08968]">Duitama, Boyacá, Colombia</p>
                    <p className="text-sm text-[#B08968] mt-1">
                      Zona céntrica, fácil acceso y estacionamiento cercano
                    </p>
                  </div>
                </div>
              </div>

              {/* Nota sobre métodos de contacto */}
              <div className="mt-6 pt-4 border-t border-[#EDE0D4]">
                <p className="text-sm text-[#7F5539]">
                  <span className="font-medium">Recomendación:</span> Para una
                  respuesta más rápida, te sugerimos contactarnos por WhatsApp.
                </p>
              </div>
            </div>

            {/* Horarios */}
            <BusinessHours />
          </div>

          {/* Columna derecha: Mapa y formulario */}
          <div className="space-y-8">
            {/* Mapa */}
            <LocationMap />
          </div>
        </div>

        {/* Información adicional */}
        <div className="mt-12 pt-8 border-t border-[#EDE0D4]">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-6 bg-white rounded-xl border border-[#EDE0D4]">
              <div className="flex justify-center mb-2">
                <MessageCircle className="h-8 w-8 text-[#9C6644]" />
              </div>
              <h4 className="font-serif text-[#7F5539] mb-2">
                WhatsApp Rápido
              </h4>
              <p className="text-[#B08968] text-sm">
                Reserva instantánea y respuesta en minutos
              </p>
            </div>

            <div className="text-center p-6 bg-white rounded-xl border border-[#EDE0D4]">
              <div className="flex justify-center mb-2">
                <Clock className="h-8 w-8 text-[#9C6644]" />
              </div>
              <h4 className="font-serif text-[#7F5539] mb-2">
                Horario Flexible
              </h4>
              <p className="text-[#B08968] text-sm">
                Adaptamos el horario según tu disponibilidad
              </p>
            </div>

            <div className="text-center p-6 bg-white rounded-xl border border-[#EDE0D4]">
              <div className="flex justify-center mb-2">
                <MapPin className="h-8 w-8 text-[#9C6644]" />
              </div>
              <h4 className="font-serif text-[#7F5539] mb-2">
                Fácil Ubicación
              </h4>
              <p className="text-[#B08968] text-sm">
                Centro de Duitama con excelente acceso
              </p>
            </div>
          </div>

          {/* Instrucciones importantes */}
          <div className="mt-8 p-6 bg-linear-to-r from-[#FDFAF7] to-[#F5F1EC] rounded-xl border border-[#EDE0D4]">
            <h4 className="font-serif text-[#7F5539] mb-4 text-center">
              ¿Cómo reservar tu cita?
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-10 h-10 bg-[#9C6644] text-white rounded-full mb-2">
                  1
                </div>
                <p className="text-sm text-[#7F5539] font-medium">
                  Haz clic en el botón de WhatsApp
                </p>
              </div>
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-10 h-10 bg-[#9C6644] text-white rounded-full mb-2">
                  2
                </div>
                <p className="text-sm text-[#7F5539] font-medium">
                  Envía tu solicitud de reserva
                </p>
              </div>
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-10 h-10 bg-[#9C6644] text-white rounded-full mb-2">
                  3
                </div>
                <p className="text-sm text-[#7F5539] font-medium">
                  Recibe confirmación en minutos
                </p>
                <div className="flex justify-center mt-2">
                  <CheckCircle className="h-4 w-4 text-[#25D366]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUsPage;
