import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/commun/Navigation/Navigation";

import { Providers } from "@/store/Provider";
import SessionChecker from "@/components/commun/Navigation/Session/SessionChecker";

const roboto = Roboto({
  variable: "--font-roboto",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Apex",
  description: "Simplificamos la manera de contratar y ofrecer servicios.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className={`${roboto.variable} relative`}>
        <Providers>
          {/* <SessionChecker /> */}
          <Navbar />
          {children}
        </Providers>
      </body>
    </html>
  );
}
