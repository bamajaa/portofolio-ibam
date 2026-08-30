"use client";

import { useState } from "react";

export default function AdminLogin() {
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");
  const [loggedIn, setLoggedIn] = useState(() => {
    if (typeof window !== "undefined") {
      return sessionStorage.getItem("admin_logged_in") === "true";
    }
    return false;
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Ganti PIN sesuai keinginanmu, contoh: "123456"
    if (pin === "123456") {
      sessionStorage.setItem("admin_logged_in", "true");
      setLoggedIn(true);
      setError("");
    } else {
      setError("PIN salah!");
    }
  };

  if (loggedIn) {
    return (
      <div className="p-8 text-white">
        <h1 className="text-2xl font-bold">Berhasil Login ke Admin!</h1>
        <p>Silakan kelola data portofolio di sini.</p>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-900 text-white">
      <form onSubmit={handleSubmit} className="p-6 bg-gray-800 rounded-xl shadow-lg w-80">
        <h2 className="text-xl font-bold mb-4 text-center">Admin Login</h2>
        <input
          type="password"
          placeholder="Masukkan PIN"
          value={pin}
          onChange={(e) => setPin(e.target.value)}
          className="w-full p-2 mb-3 bg-gray-700 rounded border border-gray-600 focus:outline-none"
        />
        {error && <p className="text-red-400 text-sm mb-3">{error}</p>}
        <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 p-2 rounded font-semibold">
          Masuk
        </button>
      </form>
    </div>
  );
}