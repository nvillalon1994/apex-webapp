"use client";

import { useState } from "react";
import {
  FaUser,
  FaMapMarkerAlt,
  FaStar,
  FaClock,
  FaLifeRing,
  FaCommentDots,
  FaTools,
} from "react-icons/fa";
import { Button } from "@/components/ui/button";

export default function UserProfile() {
  const [activeTab, setActiveTab] = useState("perfil");

  const tabs = [
    { id: "perfil", label: "Editar Perfil", icon: <FaUser /> },
    { id: "ubicaciones", label: "Ubicaciones", icon: <FaMapMarkerAlt /> },
    { id: "calificaciones", label: "Calificaciones", icon: <FaStar /> },
    { id: "proximos", label: "Próximos Servicios", icon: <FaClock /> },
    { id: "prestador", label: "Sé un Prestador", icon: <FaTools /> },
    { id: "soporte", label: "Soporte", icon: <FaLifeRing /> },
    { id: "feedback", label: "Dar Feedback", icon: <FaCommentDots /> },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case "perfil":
        return (
          <div className="p-6 bg-white rounded-xl shadow-sm border border-neutral-300 flex flex-col gap-4">
            <h2 className="text-xl font-semibold mb-4">Editar Perfil</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col">
                <label className="text-sm font-medium mb-1">Nombre</label>
                <input className="border border-gray-300 rounded-lg px-3 py-2" placeholder="Nombre" />
              </div>
              <div className="flex flex-col">
                <label className="text-sm font-medium mb-1">Apellido</label>
                <input className="border border-gray-300 rounded-lg px-3 py-2" placeholder="Apellido" />
              </div>
              <div className="flex flex-col">
                <label className="text-sm font-medium mb-1">Documento</label>
                <input className="border border-gray-300 rounded-lg px-3 py-2" placeholder="DNI / Pasaporte" />
              </div>
              <div className="flex flex-col">
                <label className="text-sm font-medium mb-1">Fecha de Nacimiento</label>
                <input type="date" className="border border-gray-300 rounded-lg px-3 py-2" />
              </div>
              <div className="flex flex-col">
                <label className="text-sm font-medium mb-1">Teléfono</label>
                <input type="tel" className="border border-gray-300 rounded-lg px-3 py-2" placeholder="Teléfono" />
              </div>
              <div className="flex flex-col">
                <label className="text-sm font-medium mb-1">Mail</label>
                <input type="email" className="border border-gray-300 rounded-lg px-3 py-2" placeholder="Correo electrónico" />
              </div>
            </div>
            <Button className="bg-[#1a5070] text-white hover:opacity-90 mt-4">Guardar Cambios</Button>
          </div>
        );

      case "calificaciones":
        const sampleCalificaciones = [
          { fecha: "20/08/2025", servicio: "Plomería", prestador: "Juan Pérez", rating: 4.9 },
          { fecha: "15/08/2025", servicio: "Electricidad", prestador: "Ana Martínez", rating: 4.8 },
        ];
        return (
          <div className="p-6 bg-white rounded-xl shadow-sm border border-neutral-300 flex flex-col gap-6">
            <h2 className="text-xl font-semibold">Calificaciones</h2>

            <div>
              <h3 className="text-lg font-semibold mb-2">De los Clientes</h3>
              <div className="flex flex-col gap-3">
                {sampleCalificaciones.map((c, i) => (
                  <div key={i} className="border border-gray-300 rounded-lg p-3 flex justify-between items-center">
                    <div>
                      <p className="text-sm font-medium">{c.servicio}</p>
                      <p className="text-xs text-gray-600">{c.prestador}</p>
                      <p className="text-xs text-gray-500">{c.fecha}</p>
                    </div>
                    <span className="flex items-center gap-1 font-medium text-yellow-400">
                      <FaStar /> {c.rating}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-2">Hacia los Clientes</h3>
              <div className="flex flex-col gap-3">
                {sampleCalificaciones.map((c, i) => (
                  <div key={i} className="border border-gray-300 rounded-lg p-3 flex justify-between items-center">
                    <div>
                      <p className="text-sm font-medium">{c.servicio}</p>
                      <p className="text-xs text-gray-600">{c.prestador}</p>
                      <p className="text-xs text-gray-500">{c.fecha}</p>
                    </div>
                    <span className="flex items-center gap-1 font-medium text-yellow-400">
                      <FaStar /> {c.rating}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case "proximos":
        const sampleServicios = [
          { prestador: "Juan Pérez", servicio: "Plomería", img: "/placeholder-user.png" },
          { prestador: "Ana Martínez", servicio: "Electricidad", img: "/placeholder-user.png" },
        ];
        return (
          <div className="flex flex-col gap-4">
            {sampleServicios.map((s, i) => (
              <div key={i} className="flex items-center p-4 bg-white border border-neutral-300 rounded-xl shadow-sm">
                <img src={s.img} alt={s.prestador} className="w-16 h-16 rounded-full mr-4" />
                <div>
                  <p className="font-semibold text-lg">{s.servicio}</p>
                  <p className="text-gray-600">{s.prestador}</p>
                </div>
              </div>
            ))}
          </div>
        );

      case "prestador":
        return (
          <div className="p-6 bg-white rounded-xl shadow-sm border border-neutral-300 flex flex-col gap-4">
            <h2 className="text-xl font-semibold mb-4">Sé un Prestador</h2>
            <div className="flex flex-col gap-4">
              <div className="flex flex-col">
                <label className="text-sm font-medium mb-1">Nombre del Servicio</label>
                <input className="border border-gray-300 rounded-lg px-3 py-2" placeholder="Nombre del servicio" />
              </div>
              <div className="flex flex-col">
                <label className="text-sm font-medium mb-1">Descripción Breve</label>
                <input className="border border-gray-300 rounded-lg px-3 py-2" placeholder="Descripción breve" />
              </div>
              <div className="flex flex-col">
                <label className="text-sm font-medium mb-1">Precio</label>
                <input className="border border-gray-300 rounded-lg px-3 py-2" placeholder="Precio por hora o servicio" />
              </div>
              <Button className="bg-[#1a5070] text-white hover:opacity-90">Registrar Servicio</Button>
            </div>
          </div>
        );

      case "ubicaciones":
        return (
          <div className="p-6 bg-white rounded-xl shadow-sm border border-neutral-300">
            <h2 className="text-xl font-semibold mb-4">Ubicaciones</h2>
            <ul className="flex flex-col gap-3">
              <li className="p-3 border border-gray-300 rounded-lg">Zona Norte <Button size="sm" className="ml-2 bg-[#1a5070] text-white">Editar</Button></li>
              <li className="p-3 border border-gray-300 rounded-lg">Centro <Button size="sm" className="ml-2 bg-[#1a5070] text-white">Editar</Button></li>
            </ul>
            <Button className="mt-4 bg-[#1a5070] text-white">Agregar Ubicación</Button>
          </div>
        );

      case "soporte":
        return (
          <div className="p-6 bg-white rounded-xl shadow-sm border border-neutral-300">
            <h2 className="text-xl font-semibold mb-4">Soporte</h2>
            <textarea className="w-full border border-gray-300 rounded-lg px-3 py-2" placeholder="Escribe tu consulta..." rows={4}></textarea>
            <Button className="mt-4 bg-[#1a5070] text-white hover:opacity-90">Enviar</Button>
          </div>
        );

      case "feedback":
        return (
          <div className="p-6 bg-white rounded-xl shadow-sm border border-neutral-300">
            <h2 className="text-xl font-semibold mb-4">Dar Feedback</h2>
            <textarea className="w-full border border-gray-300 rounded-lg px-3 py-2" placeholder="Escribe tu feedback..." rows={4}></textarea>
            <Button className="mt-4 bg-[#1a5070] text-white hover:opacity-90">Enviar Feedback</Button>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen p-6 bg-gray-50">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Panel lateral */}
        <aside className="md:col-span-1 bg-white rounded-xl shadow-sm border border-neutral-300 p-4 flex flex-col gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg w-full text-left hover:bg-blue-50 transition ${
                activeTab === tab.id ? "bg-[#1a5070] text-white" : "text-gray-700"
              }`}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </aside>

        {/* Contenido principal */}
        <main className="md:col-span-3">{renderContent()}</main>
      </div>
    </div>
  );
}
