import { initTRPC, TRPCError } from "@trpc/server";
import superjson from "superjson";
import type { Context } from "./context";
import { userRouter } from "./routers/user";
import { meetingRouter } from "./routers/meeting";
import { aiRouter } from "./routers/ai";
import { billingRouter } from "./routers/billing";

const t = initTRPC.context<Context>().create({
  transformer: superjson
});

const isAuthed = t.middleware(({ ctx, next }) => {
  if (!ctx.session) {
    throw new TRPCError({ code: "UNAUTHORIZED" });
  }
  return next({
    ctx: {
      ...ctx,
      session: ctx.session
    }
  });
});

export const router = t.router;
export const publicProcedure = t.procedure;
export const protectedProcedure = t.procedure.use(isAuthed);

export const appRouter = router({
  user: userRouter,
  meeting: meetingRouter,
  ai: aiRouter,
  billing: billingRouter
});

export type AppRouter = typeof appRouter;

