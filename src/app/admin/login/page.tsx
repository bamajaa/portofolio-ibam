"use client";

import { useState, useEffect } from "react";

export default function AdminLogin() {
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    const stored = sessionStorage.getItem("admin_logged_in");
    if (stored === "true") {
      setLoggedIn(true);
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin === "135209") {
      sessionStorage.setItem("admin_logged_in", "true");
      setLoggedIn(true);
      setError("");
    } else {
      setError("PIN salah. Coba lagi.");
    }
  };

  if (loggedIn) {
    return null;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-50 dark:bg-black">
      <div className="bg-white dark:bg-zinc-800 rounded-2xl p-8 max-w-md w-full text-center border border-zinc-200 dark:border-zinc-700">
        <h2 className="text-3xl font-bold mb-6 text-zinc-900 dark:text-zinc-100">
          Admin Login
        </h2>
        {error && (
          <p className="text-red-600 text-sm mb-6">
            {error}
          </p>
        )}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-zinc-600 dark:text-zinc-400 mb-2">
              MASUKKAN PIN
            </label>
            <input
              type="password"
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              className="w-full px-4 py-2 rounded border border-zinc-300 dark:border-zinc-600 background-zinc-50 dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-green-500 dark:focus:ring-green-400"
              placeholder="135209"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full h-10 rounded bg-green-600 text-white font-medium transition-colors hover:bg-green-700"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}