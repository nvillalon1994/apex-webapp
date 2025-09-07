"use client";
import Loading from "@/components/commun/Loading";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import ArrowLeft from "../../icons/ArrowLeft";
import { IoCloseSharp } from "react-icons/io5";
import { useRouter } from "next/navigation";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { loginWithGoogle } from "@/features/auth/authFirebase";

type LoginProps = {
  isModal: boolean;
  onClose?: () => void;
};

function Login({ isModal, onClose }: LoginProps) {
  const [showInputPassword, setShowInputPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const login = () => {
    setLoading(true);
    router.push("/");
    setTimeout(() => {
      setLoading(false);
    }, 500);
  };
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      console.log(currentUser);
    });
    return () => unsubscribe();
  }, []);
  return (
    <div
      className={`flex items-center justify-center flex-col min-h-screen w-full gap-8 ${
        isModal
          ? "bg-black/50 fixed w-full h-full top-0 left-0 z-60"
          : "bg-white relative"
      }`}
    >
      {loading && <Loading />}

      <div className="bg-white rounded-lg px-14 py-6 flex flex-col justify-center items-center gap-4 border border-gray-mid/40 relative w-full max-w-[400px] min-h-[400px]">
        {isModal && (
          <button className="absolute top-3 right-3" onClick={onClose}>
            <IoCloseSharp className="text-xl hover:text-red-300 cursor-pointer" />
          </button>
        )}

        {showInputPassword && (
          <button
            className="absolute top-3 left-3 cursor-pointer"
            onClick={() => setShowInputPassword(false)}
          >
            <ArrowLeft width={24} height={24} />
          </button>
        )}

        <Image
          src="/images/logo-apex.png"
          alt=""
          width={160}
          height={160}
          className=""
        />

        <p className="text-gray-mid text-center text-lg">
          Iniciar sesión o crea una cuenta
        </p>

        <div className="flex flex-col gap-3 w-full">
          {showInputPassword ? (
            <>
              <input
                type="password"
                placeholder="Contraseña"
                name="password"
                className="border border-neutral-400 px-4 py-2 rounded-xl w-full"
              />
              <button className="bg-blue-dark hover:bg-blue-dark/95 text-white border border-neutral-400 px-4 py-2 rounded-xl w-full cursor-pointer transition-all duration-300 text-center">
                Iniciar sesión
              </button>
              <span className="text-blue-mid text-sm cursor-pointer text-center">
                Olvidé mi contraseña
              </span>
            </>
          ) : (
            <>
              <input
                type="text"
                placeholder="Email"
                name="email"
                className="border border-neutral-400 px-4 py-2 rounded-xl w-full"
                autoComplete="false"
              />
              <button
                className="bg-blue-dark hover:bg-blue-dark/95 text-white border border-neutral-400 px-4 py-2 rounded-xl w-full cursor-pointer transition-all duration-300"
                onClick={() => {
                  setShowInputPassword(true);
                }}
              >
                Continuar
              </button>

              <div className="flex items-center justify-between w-full my-1">
                <hr className="text-gray-mid/60 h-[0.2px] w-full" />
                <p className="text-sm text-gray-mid/50 text-nowrap px-4">
                  o continuar con
                </p>
                <hr className="text-gray-mid/60 h-[0.2px] w-full" />
              </div>

              <button className="text-gray-mid border border-neutral-400 px-4 py-2 rounded-xl w-full cursor-pointer hover:bg-gray-mid/10 hover:text-neutral-800 hover:border-neutral-500 transition-all duration-300">
                Continuar con Facebook
              </button>
              <button
                className="text-gray-mid border border-neutral-400 px-4 py-2 rounded-xl w-full cursor-pointer hover:bg-gray-mid/10 hover:text-neutral-800 hover:border-neutral-500 transition-all duration-300"
                onClick={loginWithGoogle}
              >
                Continuar con Google
              </button>

              <div className="grid grid-cols-2 gap-2 w-full">
                <span className="text-sm text-left text-gray-mid/80 hover:text-gray-mid cursor-pointer">
                  Olvidé mi contraseña
                </span>
                <span className="text-sm text-right text-orange/80 hover:text-orange cursor-pointer">
                  Crear usuario
                </span>
                <span className="text-sm text-left text-gray-mid/80 hover:text-gray-mid cursor-pointer">
                  Contactar soporte
                </span>
                <span className="text-sm text-right text-gray-mid/80 hover:text-gray-mid cursor-pointer">
                  Dar feedback
                </span>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default Login;
