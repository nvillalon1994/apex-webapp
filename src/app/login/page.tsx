"use client";
// import GoogleLogin from "@/components/Login/GoogleLogin";
import { loginWithGoogle, logout } from "@/features/auth/authFirebase";
import React from "react";

function LoginPage() {
  return (
    <div className=" flex flex-col gap-4">
      {/* <GoogleLogin/> */}
      <button
        onClick={async () => {
          const user = await loginWithGoogle();
          console.log(user)
        }}
        className="px-3 py-2 rounded text-white bg-black w-fit"
      >
        Test login
      </button>
      <button
        onClick={logout}
        className="px-3 py-2 rounded text-white bg-black w-fit"
      >
        Test logout
      </button>
      {/* <Login isModal={false} /> */}
    </div>
  );
}

export default LoginPage;
