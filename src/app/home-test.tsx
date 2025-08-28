import Image from "next/image";
import styles from "./page.module.css";
import SearchIcon from "@/components/icons/Search";
import Carousel from "@/components/General/CarouselTest";
import Carousel2 from "@/components/General/CarouselTest2";

export default function Home() {
  const services = [
    {
      id: 1,
      service: "Cambio de cerradura",
      name: "Pablo cerrajero",
      serviceImg:
        "https://plus.unsplash.com/premium_photo-1689568126014-06fea9d5d341?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      id: 2,
      service: "Cambio de cerradura",
      name: "Pablo cerrajero",
      serviceImg:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8cHJvZmlsZXxlbnwwfHwwfHx8MA%3D%3D",
    },
    {
      id: 3,
      service: "Cambio de cerradura",
      name: "Pablo cerrajero",
      serviceImg:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjd8fHByb2ZpbGV8ZW58MHx8MHx8fDA%3D",
    },
    {
      id: 4,
      service: "Cambio de cerradura",
      name: "Pablo cerrajero",
      serviceImg:
        "https://images.unsplash.com/photo-1531891437562-4301cf35b7e4?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mzl8fHByb2ZpbGV8ZW58MHx8MHx8fDA%3D",
    },
  ];
  return (
    <div className=" my-12 flex flex-col gap-8 overflow-hidden">
      
      <h2 className="mx-8 text-4xl text-blue-dark">¡Hola Agustin!</h2>
      <div className="mx-8 input-custom bg-blue-dark/20 shadow-lg w-full flex items-center gap-4 border-2 border-transparent focus-within:border-blue-500 transition-all">
        <SearchIcon />
        <input
          type="search"
          className="text-xl outline-none w-full bg-transparent"
          placeholder="Buscar"
        />
      </div>
      <Carousel />
      <div className="flex flex-col gap-4">
        <h2 className="mx-8 text-xl text-blue-dark font-semibold">
          Servicios más buscados
        </h2>
        <Carousel2 />
      </div>
      <div>
        <h2 className="mx-8 mb-4 text-xl text-blue-dark font-semibold">
          Próximos servicios
        </h2>
        <div>
          {services.map((service, index) => (
            <div key={service.id} className="flex gap-6 border-b border-gray-mid/50 p-4 items-center">
              <span className="text-xl text-blue-dark">{index + 1}</span>
              <Image src={service.serviceImg} alt="" width={40} height={40} className="object-cover h-15 w-15 "/>
              <div className="space-y-2">
                <p className="text-blue-dark font-medium ">{service.service}</p>
                <p className="text-sm text-gray-mid/50">{service.name}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
