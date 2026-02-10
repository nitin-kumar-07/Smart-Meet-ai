import { router, protectedProcedure } from "../router";

export const userRouter = router({
  me: protectedProcedure.query(async ({ ctx }) => {
    return ctx.session.user;
  })
});

