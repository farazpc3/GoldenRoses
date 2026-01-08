import NextAuth from "next-auth";
import { getServerSession } from "next-auth";
import type { NextAuthOptions } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import Google from "next-auth/providers/google";
import Discord from "next-auth/providers/discord";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";

const demoEmail = process.env.DEMO_EMAIL ?? "demo@goldenroses.test";
const demoPassword = process.env.DEMO_PASSWORD ?? "password123";
const demoName = process.env.DEMO_NAME ?? "Golden Commander";

const authConfig: NextAuthOptions = {
  adapter: PrismaAdapter(prisma),
  session: { strategy: "jwt" },
  pages: { signIn: "/signin" },
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID ?? "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? "",
    }),
    Discord({
      clientId: process.env.DISCORD_CLIENT_ID ?? "",
      clientSecret: process.env.DISCORD_CLIENT_SECRET ?? "",
    }),
    Credentials({
      name: "Demo Login",
      credentials: {
        email: { label: "Email", type: "text", placeholder: demoEmail },
        password: { label: "Password", type: "password" },
      },
      authorize: async (credentials) => {
        if (!credentials) return null;
        const email = credentials.email as string;
        const password = credentials.password as string;

        let user = await prisma.user.findUnique({ where: { email } });

        // Seed demo user on first login with hashed password.
        if (!user && email === demoEmail) {
          const passwordHash = await bcrypt.hash(demoPassword, 10);
          user = await prisma.user.create({
            data: {
              email,
              name: demoName,
              level: 45,
              rank: "Marshal",
              passwordHash,
            },
          });
        }

        if (!user || !user.passwordHash) return null;

        const valid = await bcrypt.compare(password, user.passwordHash);
        if (!valid) return null;

        return {
          id: user.id,
          name: user.name ?? undefined,
          email: user.email ?? undefined,
          level: user.level,
          rank: user.rank,
          avatarUrl: user.avatarUrl,
        };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.name = user.name;
        token.email = user.email;
        token.level = (user as any).level;
        token.rank = (user as any).rank;
        token.avatarUrl = (user as any).avatarUrl ?? null;
      }

      if (token.sub && (token.level === undefined || token.rank === undefined)) {
        const dbUser = await prisma.user.findUnique({
          where: { id: token.sub },
          select: { name: true, email: true, level: true, rank: true, avatarUrl: true },
        });
        if (dbUser) {
          token.name = dbUser.name ?? token.name;
          token.email = dbUser.email ?? token.email;
          token.level = dbUser.level;
          token.rank = dbUser.rank;
          token.avatarUrl = dbUser.avatarUrl ?? null;
        }
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.name = token.name;
        session.user.email = token.email;
        session.user.level = token.level as number | undefined;
        session.user.rank = token.rank as string | undefined;
        session.user.avatarUrl = (token.avatarUrl as string | null) ?? undefined;
      }
      return session;
    },
  },
};

const handlers = NextAuth(authConfig);

export const auth = () => getServerSession(authConfig);
export { handlers };
