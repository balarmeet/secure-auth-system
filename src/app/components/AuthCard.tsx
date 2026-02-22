"use client"

import React, { ReactNode } from "react"

type Props = {
  title?: string
  children?: ReactNode
}

export default function AuthCard({ title, children }: Props) {
  return (
    <div className="max-w-md mx-auto p-6 bg-gray-800 rounded-lg text-white">
      {title && <h2 className="text-2xl font-semibold mb-4">{title}</h2>}
      {children}
    </div>
  )
}
