"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

interface Slide {
  id: number;
  color: string;
  label: string;
}

const slides: Slide[] = [
  { id: 1, color: "bg-red-400", label: "Slide 1" },
  { id: 2, color: "bg-blue-400", label: "Slide 2" },
  { id: 3, color: "bg-green-400", label: "Slide 3" },
  { id: 4, color: "bg-purple-400", label: "Slide 4" },
];

const Carousel2: React.FC = () => {
  return (
    <div className="w-full flex flex-col items-center ml-8">
      <Swiper
        modules={[Autoplay]}
        slidesPerView={2.4}       // 2 completas + un pedazo de la tercera
        spaceBetween={15}
        loop={true}
        autoplay={{
          delay: 3500,
          disableOnInteraction: false,
        }}
        grabCursor={true}
        slidesPerGroup={1}        // drag estable
        className="w-full h-24"
      >
        {slides.map((slide) => (
          <SwiperSlide
            key={slide.id}
            className={`flex items-center justify-center text-white text-2xl font-bold rounded-[32px] shadow-lg ${slide.color}`}
          >
            <div className="border-2 border-white w-full h-full flex items-center justify-center rounded-xl">
              {slide.label}
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Carousel2;
