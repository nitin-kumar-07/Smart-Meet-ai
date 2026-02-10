"use server";

import { createAuth } from "better-auth";
import { nextCookies } from "better-auth/next/cookies";
import { googleProvider } from "better-auth/providers/google";
import { githubProvider } from "better-auth/providers/github";
import { db } from "@/db";
import { users } from "@/db/schema";

export const auth = createAuth({
  secret: process.env.BETTER_AUTH_SECRET!,
  url: process.env.BETTER_AUTH_URL!,
  providers: [
    googleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!
    }),
    githubProvider({
      clientId: process.env.GITHUB_CLIENT_ID!,
      clientSecret: process.env.GITHUB_CLIENT_SECRET!
    })
  ],
  emailAndPassword: {
    enabled: true
  },
  cookies: nextCookies(),
  callbacks: {
    async onUserCreated({ user, profile }) {
      await db.insert(users).values({
        id: user.id,
        email: user.email,
        name: profile?.name ?? user.email,
        image: profile?.image
      });
    }
  }
});

export type Session = Awaited<ReturnType<typeof auth.getSession>>;

