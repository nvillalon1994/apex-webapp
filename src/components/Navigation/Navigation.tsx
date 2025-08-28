"use client";

import Image from "next/image";
import React, { useState } from "react";
import SearchIcon from "../icons/Search";
import { FiMessageCircle, FiBell, FiUser } from "react-icons/fi";
import { usePathname } from "next/navigation";
import Login from "../ui/Login";
import { FaBell, FaEnvelope, FaSearch, FaUser } from "react-icons/fa";
import { Input } from "@/components/ui/input";
import { Button } from "../ui/button";
import Link from "next/link";

function Navigation() {
  const pathname = usePathname();
  const [showLogin, setShowLogin] = useState(false);
  // Rutas donde NO queremos mostrar la barra
  const hiddenRoutes = ["/login", "/register", "/landing"];

  // Si la ruta actual está en el array => no renderizar nada
  if (hiddenRoutes.includes(pathname)) return null;

  return (
    <>
      <header className="fixed px-12 top-0 z-50 w-full border-b border-neutral-200 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-background/50 ">
        <div className="container flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <Image
              src="/images/logo-apex-horizontal.png"
              alt=""
              width={160}
              height={250}
              className="object-contain h-13 w-auto"
            />
          </Link>
          <form
            action="/services"
            method="get"
            className="flex gap-2 w-full max-w-md mx-auto items-center"
          >
            <div className="relative flex-1 border border-neutral-300 rounded-lg focus-within:border-gray-400 shadow-sm">
              <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <input
                type="search"
                name="q" // 👈 Esto crea ?q=valor al hacer submit
                placeholder="¿Qué servicio necesitas?"
                className="w-full pl-9 pr-3 py-2 border-none outline-none focus:ring-0 focus:outline-none focus:border-none"
              />
            </div>
          </form>

          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-3">
              <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                <FaEnvelope className="h-5 w-5 text-gray-600" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-full transition-colors relative">
                <FaBell className="h-5 w-5 text-gray-600" />
                <span className="absolute -top-1 -right-1 h-3 w-3 bg-red-500 rounded-full"></span>
              </button>
              <button
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                onClick={() => {
                  setShowLogin(true);
                }}
              >
                <FaUser className="h-5 w-5 text-gray-600" />
              </button>
              {/* <Link
                href="/user"
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <FaUser className="h-5 w-5 text-gray-600" />
              </Link> */}
            </div>

            <Button
              style={{ backgroundColor: "#cf4f10" }}
              className="hover:opacity-90 text-white"
            >
              Comenzar
            </Button>
          </div>
        </div>
      </header>
      {showLogin && (
        <Login
          isModal={true}
          onClose={() => {
            setShowLogin(false);
          }}
        />
      )}
    </>
  );
}

export default Navigation;
