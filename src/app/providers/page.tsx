"use client";

import Image from "next/image";
import { FaStar } from "react-icons/fa";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import CarouselJobsDone from "@/components/General/CarouselJobsDone";

const trabajosEjemplo = [
  "/images/trabajo1.png",
  "/images/trabajo2.png",
  "/images/trabajo3.png",
  "/images/trabajo4.png",
];

const calificacionesEjemplo = [
  {
    name: "Juan Pérez",
    rating: 5,
    comment: "Excelente trabajo, muy puntual y profesional.",
  },
  {
    name: "María López",
    rating: 4,
    comment: "Muy buena atención, recomendable.",
  },
  { name: "Pedro Gómez", rating: 5, comment: "Super eficiente y amable." },
];

export default function PrestadorProfile() {
  const [sliderIndex, setSliderIndex] = useState(0);

  const prevSlide = () =>
    setSliderIndex((i) => (i === 0 ? trabajosEjemplo.length - 1 : i - 1));
  const nextSlide = () =>
    setSliderIndex((i) => (i === trabajosEjemplo.length - 1 ? 0 : i + 1));

  return (
    <div className="mx-auto pb-20 px-12 pt-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-center md:items-start gap-8 mb-12">
        <div className="w-48 h-48 relative rounded-full overflow-hidden shadow-lg">
          <Image
            src="https://plus.unsplash.com/premium_photo-1689568126014-06fea9d5d341?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="Prestador"
            fill
            className="object-cover"
          />
        </div>
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-3xl font-bold text-blue-dark mb-3">
            Carlos Mendoza
          </h1>
          <div className="flex flex-wrap gap-2 justify-center md:justify-start mb-4">
            <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-sm font-medium">
              Albañil
            </span>
            <span className="px-3 py-1 rounded-full bg-green-100 text-green-800 text-sm font-medium">
              Plomero
            </span>
            <span className="px-3 py-1 rounded-full bg-orange-100 text-orange-800 text-sm font-medium">
              Gasista
            </span>
          </div>
          <div className="flex items-center justify-center md:justify-start gap-2 mb-4">
            <FaStar className="h-5 w-5 text-yellow-400" />
            <span className="font-semibold text-neutral-900">4.9</span>
            <span className="text-sm text-gray-600">(127 reseñas)</span>
          </div>
          <p className="text-gray-700 max-w-xl mx-auto md:mx-0">
            Profesional con más de 10 años de experiencia en construcción y
            servicios generales. Siempre comprometido con la calidad y la
            puntualidad.
          </p>
        </div>
      </div>

      {/* Slider de trabajos */}
      <div className="relative mb-12">
        <p className="text-2xl py-4 font-semibuold text-black">
          Trabajos realizados
        </p>
        <CarouselJobsDone />
      </div>

      {/* Calificaciones */}
      <ReviewsSection />
    </div>
  );
}

function ReviewsSection() {
  const calificacionesEjemplo = [
    {
      name: "Juan Pérez",
      rating: 5,
      comment: "Excelente trabajo, muy puntual y profesional.",
      date: "10/08/2025",
      photo:
        "https://plus.unsplash.com/premium_photo-1689977807477-a579eda91fa2?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fHByb2ZpbGV8ZW58MHx8MHx8fDA%3D",
    },
    {
      name: "María López",
      rating: 4,
      comment: "Muy buena atención, recomendable.",
      date: "05/08/2025",
      photo:
        "https://plus.unsplash.com/premium_photo-1690407617542-2f210cf20d7e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8cHJvZmlsZXxlbnwwfHwwfHx8MA%3D%3D",
    },
    {
      name: "Pedro Gómez",
      rating: 5,
      comment: "Super eficiente y amable.",
      date: "22/07/2025",
      photo:
        "https://plus.unsplash.com/premium_photo-1689977807477-a579eda91fa2?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fHByb2ZpbGV8ZW58MHx8MHx8fDA%3D",
    },
    {
      name: "Ana Martínez",
      rating: 4,
      comment: "Cumplió con lo prometido.",
      date: "15/07/2025",
      photo:
        "https://plus.unsplash.com/premium_photo-1690407617542-2f210cf20d7e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8cHJvZmlsZXxlbnwwfHwwfHx8MA%3D%3D",
    },
    {
      name: "Luis Fernández",
      rating: 5,
      comment: "Recomendado al 100%, excelente servicio.",
      date: "01/07/2025",
      photo:
        "https://plus.unsplash.com/premium_photo-1689977807477-a579eda91fa2?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fHByb2ZpbGV8ZW58MHx8MHx8fDA%3D",
    },
    {
      name: "Carla Díaz",
      rating: 4,
      comment: "Trabajo correcto, un poco tarde pero bueno.",
      date: "28/06/2025",
      photo:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8cHJvZmlsZXxlbnwwfHwwfHx8MA%3D%3D",
    },
  ];
  return (
    <div className="py-16 px-4 ">
      <p className=" py-4 font-semibuold text-black text-center mb-3 text-3xl">
        Reseñas
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {calificacionesEjemplo.map((c, i) => (
          <div
            key={i}
            className="flex flex-col items-center justify-center p-6 border border-neutral-300 rounded-xl shadow-sm hover:shadow transition text-center h-full"
          >
            {/* Foto */}
            <div className="w-20 h-20 mb-4 rounded-full overflow-hidden shadow-lg">
              <Image
                src={c.photo}
                alt={c.name}
                width={80}
                height={80}
                className="object-cover h-full object-center"
              />
            </div>

            {/* Comentario */}
            <p className="text-gray-700 italic mb-4">“{c.comment}”</p>

            {/* Rating */}
            <div className="flex items-center justify-center gap-1 mb-2">
              {[...Array(5)].map((_, idx) => (
                <FaStar
                  key={idx}
                  className={`h-4 w-4 ${
                    idx < c.rating ? "text-yellow-400" : "text-gray-300"
                  }`}
                />
              ))}
            </div>

            {/* Nombre y fecha */}
            <p className="font-semibold text-neutral-900">{c.name}</p>
            <p className="text-sm text-gray-500">{c.date}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
