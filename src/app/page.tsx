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
} from "react-icons/fa";
import Image from "next/image";
import Link from "next/link";

export default function HomePage() {
  const popularServices = usePopularServices();
  return (
    <>
      <div className="min-h-screen">
        {/* Hero Section */}
        <section className=" px-4 h-[calc(100vh-20px)] flex items-center justify-center bg-neutral-100 pt-20">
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
              <div className="relative flex-1 border border-neutral-300 rounded-lg bg-white focus-within:border-gray-400 shadow-sm">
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
                  className=" group relative flex flex-col h-48 justify-end rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition-shadow border border-white/20"
                >
                  <Image
                    src={service.image}
                    width={400}
                    height={400}
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover"
                  />

                  {/* Overlay degradado para que el texto siempre sea legible */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

                  {/* Bloque glass */}
                  <div className="relative z-20 p-3 m-3 bg-neutral-600/10 backdrop-blur-md rounded-lg group-hover:m-0 transition-all duration-300 group-hover:py-4 group-hover:rounded-t-none">
                    <p className="text-white font-semibold tracking-wide">
                      {service.name}
                    </p>
                    <p className="text-sm text-gray-200">{service.count}</p>
                  </div>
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
              Porque simplificamos la manera de contratar y ofrecer servicios.
              Con Apex encontrás profesionales de confianza para todo: plomería,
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
                  <FaComments
                    className="h-6 w-6"
                    style={{ color: "#cf4f10" }}
                  />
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
              <button className="gap-2 bg-transparent flex items-center">
                <FaFilter className="h-4 w-4" />
                Filtrar por zona
              </button>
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
                      <p className="text-sm text-gray-600">
                        {provider.service}
                      </p>
                    </div>
                    <div className="bg-orange-apex px-2 py-1 rounded-lg text-sm text-white">
                      Destacado
                    </div>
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
                    <span
                      className="font-semibold"
                      style={{ color: "#1a5070" }}
                    >
                      {provider.price}
                    </span>
                    <button
                      style={{ backgroundColor: "#1a5070" }}
                      className="hover:opacity-90 text-white px-2 py-1 rounded-lg"
                    >
                      <Link href="/providers">Ver perfil</Link>
                    </button>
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
              <button className="hover:opacity-70  p-2 rounded-lg border border-blue-dark text-blue-dark cursor-pointer hover:">
                Buscar Servicios
              </button>
              <button className="hover:opacity-70 bg-transparent text-orange-apex border border-orange-apex p-2 rounded-lg cursor-pointer ">
                Ofrecer mis Servicios
              </button>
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
                <h4 className="font-semibold mb-4 text-neutral-900">
                  Servicios
                </h4>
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
                  <input placeholder="Tu email" className="text-sm" />
                  <button className="bg-orange-apex hover:bg-orange-apex/90 px-2 py-1 rounded-lg text-sm text-white cursor pointer cursor-pointer">
                    Suscribir
                  </button>
                </div>
              </div>
            </div>
            <div className="border-t mt-8 pt-8 text-center text-sm text-gray-600">
              © 2025 Apex. Todos los derechos reservados.
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}

const usePopularServices = () => {
  const popularServices = [
    {
      name: "Plomería",
      icon: <FaWrench />,
      image:
        "https://plus.unsplash.com/premium_photo-1664298589198-b15ff5382648?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      count: "150+ prestadores",
      route: "/services",
    },
    {
      name: "Clases de Guitarra",
      icon: <FaGuitar />,
      count: "80+ profesores",
      image:
        "https://plus.unsplash.com/premium_photo-1681540549623-45168929205a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fGd1aXRhcnRpc3xlbnwwfHwwfHx8MA%3D%3D",
      route: "/services",
    },
    {
      name: "Cerrajería",
      icon: <FaKey />,
      image:
        "https://plus.unsplash.com/premium_photo-1677697324819-51565a751caa?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fENlcnJhamVyJUMzJUFEYXxlbnwwfHwwfHx8MA%3D%3D",
      count: "60+ cerrajeros",
      route: "/services",
    },
    {
      name: "Electricidad",
      image:
        "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8ZWxlY3RyaWNpc3RhfGVufDB8fDB8fHww",
      icon: <FaBolt />,
      count: "120+ electricistas",
    },
    {
      name: "Limpieza",
      image:
        "https://plus.unsplash.com/premium_photo-1663011218145-c1d0c3ba3542?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Y2xlYW5pbmd8ZW58MHx8MHx8fDA%3D",
      icon: <FaBroom />,
      count: "200+ servicios",
      route: "/services",
    },
    {
      name: "Jardinería",
      image:
        "https://images.unsplash.com/photo-1668189777890-495c36095340?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8amFyZGluZXJhaXxlbnwwfHwwfHx8MA%3D%3D",
      icon: <FaLeaf />,
      count: "90+ jardineros",
      route: "/services",
    },
    {
      name: "Carpintería",
      image:
        "https://plus.unsplash.com/premium_photo-1664300494539-313eac2a6095?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Q2FycGludGVyJUMzJUFEYXxlbnwwfHwwfHx8MA%3D%3D",
      icon: <FaHammer />,
      count: "70+ carpinteros",
      route: "/services",
    },
    {
      name: "Pintura",
      image:
        "https://plus.unsplash.com/premium_photo-1664298827256-04eb817aa0ba?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8UGludG9yJTIwY2FzYXxlbnwwfHwwfHx8MA%3D%3D",
      icon: <FaPaintBrush />,
      count: "110+ pintores",
      route: "/services",
    },
  ];
  return popularServices;
};
