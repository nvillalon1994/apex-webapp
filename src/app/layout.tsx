import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navigation/Navigation";

const roboto = Roboto({
  variable: "--font-roboto",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Apex",
  description: "Simplificamos la manera de contratar y ofrecer servicios.",
};

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { [key: string]: string };
}) {
  console.log("Parámetros de la ruta:", params);

  return (
    <html lang="es">
      <body className={`${roboto.variable} relative pt-16`}>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
