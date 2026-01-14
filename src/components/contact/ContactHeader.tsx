const ContactHeader = () => {
  return (
    <div className="bg-linear-to-r from-[#FDFAF7] to-[#F5F1EC] border-b border-[#EDE0D4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif text-[#7F5539] mb-4">
            Contacta con Nosotros
          </h1>
          <div className="w-32 h-1 bg-linear-to-r from-[#DDB892] to-[#9C6644] mx-auto rounded-full mb-6"></div>
          <p className="text-xl text-[#B08968] max-w-3xl mx-auto">
            Estamos aquí para ayudarte. Reserva tu cita, consulta nuestros
            horarios o visítanos en nuestra ubicación. Tu bienestar es nuestra
            prioridad.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ContactHeader;
