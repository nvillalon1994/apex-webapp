// lib/auth.ts
import { auth, googleProvider } from "@/lib/firebase";
import { signInWithPopup, signOut } from "firebase/auth";

const API_URL = "http://35.209.1.133:8443/api/v1";

// Login
export const loginWithGoogle = async () => {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    const user = result.user;

    console.log("Usuario logueado Firebase:", user);

    // Obtener ID token de Firebase
    // const idToken = user.uid;
    // const idToken = user.uid;
    const idToken = await user.getIdToken();
    console.log(idToken)
    
    try {
      // Petición GET con fetch y Bearer token
      const response = await fetch(`${API_URL}/users/profile`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${idToken}`,
        },
      });

      if (!response.ok) {
        throw new Error(`Error API: ${response.statusText}`);
      }

      const data = await response.json();
      console.log("Respuesta API:", data);

      return {
        firebaseUser: user,
        apiUser: data,
      };
    } catch (apiError) {
      console.warn("Fallo petición API, usando fallback:", apiError);

      // Si falla la API, devolver datos mínimos de Firebase
      return {
          displayName: user.displayName,
          uid: user.uid,
          photoURL: user.photoURL,
        
      };
    }
  } catch (error) {
    console.error("Error login:", error);
    throw error;
  }
};

// Logout
export const logout = async () => {
  try {
    await signOut(auth);
    console.log("Usuario deslogueado");
  } catch (error) {
    console.error("Error logout:", error);
  }
};
