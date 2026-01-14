import { Link } from "react-router-dom";
import { services } from "../../data/InitialData";
import { motion } from "framer-motion";
import {
  FaSpa,
  FaLeaf,
  FaWater,
  FaMagic,
  FaHandHoldingHeart,
  FaSeedling,
  FaClock,
  FaDollarSign,
} from "react-icons/fa";

const icons = [FaSpa, FaLeaf, FaWater, FaMagic, FaHandHoldingHeart, FaSeedling];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const ServiceGrid = () => {
  return (
    <section className="bg-white">
      {services.map((service, index) => {
        const Icon = icons[index] || FaSpa;
        const isEven = index % 2 === 0;

        return (
          <motion.section
            key={service.id}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className={`relative py-14 lg:py-24 px-4 
              ${isEven ? "bg-white" : "bg-[#FDFAF7]"}`}
          >
            {/* Glow orgánico */}
            <div
              className={`absolute -z-10 top-1/2 
                ${isEven ? "-left-32" : "-right-32"} 
                w-96 h-96 bg-[#E6CCB2]/30 rounded-full blur-3xl`}
            />

            <div className="max-w-6xl mx-auto">
              <div
                className={`flex flex-col lg:flex-row items-center gap-10 lg:gap-16
                  ${isEven ? "lg:flex-row" : "lg:flex-row-reverse"}`}
              >
                {/* Imagen */}
                <motion.div
                  whileHover={{ scale: 1.03 }}
                  transition={{ duration: 0.4 }}
                  className="w-full lg:w-1/2"
                >
                  <div className="relative overflow-hidden rounded-3xl shadow-xl group">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-64 lg:h-96 object-cover 
                                 transition-transform duration-500 
                                 group-hover:scale-105"
                    />

                    {/* Overlay hover */}
                    <div
                      className="absolute inset-0 bg-[#9C6644]/70 
                                 opacity-0 group-hover:opacity-100 
                                 transition-opacity flex items-center justify-center"
                    >
                      <span className="text-white text-lg font-medium px-6 text-center">
                        Resultados visibles · Bienestar profundo
                      </span>
                    </div>

                    {/* Ícono */}
                    <div
                      className="absolute top-5 left-5 w-14 h-14 rounded-2xl 
                                 bg-linear-to-br from-[#DDB892] to-[#9C6644] 
                                 flex items-center justify-center shadow-lg"
                    >
                      <Icon className="text-white text-xl" />
                    </div>
                  </div>
                </motion.div>

                {/* Contenido */}
                <div className="w-full lg:w-1/2">
                  <div
                    className={`lg:max-w-md ${
                      isEven ? "lg:ml-auto" : "lg:mr-auto"
                    }`}
                  >
                    <div className="text-sm tracking-widest text-[#9C6644] mb-2">
                      SERVICIO 0{index + 1}
                    </div>

                    <h3 className="text-2xl lg:text-4xl font-serif text-[#7F5539] mb-4">
                      {service.title}
                    </h3>

                    <div className="w-14 h-1 bg-linear-to-r from-[#DDB892] to-[#9C6644] rounded-full mb-6" />

                    <p className="text-[#7F5539]/80 leading-relaxed mb-6">
                      {service.description}
                    </p>

                    <div className="space-y-4 mb-8">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center shadow">
                          <FaClock className="text-[#9C6644]" />
                        </div>
                        <span className="text-[#7F5539]">
                          {service.duration} por sesión
                        </span>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center shadow">
                          <FaDollarSign className="text-[#9C6644]" />
                        </div>
                        <span className="text-[#7F5539] font-medium">
                          {service.price}
                        </span>
                      </div>
                    </div>

                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-2 
                                 text-[#9C6644] font-medium 
                                 hover:text-[#7F5539] transition-colors"
                    >
                      Más información
                      <span className="transition-transform group-hover:translate-x-1">
                        →
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </motion.section>
        );
      })}
    </section>
  );
};

export default ServiceGrid;
