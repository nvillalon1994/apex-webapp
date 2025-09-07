"use client";

import React, {useEffect } from "react";
import { auth } from "@/lib/firebase";
import { onAuthStateChanged } from "firebase/auth";
import { loginWithGoogle } from "@/features/auth/authFirebase";

export default function GoogleLogin() {

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      
      console.log(currentUser)
    });
    return () => unsubscribe();
  }, []);

  return (
    <div>
      
        <button onClick={loginWithGoogle} className="bg-blue-500 rounded-lg p-4 text-xl text-white font-medium">Login con Google</button>
      
    </div>
  );
}
