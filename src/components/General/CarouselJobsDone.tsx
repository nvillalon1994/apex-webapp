"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

const trabajosEjemplo = [
  { id: 1, src: "/images/trabajo1.png", alt: "Trabajo 1" },
  { id: 2, src: "/images/trabajo2.png", alt: "Trabajo 2" },
  { id: 3, src: "/images/trabajo3.png", alt: "Trabajo 3" },
  { id: 4, src: "/images/trabajo4.png", alt: "Trabajo 4" },
];

const CarouselJobsDone: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <div className="w-full flex flex-col items-center">
      {/* Carousel */}
      <Swiper
        modules={[Autoplay]}
        slidesPerView={2.4} // 2 completas + parte de la tercera
        spaceBetween={15}
        loop={true}
        autoplay={{
          delay: 3500,
          disableOnInteraction: false,
        }}
        grabCursor={true}
        slidesPerGroup={1}
        className="w-full h-40 md:h-56"
      >
        {trabajosEjemplo.map((trabajo) => (
          <SwiperSlide
            key={trabajo.id}
            className="rounded-2xl overflow-hidden shadow-lg cursor-pointer"
            onClick={() => setSelectedImage(trabajo.src)}
          >
            <Image
              src={trabajo.src}
              alt={trabajo.alt}
              width={600}
              height={400}
              className="w-full h-full object-cover"
            />
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Modal Fullscreen */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative w-full h-full flex items-center justify-center p-4">
            <Image
              src={selectedImage}
              alt="Trabajo realizado"
              width={1200}
              height={800}
              className="max-h-full max-w-full object-contain"
            />
            {/* Botón cerrar */}
            <button
              className="absolute top-4 right-4 text-white text-3xl font-bold"
              onClick={() => setSelectedImage(null)}
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CarouselJobsDone;
