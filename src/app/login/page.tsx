"use client"

import React, { useState, type FormEvent } from "react"
import toast from "react-hot-toast"
import { useRouter } from "next/navigation"
import { signIn, type SignInResponse } from "next-auth/react"
import AuthCard from "../components/AuthCard"

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleLogin = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const res = (await signIn("credentials", {
      redirect: false,
      email,
      password,
    })) as SignInResponse | undefined

    if (!res?.error) {
      toast.success("Logged in")
      router.push("/dashboard")
    } else {
      toast.error("Login failed")
    }
  }

  return (
    <AuthCard title="Sign In">
      <form onSubmit={handleLogin} className="space-y-4">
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
          Login
        </button>
        <div className="text-center mt-2">
          <button
            type="button"
            onClick={() => router.push("/register")}
            className="text-sm text-white/80 underline"
          >
            Don&apos;t have an account? Register
          </button>
        </div>
      </form>
    </AuthCard>
  )
}