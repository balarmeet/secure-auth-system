import NextAuth, { NextAuthOptions } from "next-auth"
import type { Session } from "next-auth"
import type { JWT } from "next-auth/jwt"
import CredentialsProvider from "next-auth/providers/credentials"
import bcrypt from "bcrypt"
import { prisma } from "@/lib/prisma"

export const authOptions: NextAuthOptions = {
  session: { strategy: "jwt" },

  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" }
      },
      async authorize(
        credentials
      ): Promise<{ id: string; email: string; role: string } | null> {
        if (!credentials?.email || !credentials?.password) {
          throw new Error("Missing credentials")
        }

        const user = await prisma.user.findUnique({
          where: { email: credentials.email }
        })

        if (!user) throw new Error("User not found")

        const valid = await bcrypt.compare(
          credentials.password,
          user.password
        )

        if (!valid) throw new Error("Invalid password")

        return {
          id: user.id,
          email: user.email,
          role: user.role
        }
      }
    })
  ],

  callbacks: {
    async jwt({
      token,
      user
    }: {
      token: JWT & { id?: string; role?: string }
      user?: { id?: string; role?: string } | null
    }) {
      if (user) {
        token.id = user.id
        token.role = user.role
      }
      return token
    },

    async session({
      session,
      token
    }: {
      session: Session
      token: JWT & { id?: string; role?: string }
    }) {
      session.user = session.user ?? {}
      const user = session.user as Session["user"] & { id?: string; role?: string }
      user.id = token.id as string
      user.role = token.role as string
      return session
    }
  },

  secret: process.env.NEXTAUTH_SECRET
}

const handler = NextAuth(authOptions)
export { handler as GET, handler as POST }