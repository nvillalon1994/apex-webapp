import { Button } from "@/components/ui/button";

import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  FaSearch,
  FaMapMarkerAlt,
  FaStar,
  FaClock,
  FaComments,
  FaFilter,
  FaWrench,
  FaGuitar,
  FaKey,
  FaBolt,
  FaBroom,
  FaLeaf,
  FaHammer,
  FaPaintBrush,
  FaBell,
  FaEnvelope,
  FaUser,
} from "react-icons/fa";
import Image from "next/image";
import Link from "next/link";

export default function HomePage() {
  const popularServices = usePopularServices();
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className=" px-4 h-[calc(100vh-20px)] flex items-center justify-center bg-neutral-100">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-neutral-900 mb-6">
            Encuentra Servicios <br />
            <span style={{ color: "#1a5070" }}>Confiables Cerca de Ti</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Conectamos con los mejores prestadores de servicios en tu zona.
            Desde plomería hasta clases de guitarra.
          </p>

          {/* Search Bar */}
          <form
            action="/services"
            method="get"
            className="flex gap-2 w-full max-w-md mx-auto mb-12 items-center"
          >
            <div className="relative flex-1 border border-neutral-300 rounded-lg focus-within:border-gray-400 shadow-sm">
              <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-6 w-6" />
              <input
                type="search"
                name="q" // 👈 Esto es lo que hace que se cree ?q=valor
                placeholder="¿Qué servicio necesitas?"
                className="w-full pl-12 pr-4 py-2.5 text-xl border-none outline-none focus:ring-0 focus:outline-none focus:border-none"
              />
            </div>

            <button
              type="submit" // 👈 para que envíe el form
              style={{ backgroundColor: "#1a5070" }}
              className="hover:opacity-90 text-white text-xl py-2.5 px-4 rounded-lg "
            >
              Buscar
            </button>
          </form>
        </div>
      </section>

      {/* Service Categories */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="container mx-auto">
          <h2 className=" font-bold text-center mb-12 text-neutral-900">
            Servicios Populares
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {popularServices.map((service, index) => (
              <div
                key={index}
                className="flex flex-col px-6 py-12 rounded-xl items-center justify-center gap-3 border border-neutral-300 hover:border-neutral-400 shadow-sm hover:shadow shadow-neutral-400 group"
              >
                <span className="text-3xl text-blue-dark transition-transform duration-300 group-hover:scale-125">
                  {service.icon}
                </span>
                <p className="text-black font-medium">{service.name}</p>
                <p className="text-sm">{service.count}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <h2 className=" font-bold text-center text-neutral-900">
            ¿Por qué elegir Apex?
          </h2>
          <p className=" text-center max-w-4xl m-auto pt-8 mb-12">
            Porque simplificamos la manera de contratar y ofrecer servicios. Con
            Apex encontrás profesionales de confianza para todo: plomería,
            cerrajería, clases de guitarra y mucho más. Rápido, seguro y sin
            vueltas.
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="flex flex-col px-6 py-6 h-60 rounded-xl border border-neutral-300 hover:border-neutral-400 shadow-sm hover:shadow shadow-neutral-400 group">
              <div
                className="h-12 w-12 rounded-lg flex items-center justify-center mb-5"
                style={{ backgroundColor: "#1a507020" }}
              >
                <FaStar className="h-6 w-6" style={{ color: "#1a5070" }} />
              </div>
              <p className="text-black font-semibold text-xl mb-2 ">
                Sistema de Ranking
              </p>
              <p className="text-base text-neutral-800">
                Calificaciones reales de usuarios para que elijas al mejor
                prestador
              </p>
            </div>

            <div className="flex flex-col px-6 py-6 h-60 rounded-xl border border-neutral-300 hover:border-neutral-400 shadow-sm hover:shadow shadow-neutral-400 group">
              <div
                className="h-12 w-12 rounded-lg flex items-center justify-center mb-5"
                style={{ backgroundColor: "#cf4f1020" }}
              >
                <FaComments className="h-6 w-6" style={{ color: "#cf4f10" }} />
              </div>
              <p className="text-black font-semibold text-xl mb-2 ">
                Mensajes Personalizados
              </p>
              <p className="text-base text-neutral-800">
                Comunícate directamente con tu prestador antes y durante el
                servicio
              </p>
            </div>

            <div className="flex flex-col px-6 py-6 h-60 rounded-xl border border-neutral-300 hover:border-neutral-400 shadow-sm hover:shadow shadow-neutral-400 group">
              <div
                className="h-12 w-12 rounded-lg flex items-center justify-center mb-4"
                style={{ backgroundColor: "#1a507020" }}
              >
                <FaClock className="h-6 w-6" style={{ color: "#1a5070" }} />
              </div>
              <p className="text-black font-semibold text-xl mb-2 ">
                Avisos de Llegada
              </p>
              <p className="text-base text-neutral-800">
                Recibe notificaciones cuando tu prestador esté en camino
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Top Rated Providers */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="container mx-auto">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-3xl font-bold text-neutral-900">
              Prestadores Destacados
            </h2>
            <Button variant="outline" className="gap-2 bg-transparent">
              <FaFilter className="h-4 w-4" />
              Filtrar por zona
            </Button>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                name: "Carlos Mendoza",
                service: "Plomería",
                rating: 4.9,
                reviews: 127,
                location: "Zona Norte",
                price: "Desde $800/hora",
              },
              {
                name: "Ana García",
                service: "Clases de Guitarra",
                rating: 5.0,
                reviews: 89,
                location: "Centro",
                price: "Desde $1200/clase",
              },
              {
                name: "Miguel Torres",
                service: "Cerrajería",
                rating: 4.8,
                reviews: 156,
                location: "Zona Sur",
                price: "Desde $600/servicio",
              },
            ].map((provider, index) => (
              <div
                key={index}
                className="flex flex-col px-6 py-6 rounded-xl border border-neutral-300 hover:border-neutral-400 shadow-sm hover:shadow shadow-neutral-400 group"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-lg font-semibold text-neutral-900">
                      {provider.name}
                    </h3>
                    <p className="text-sm text-gray-600">{provider.service}</p>
                  </div>
                  <Badge
                    variant="secondary"
                    style={{ backgroundColor: "#cf4f10", color: "white" }}
                  >
                    Destacado
                  </Badge>
                </div>

                <div className="flex items-center gap-2 mb-2">
                  <FaStar className="h-4 w-4 text-yellow-400" />
                  <span className="font-medium">{provider.rating}</span>
                  <span className="text-sm text-gray-600">
                    ({provider.reviews} reseñas)
                  </span>
                </div>

                <div className="flex items-center gap-2 mb-2">
                  <FaMapMarkerAlt className="h-4 w-4 text-gray-600" />
                  <span className="text-sm">{provider.location}</span>
                </div>

                <div className="flex items-center justify-between mt-2">
                  <span className="font-semibold" style={{ color: "#1a5070" }}>
                    {provider.price}
                  </span>
                  <Button
                    size="sm"
                    style={{ backgroundColor: "#1a5070" }}
                    className="hover:opacity-90 text-white"
                  >
                    <Link href="/providers">Ver perfil</Link>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6 text-neutral-900">
            ¿Listo para encontrar tu servicio ideal?
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Únete a miles de usuarios que ya confían en Apex para sus
            necesidades de servicios
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              style={{ backgroundColor: "#1a5070" }}
              className="hover:opacity-90 text-white"
            >
              Buscar Servicios
            </Button>
            <Button
              size="lg"
              variant="outline"
              style={{ borderColor: "#cf4f10", color: "#cf4f10" }}
              className="hover:bg-orange-50 bg-transparent"
            >
              Ofrecer mis Servicios
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-12 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Image
                  src="/images/logo-apex.png"
                  alt=""
                  width={160}
                  height={250}
                  className="object-contain"
                />
              </div>
              <p className="text-sm text-gray-600">
                Conectando servicios confiables en tu zona
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-neutral-900">Servicios</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>
                  <a href="#" className="hover:text-neutral-900">
                    Plomería
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-neutral-900">
                    Electricidad
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-neutral-900">
                    Clases
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-neutral-900">
                    Limpieza
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-neutral-900">Empresa</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>
                  <a href="#" className="hover:text-neutral-900">
                    Acerca de
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-neutral-900">
                    Contacto
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-neutral-900">
                    Términos
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-neutral-900">
                    Privacidad
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-neutral-900">
                Newsletter
              </h4>
              <p className="text-sm text-gray-600 mb-4">
                Recibe las mejores ofertas de servicios
              </p>
              <div className="flex gap-2">
                <Input placeholder="Tu email" className="text-sm" />
                <Button
                  size="sm"
                  style={{ backgroundColor: "#cf4f10" }}
                  className="hover:opacity-90 text-white"
                >
                  Suscribir
                </Button>
              </div>
            </div>
          </div>
          <div className="border-t mt-8 pt-8 text-center text-sm text-gray-600">
            © 2025 Apex. Todos los derechos reservados.
          </div>
        </div>
      </footer>
    </div>
  );
}

const usePopularServices = () => {
  const popularServices = [
    {
      name: "Plomería",
      icon: <FaWrench />,
      count: "150+ prestadores",
      route: "/services",
    },
    {
      name: "Clases de Guitarra",
      icon: <FaGuitar />,
      count: "80+ profesores",
      route: "/services",
    },
    {
      name: "Cerrajería",
      icon: <FaKey />,
      count: "60+ cerrajeros",
      route: "/services",
    },
    {
      name: "Electricidad",
      icon: <FaBolt />,
      count: "120+ electricistas",
    },
    {
      name: "Limpieza",
      icon: <FaBroom />,
      count: "200+ servicios",
      route: "/services",
    },
    {
      name: "Jardinería",
      icon: <FaLeaf />,
      count: "90+ jardineros",
      route: "/services",
    },
    {
      name: "Carpintería",
      icon: <FaHammer />,
      count: "70+ carpinteros",
      route: "/services",
    },
    {
      name: "Pintura",
      icon: <FaPaintBrush />,
      count: "110+ pintores",
      route: "/services",
    },
  ];
  return popularServices;
};
