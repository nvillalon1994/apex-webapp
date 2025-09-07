"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "@/lib/firebase";


export default function SessionChecker() {
  
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (!firebaseUser) {
        
      } else {
        console.log("Usuario logueado:", firebaseUser);
        const user ={
          uid:firebaseUser.uid,
          email:firebaseUser.email,
          profileImage:firebaseUser.photoURL
          
        }
        
        console.log(user)
      }
    });

    return () => unsubscribe();
  }, [router]);

  return null; // no pinta nada en la UI
}
