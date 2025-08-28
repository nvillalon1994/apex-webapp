"use client";
import React from "react";

export default function Loading() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
      <div className="bg-white rounded-2xl shadow-xl px-8 py-6 flex flex-col items-center gap-4">
        <div
          className="h-10 w-10 rounded-full border-4 border-gray-300 animate-spin"
          style={{ borderTopColor: "#4991b0" }}
        />
        <p className="text-gray-800 text-lg font-medium">Cargando…</p>
      </div>
    </div>
  );
}
