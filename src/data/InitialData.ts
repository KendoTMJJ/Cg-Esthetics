import { CalendarCheck, ShieldCheck, Users, Star } from "lucide-react";
export const services = [
  {
    id: 1,
    title: "Masajes",
    description:
      "Masajes terapéuticos y relajantes diseñados para aliviar el estrés, reducir la tensión muscular y mejorar el bienestar general.",
    duration: "60 min",
    price: "Desde $50.000 COP",
    image:
      "https://res.cloudinary.com/dydc6q2fr/image/upload/v1768431336/Masajes_vrmshu.png",
  },
  {
    id: 2,
    title: "Desintoxicación Iónica",
    description:
      "Tratamiento terapéutico que ayuda a eliminar toxinas del cuerpo mediante ionización, promoviendo equilibrio y bienestar.",
    duration: "45 min",
    price: "Desde $50.000 COP",
    image:
      "https://res.cloudinary.com/dydc6q2fr/image/upload/v1768431339/Desintixicaci%C3%B3n_whbxsx.png",
  },
  {
    id: 3,
    title: "Tratamientos Faciales",
    description:
      "Procedimientos especializados para rejuvenecer, hidratar y mejorar la textura de la piel del rostro.",
    duration: "60 min",
    price: "Desde $50.000 COP",
    image:
      "https://res.cloudinary.com/dydc6q2fr/image/upload/v1768431321/t_Faciales_zjwsjy.jpg",
  },
  {
    id: 4,
    title: "Tratamientos Corporales",
    description:
      "Tratamientos estéticos enfocados en moldear, tonificar y mejorar la apariencia corporal.",
    duration: "60 min",
    price: "Desde $50.000 COP",
    image: "/tratamiento-corporal.jpg",
  },
  {
    id: 5,
    title: "Tratamientos Capilares",
    description:
      "Cuidado especializado del cuero cabelludo y cabello para fortalecer, nutrir y estimular su crecimiento.",
    duration: "60 min",
    price: "Desde $50.000 COP",
    image: "/tratamiento-capilar.jpg",
  },
  {
    id: 6,
    title: "Limpiezas Faciales",
    description:
      "Limpieza profunda que elimina impurezas, puntos negros y células muertas para una piel fresca y saludable.",
    duration: "60 min",
    price: "Desde $50.000 COP",
    image: "/Faciales.jpeg",
  },
];

export const benefits = [
  {
    icon: CalendarCheck,
    title: "Reservas Flexibles",
    description: "Agenda según tu disponibilidad",
  },
  {
    icon: ShieldCheck,
    title: "Profesionales Certificados",
    description: "Expertos en cada tratamiento",
  },
  {
    icon: Users,
    title: "Atención Personalizada",
    description: "Diseñamos tu experiencia única",
  },
  {
    icon: Star,
    title: "Productos Premium",
    description: "Marcas de alta calidad y efectividad",
  },
];

export const teamMember = {
  name: "Catalina Tobito",
  role: "Directora & Especialista Facial",
  image:
    "https://res.cloudinary.com/dydc6q2fr/image/upload/v1768431320/personal_u4z0uy.jpg",
  certifications: [
    "Estética Corporal",
    "Estética con Aparatología Corporal",
    "Cosmetología con Aparatología Facial",
    "Auxiliar de Kinesiología",
    "Masoterapia",
    "Masajista Profesional",
  ],
  experience: "10+ años",
  description:
    "Fundadora de Cg Esthetics con una pasión por combinar ciencia y cuidado personal. Especializada en dermatología estética avanzada, Catalina se dedica a crear tratamientos personalizados que respetan la individualidad de cada piel. Su enfoque va más allá de lo estético, buscando siempre el bienestar integral de sus clientas.",
  email: "maria@cgesthetics.com", // Mantenido para uso futuro
  phone: "+57 301 2767017",
  specialties: [
    "Tratamientos Faciales Personalizados",
    "Dermatología Estética",
    "Medicina Antienvejecimiento",
    "Asesoramiento en Cuidado de la Piel",
  ],
};
