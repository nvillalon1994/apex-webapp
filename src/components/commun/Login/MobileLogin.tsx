"use client";
import Loading from "@/components/commun/Loading";
import Image from "next/image";
import React, { useState } from "react";
import ArrowLeft from "../../icons/ArrowLeft";

function MobileLogin() {
  const [showInputPassword, setShowInputPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const continuar = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setShowInputPassword(true);
    }, 1000);
  };
  return (
    <div className="flex items-center  flex-col min-h-screen w-full gap-8 relative">
      {showInputPassword && (
        <button
          className="absolute top-8 left-4"
          onClick={() => {
            setShowInputPassword(false);
          }}
        >
          <ArrowLeft width={40} height={40} />
        </button>
      )}
      {loading && <Loading />}
      <div className="  h-1/3 mt-12">
        <Image
          src="/images/logo-apex.png"
          alt=""
          width={250}
          height={250}
          className=""
        />
      </div>
      {showInputPassword ? (
        <div className="flex flex-col gap-9 items-center flex-1 ">
          <p className="text-gray-mid text-2xl">
            Iniciar sesión o crea un cuenta
          </p>
          <div className="flex flex-col items-center gap-6">
            <input
              type="text"
              placeholder="Email"
              name="email"
              className="input-custom"
            />
            <button
              className="rounded-50 bg-blue-dark text-xl text-white font-medium px-2 text-center py-4 max-w-[380px] w-full"
              onClick={() => {
                setShowInputPassword(true);
              }}
            >
              Continuar
            </button>
            <p className="text-blue-mid">Olvidé mi contraseña</p>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-9 items-center">
          <p className="text-gray-mid text-2xl">
            Iniciar sesión o crea un cuenta
          </p>
          <div className="flex flex-col items-center gap-6">
            <input
              type="text"
              placeholder="Email"
              name="email"
              className="input-custom"
            />
            <button
              className="rounded-50 bg-blue-dark text-xl text-white font-medium px-2 text-center py-4 max-w-[380px] w-full"
              onClick={continuar}
            >
              Continuar
            </button>
            <div className="flex items-center justify-between w-full my-2">
              <hr className="text-gray-mid/60 h-[0.2px] w-full" />
              <p className="text-xl text-gray-mid/50 text-nowrap px-4">
                o continuar con
              </p>
              <hr className="text-gray-mid/60 h-[0.5px] w-full" />
            </div>
            <button className="rounded-50 border border-gray-mid  text-xl text-gray-mid font-medium px-2 text-center py-4 max-w-[380px] w-full">
              Continuar con Facebook
            </button>
            <button className="rounded-50 border border-gray-mid  text-xl text-gray-mid font-medium px-2 text-center py-4 max-w-[380px] w-full">
              Continuar con Google
            </button>
            <div className="grid grid-cols-2 gap-2 w-full">
              <span className="text-left text-gray-mid/50 hover:text-gray-mid">
                Olvidé mi contraseña
              </span>
              <span className="text-right text-orange">Crear usuario</span>
              <span className="text-left text-gray-mid/50 hover:text-gray-mid">
                Contactar soporte
              </span>
              <span className="text-right text-gray-mid/50 hover:text-gray-mid">
                Dar feedback
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default MobileLogin;
