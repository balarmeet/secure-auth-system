"use client";

import React, { useState, type FormEvent } from "react";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import AuthCard from "../components/AuthCard";

export default function RegisterPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const res = await fetch("/api/register", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });

    if (res.ok) {
      toast.success("Registered successfully")
      router.push("/login");
    } else {
      toast.error("Registration failed")
    }
  };

  return (
    <AuthCard title="Create Account">
      <form onSubmit={handleRegister} className="space-y-4">
        <input
          type="email"
          placeholder="Email"
          className="w-full p-3 rounded-lg bg-white/20 text-white outline-none"
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          className="w-full p-3 rounded-lg bg-white/20 text-white outline-none"
          onChange={(e) => setPassword(e.target.value)}
        />
        <button className="w-full bg-emerald-600 hover:bg-emerald-700 transition p-3 rounded-lg text-white font-semibold">
          Register
        </button>
        <div className="text-center mt-2">
          <button
            type="button"
            onClick={() => router.push("/login")}
            className="text-sm text-white/80 underline"
          >
            Already have an account? Login
          </button>
        </div>
      </form>
    </AuthCard>
  );
}