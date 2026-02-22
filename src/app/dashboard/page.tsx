"use client";

export const dynamic = "force-dynamic"

import { signOut, useSession } from "next-auth/react";

export default function Dashboard() {
  const sess = useSession();
  const session = sess?.data;

  return (
    <div className="min-h-screen bg-slate-900 text-white p-10">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <button
          onClick={() => signOut()}
          className="bg-red-500 px-4 py-2 rounded-lg"
        >
          Logout
        </button>
      </div>

      <div className="mt-10 bg-white/10 p-6 rounded-xl">
        <h2 className="text-xl mb-2">User Info</h2>
        <p>Email: {session?.user?.email}</p>
        <p>Role: {session?.user && (session.user as unknown as { role?: string }).role}</p>
      </div>
    </div>
  );
}