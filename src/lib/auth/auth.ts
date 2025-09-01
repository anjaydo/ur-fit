import NextAuth, { AuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { DrizzleAdapter } from "@auth/drizzle-adapter";
import { db } from "@/lib/db";
import { users } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import bcrypt from "bcryptjs";

// Extend the built-in session types
declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      name?: string | null;
      email?: string | null;
      image?: string | null;
      username?: string;
      isActive?: boolean;
      isSu?: boolean;
      mfaEnabled?: boolean;
    };
  }

  interface User {
    id: string;
    username?: string;
    isActive?: boolean;
    isSu?: boolean;
    mfaEnabled?: boolean;
  }
}

// Extend JWT types
declare module "next-auth/jwt" {
  interface JWT {
    username?: string;
    isActive?: boolean;
    isSu?: boolean;
    mfaEnabled?: boolean;
  }
}

const authConfig = {
  adapter: DrizzleAdapter(db),
  providers: [
    CredentialsProvider({
      name: "credentials",
      credentials: {
        username: { label: "Username", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.username || !credentials?.password) {
          return null;
        }

        try {
          const user = await db.query.users.findFirst({
            where: eq(users.username, credentials.username),
          });

          if (!user || !user.isActive) {
            return null;
          }

          const isPasswordValid = await bcrypt.compare(
            credentials.password,
            user.password
          );

          if (!isPasswordValid) {
            return null;
          }

          return {
            id: user.username,
            username: user.username,
            isActive: user.isActive,
            isSu: user.isSu || false,
            mfaEnabled: user.mfaEnabled || false,
          };
        } catch (error) {
          console.error("Auth error:", error);
          return null;
        }
      },
    }),
  ],
  session: {
    strategy: "jwt" as const,
  },
  callbacks: {
    async jwt({
      token,
      user,
    }: {
      token: {
        username?: string;
        isActive?: boolean;
        isSu?: boolean;
        mfaEnabled?: boolean;
      };
      user?: {
        username?: string;
        isActive?: boolean;
        isSu?: boolean;
        mfaEnabled?: boolean;
      };
    }) {
      if (user) {
        token.username = user.username;
        token.isActive = user.isActive;
        token.isSu = user.isSu;
        token.mfaEnabled = user.mfaEnabled;
      }
      return token;
    },
    async session({
      session,
      token,
    }: {
      session: {
        user: {
          username?: string;
          isActive?: boolean;
          isSu?: boolean;
          mfaEnabled?: boolean;
        };
      };
      token?: {
        username?: string;
        isActive?: boolean;
        isSu?: boolean;
        mfaEnabled?: boolean;
      };
    }) {
      if (token) {
        session.user.username = token.username;
        session.user.isActive = token.isActive;
        session.user.isSu = token.isSu;
        session.user.mfaEnabled = token.mfaEnabled;
      }
      return session;
    },
  },
  pages: {
    signIn: "/auth",
  },
};

export const { handlers, auth, signIn, signOut } = NextAuth(
  authConfig as unknown as AuthOptions
);
