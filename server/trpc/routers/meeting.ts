import { router, protectedProcedure } from "../router";
import { z } from "zod";
import { db } from "@/db";
import { meetings, meetingParticipants } from "@/db/schema";
import { eq, and } from "drizzle-orm";
import { ensureWithinUsageLimits } from "@/lib/usage";

export const meetingRouter = router({
  list: protectedProcedure.query(async ({ ctx }) => {
    const userId = ctx.session.user.id;
    const result = await db
      .select()
      .from(meetings)
      .where(eq(meetings.hostId, userId))
      .orderBy(meetings.createdAt);
    return result;
  }),

  get: protectedProcedure
    .input(z.object({ id: z.string().uuid() }))
    .query(async ({ input }) => {
      const [meeting] = await db
        .select()
        .from(meetings)
        .where(eq(meetings.id, input.id))
        .limit(1);
      return meeting ?? null;
    }),

  create: protectedProcedure
    .input(
      z.object({
        title: z.string().min(3),
        description: z.string().optional(),
        scheduledFor: z.string().datetime().optional(),
        isPrivate: z.boolean().optional()
      })
    )
    .mutation(async ({ ctx, input }) => {
      await ensureWithinUsageLimits(ctx.session.user.id, "host_meeting");

      const streamCallId = `meeting_${ctx.session.user.id}_${Date.now()}`;

      const [created] = await db
        .insert(meetings)
        .values({
          hostId: ctx.session.user.id,
          title: input.title,
          description: input.description,
          scheduledFor: input.scheduledFor
            ? new Date(input.scheduledFor)
            : null,
          isPrivate: input.isPrivate ?? false,
          streamCallId
        })
        .returning();

      await db.insert(meetingParticipants).values({
        meetingId: created.id,
        userId: ctx.session.user.id,
        role: "host"
      });

      return created;
    }),

  join: protectedProcedure
    .input(z.object({ meetingId: z.string().uuid() }))
    .mutation(async ({ ctx, input }) => {
      const userId = ctx.session.user.id;
      const [existing] = await db
        .select()
        .from(meetingParticipants)
        .where(
          and(
            eq(meetingParticipants.meetingId, input.meetingId),
            eq(meetingParticipants.userId, userId)
          )
        )
        .limit(1);

      if (!existing) {
        await db.insert(meetingParticipants).values({
          meetingId: input.meetingId,
          userId,
          role: "participant"
        });
      }

      return { success: true };
    })
});

