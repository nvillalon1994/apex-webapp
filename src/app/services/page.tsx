"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  FaWrench,
  FaGuitar,
  FaKey,
  FaBolt,
  FaBroom,
  FaLeaf,
  FaHammer,
  FaPaintBrush,
  FaTruck,
  FaGasPump,
  FaCouch,
  FaLaptop,
  FaCar,
  FaBook,
  FaLanguage,
  FaBullhorn,
  FaBaby,
  FaDog,
  FaCamera,
  FaPenFancy,
  FaStar,
  FaMapMarkerAlt,
  FaFilter,
  FaTimes,
} from "react-icons/fa";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

export default function ServicesPage() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const query = searchParams.get("q") || "";
  const initialCategory = searchParams.get("category") || null;
  const initialMinPrice = searchParams.get("minPrice") || "";
  const initialMaxPrice = searchParams.get("maxPrice") || "";

  const [selectedCategory, setSelectedCategory] = useState<string | null>(
    initialCategory
  );
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [minPrice, setMinPrice] = useState(initialMinPrice);
  const [maxPrice, setMaxPrice] = useState(initialMaxPrice);

  const [minPriceInput, setMinPriceInput] = useState(initialMinPrice);
  const [maxPriceInput, setMaxPriceInput] = useState(initialMaxPrice);

  const categories = [
    { name: "Plomería", icon: <FaWrench /> },
    { name: "Clases de Guitarra", icon: <FaGuitar /> },
    { name: "Cerrajería", icon: <FaKey /> },
    { name: "Electricidad", icon: <FaBolt /> },
    { name: "Limpieza", icon: <FaBroom /> },
    { name: "Jardinería", icon: <FaLeaf /> },
    { name: "Carpintería", icon: <FaHammer /> },
    { name: "Pintura", icon: <FaPaintBrush /> },
    { name: "Mudanzas", icon: <FaTruck /> },
    { name: "Gasista", icon: <FaGasPump /> },
    { name: "Tapicería y Muebles", icon: <FaCouch /> },
    { name: "Reparación de Computadoras", icon: <FaLaptop /> },
    { name: "Mecánica Automotriz", icon: <FaCar /> },
    { name: "Clases Particulares", icon: <FaBook /> },
    { name: "Traducción", icon: <FaLanguage /> },
    { name: "Marketing digital", icon: <FaBullhorn /> },
    { name: "Cuidado Infantil", icon: <FaBaby /> },
    { name: "Cuidado de Mascotas", icon: <FaDog /> },
    { name: "Fotografía", icon: <FaCamera /> },
    { name: "Diseño y Creatividad", icon: <FaPenFancy /> },
  ];

  const resultsRaw = [
    // Plomería
    {
      name: "Juan Pérez",
      category: "Plomería",
      service: "Cambio de caño",
      rating: 4.9,
      reviews: 120,
      location: "Zona Norte",
      price: "$700",
    },
    {
      name: "Sofía Torres",
      category: "Plomería",
      service: "Desatranque de cañería",
      rating: 4.7,
      reviews: 80,
      location: "Centro",
      price: "$650",
    },
    {
      name: "Federico Ruiz",
      category: "Plomería",
      service: "Cambio de caño",
      rating: 4.6,
      reviews: 95,
      location: "Zona Oeste",
      price: "$690",
    },

    // Cerrajería
    {
      name: "Pedro Gómez",
      category: "Cerrajería",
      service: "Cambio de cerradura",
      rating: 4.7,
      reviews: 60,
      location: "Zona Sur",
      price: "$500/servicio",
    },
    {
      name: "Laura Fernández",
      category: "Cerrajería",
      service: "Destrabe de cerradura",
      rating: 4.6,
      reviews: 50,
      location: "Zona Norte",
      price: "$550/servicio",
    },
    {
      name: "Marcos Díaz",
      category: "Cerrajería",
      service: "Cambio de cerradura",
      rating: 4.8,
      reviews: 70,
      location: "Centro",
      price: "$520/servicio",
    },

    // Electricidad
    {
      name: "Ana Martínez",
      category: "Electricidad",
      service: "Reparación de enchufes",
      rating: 4.8,
      reviews: 100,
      location: "Zona Oeste",
      price: "$800",
    },
    {
      name: "Valentina Herrera",
      category: "Electricidad",
      service: "Instalación de luminarias",
      rating: 4.9,
      reviews: 70,
      location: "Centro",
      price: "$900",
    },
    {
      name: "Lucía Gómez",
      category: "Electricidad",
      service: "Reparación de enchufes",
      rating: 4.8,
      reviews: 85,
      location: "Zona Este",
      price: "$880",
    },

    // Limpieza
    {
      name: "Luis Fernández",
      category: "Limpieza",
      service: "Limpieza de hogar",
      rating: 4.6,
      reviews: 150,
      location: "Centro",
      price: "$600/servicio",
    },
    {
      name: "Tomás Sánchez",
      category: "Limpieza",
      service: "Limpieza de oficina",
      rating: 4.7,
      reviews: 120,
      location: "Zona Oeste",
      price: "$620/servicio",
    },

    // Jardinería
    {
      name: "Carla Díaz",
      category: "Jardinería",
      service: "Corte de césped",
      rating: 4.9,
      reviews: 80,
      location: "Zona Norte",
      price: "$500",
    },
    {
      name: "Camila Torres",
      category: "Jardinería",
      service: "Riego de plantas",
      rating: 4.8,
      reviews: 90,
      location: "Centro",
      price: "$520",
    },

    // Carpintería
    {
      name: "Miguel Torres",
      category: "Carpintería",
      service: "Fabricación de muebles",
      rating: 4.7,
      reviews: 70,
      location: "Zona Sur",
      price: "$650",
    },
    {
      name: "Nicolás Fernández",
      category: "Carpintería",
      service: "Reparación de muebles",
      rating: 4.9,
      reviews: 100,
      location: "Zona Norte",
      price: "$680",
    },

    // Pintura
    {
      name: "Laura Sánchez",
      category: "Pintura",
      service: "Pintura de interiores",
      rating: 4.8,
      reviews: 95,
      location: "Centro",
      price: "$700",
    },
    {
      name: "Martina Rojas",
      category: "Pintura",
      service: "Pintura de exteriores",
      rating: 5.0,
      reviews: 75,
      location: "Zona Sur",
      price: "$720",
    },

    // Clases de Guitarra
    {
      name: "María López",
      category: "Clases de Guitarra",
      service: "Guitarra para principiantes",
      rating: 5.0,
      reviews: 90,
      location: "Centro",
      price: "$1500/clase",
    },
    {
      name: "Diego Castro",
      category: "Clases de Guitarra",
      service: "Guitarra avanzada",
      rating: 4.8,
      reviews: 55,
      location: "Zona Norte",
      price: "$1400/clase",
    },
    {
      name: "Carlos Mendoza",
      category: "Clases de Guitarra",
      service: "Guitarra para principiantes",
      rating: 5.0,
      reviews: 100,
      location: "Centro",
      price: "$1450/clase",
    },

    // Más categorías
    {
      name: "Lucía Ramírez",
      category: "Cuidado de Mascotas",
      service: "Paseo de perros",
      rating: 4.9,
      reviews: 60,
      location: "Zona Norte",
      price: "$500",
    },
    {
      name: "Santiago Vega",
      category: "Cuidado Infantil",
      service: "Cuidado de bebés",
      rating: 4.8,
      reviews: 70,
      location: "Centro",
      price: "$650",
    },
    {
      name: "Valeria Gómez",
      category: "Fotografía",
      service: "Fotografía de eventos",
      rating: 5.0,
      reviews: 80,
      location: "Zona Sur",
      price: "$1200/evento",
    },
  ];

  const parsePrice = (price: string) => {
    const match = price.match(/\d+/);
    return match ? parseInt(match[0]) : 0;
  };
  const normalizeString = (str: string) =>
    str
      .normalize("NFD") // separa los acentos
      .replace(/[\u0300-\u036f]/g, "") // los elimina
      .toLowerCase();
  const results = resultsRaw
    .filter(
      (r) =>
        normalizeString(r.service).includes(normalizeString(query)) ||
        normalizeString(r.name).includes(normalizeString(query)) ||
        normalizeString(r.category).includes(normalizeString(query))
    )
    .filter((r) =>
      selectedCategory
        ? normalizeString(r.category) === normalizeString(selectedCategory)
        : true
    )
    .filter((r) => {
      const priceNum = parsePrice(r.price);
      const min = minPrice ? parseInt(minPrice) : 0;
      const max = maxPrice ? parseInt(maxPrice) : Infinity;
      return priceNum >= min && priceNum <= max;
    });

  const filteredCategories = categories.filter((cat) =>
    cat.name.toLowerCase().includes(search.toLowerCase())
  );

  const updateURL = (category?: string | null, min?: string, max?: string) => {
    const params = new URLSearchParams();

    if (query) params.set("q", query);
    if (category) params.set("category", category);
    if (min) params.set("minPrice", min);
    if (max) params.set("maxPrice", max);

    router.replace(`/services?${params.toString()}`);
  };

  useEffect(() => {
    updateURL(selectedCategory, minPrice, maxPrice);
  }, [selectedCategory, minPrice, maxPrice]);

  return (
    <div className="min-h-screen ">
      <section className="py-16 px-6 ">
        <div className="container">
          <h1 className="text-4xl font-bold text-neutral-900 mb-4">
            Resultados de búsqueda
          </h1>
          {query ? (
            <p className="text-gray-600">
              Mostrando resultados para:{" "}
              <span className="font-semibold text-neutral-900">{query}</span>
            </p>
          ) : (
            <p className="text-gray-600">
              Escribe un servicio para comenzar tu búsqueda
            </p>
          )}
        </div>
      </section>

      <section className="px-6 w-[100%]">
        <div className=" grid grid-cols-1 md:grid-cols-8 gap-8 w-full ">
          <aside className="md:col-span-2 ">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <FaFilter /> Filtros
            </h2>

            <div className="flex flex-wrap gap-2 mb-4">
              {selectedCategory && (
                <span className="flex items-center gap-1 bg-[#1A5070] text-white px-3 py-1 rounded-full text-sm">
                  {selectedCategory}
                  <FaTimes
                    className="cursor-pointer"
                    onClick={() => setSelectedCategory(null)}
                  />
                </span>
              )}
              {minPrice && (
                <span className="flex items-center gap-1 bg-[#1A5070] text-white px-3 py-1 rounded-full text-sm">
                  Mínimo: ${minPrice}
                  <FaTimes
                    className="cursor-pointer"
                    onClick={() => setMinPrice("")}
                  />
                </span>
              )}
              {maxPrice && (
                <span className="flex items-center gap-1 bg-[#1A5070] text-white px-3 py-1 rounded-full text-sm">
                  Máximo: ${maxPrice}
                  <FaTimes
                    className="cursor-pointer"
                    onClick={() => setMaxPrice("")}
                  />
                </span>
              )}
            </div>

            <div className="relative mb-4">
              <button
                type="button"
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-left bg-white shadow-sm"
              >
                {selectedCategory || "Selecciona una categoría"}
              </button>
              {dropdownOpen && (
                <div className="absolute mt-1 w-full bg-white border border-gray-200 rounded-lg shadow-lg z-10">
                  <div className="p-2 border-b border-gray-200">
                    <input
                      type="text"
                      placeholder="Buscar..."
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      className="w-full border border-gray-300 rounded-md px-2 py-1"
                    />
                  </div>
                  <ul className="max-h-48 overflow-y-auto">
                    {filteredCategories.length > 0 ? (
                      filteredCategories.map((cat, i) => (
                        <li
                          key={i}
                          onClick={() => {
                            setSelectedCategory(cat.name);
                            setDropdownOpen(false);
                            setSearch("");
                          }}
                          className="px-3 py-2 cursor-pointer hover:bg-blue-50"
                        >
                          {cat.name}
                        </li>
                      ))
                    ) : (
                      <li className="px-3 py-2 text-gray-400">
                        No hay resultados
                      </li>
                    )}
                  </ul>
                </div>
              )}
            </div>

            <div className="mb-4">
              <label className="block text-sm text-gray-600 mb-1">
                Precio mínimo
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  value={minPriceInput}
                  onChange={(e) => setMinPriceInput(e.target.value)}
                  placeholder="Ej: 500"
                  className="flex-1 border border-gray-300 rounded-lg px-3 py-2"
                />
                <button
                  onClick={() => setMinPrice(minPriceInput)}
                  className="px-3 py-2 bg-[#1a5070] text-white rounded-lg hover:opacity-90"
                >
                  ➤
                </button>
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-sm text-gray-600 mb-1">
                Precio máximo
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  value={maxPriceInput}
                  onChange={(e) => setMaxPriceInput(e.target.value)}
                  placeholder="Ej: 2000"
                  className="flex-1 border border-gray-300 rounded-lg px-3 py-2"
                />
                <button
                  onClick={() => setMaxPrice(maxPriceInput)}
                  className="px-3 py-2 bg-[#1a5070] text-white rounded-lg hover:opacity-90"
                >
                  ➤
                </button>
              </div>
            </div>
          </aside>

          <div className="md:col-span-6">
            {results.length > 0 ? (
              <div className="grid md:grid-cols-2 gap-6">
                {results.map((provider, index) => (
                  <div
                    key={index}
                    className="flex flex-col px-6 py-6 rounded-xl border border-neutral-300 hover:border-neutral-400 shadow-sm hover:shadow shadow-neutral-400 group"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <div className="w-12 h-12 relative rounded-full overflow-hidden shadow-lg">
                          <Image
                            src="https://plus.unsplash.com/premium_photo-1689568126014-06fea9d5d341?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                            alt="Prestador"
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div>
                        <h3 className="text-lg font-semibold text-neutral-900">
                          {provider.service}
                        </h3>
                        <p className="text-sm text-gray-600">
                          {provider.name}, {provider.category}
                        </p>

                        </div>
                      
                      </div>
                      <Badge
                        variant="secondary"
                        style={{ backgroundColor: "#cf4f10", color: "white" }}
                      >
                        Destacado
                      </Badge>
                    </div>

                    <div className="flex items-center gap-2 mb-4">
                      <FaStar className="h-4 w-4 text-yellow-400" />
                      <span className="font-medium">{provider.rating}</span>
                      <span className="text-sm text-gray-600">
                        ({provider.reviews} reseñas)
                      </span>
                    </div>
                    <div className="flex items-center gap-2 mb-4">
                      <p className="text-sm font-medium">Cambio de caño y arreglos</p>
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
                      <Button
                        size="sm"
                        style={{ backgroundColor: "#1a5070" }}
                        className="hover:opacity-90 text-white"
                      >
                        <Link href="/providers">Contratar</Link>
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-600">No se encontraron resultados.</p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
