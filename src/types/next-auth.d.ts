import NextAuth from "next-auth";
import { JWT } from "next-auth/jwt";

declare module "next-auth" {
  interface Session {
    user?: {
      name?: string | null;
      email?: string | null;
      level?: number;
      rank?: string;
      avatarUrl?: string | null;
      notifications?: number;
    };
  }

  interface User {
    level?: number;
    rank?: string;
    avatarUrl?: string | null;
    notifications?: number;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    level?: number;
    rank?: string;
    avatarUrl?: string | null;
    notifications?: number;
  }
}
