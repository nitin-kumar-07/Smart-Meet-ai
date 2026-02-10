import {
  pgTable,
  uuid,
  text,
  timestamp,
  boolean,
  integer,
  jsonb
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

export const users = pgTable("users", {
  id: uuid("id").primaryKey().defaultRandom(),
  email: text("email").notNull().unique(),
  name: text("name"),
  image: text("image"),
  role: text("role").notNull().default("free"), // 'free' | 'premium' | 'admin'
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow()
});

export const meetings = pgTable("meetings", {
  id: uuid("id").primaryKey().defaultRandom(),
  hostId: uuid("host_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  title: text("title").notNull(),
  description: text("description"),
  streamCallId: text("stream_call_id").notNull().unique(),
  scheduledFor: timestamp("scheduled_for", { withTimezone: true }),
  startedAt: timestamp("started_at", { withTimezone: true }),
  endedAt: timestamp("ended_at", { withTimezone: true }),
  isPrivate: boolean("is_private").notNull().default(false),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow()
});

export const meetingParticipants = pgTable("meeting_participants", {
  meetingId: uuid("meeting_id")
    .notNull()
    .references(() => meetings.id, { onDelete: "cascade" }),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  role: text("role").notNull().default("participant"), // 'host' | 'cohost' | 'participant'
  joinedAt: timestamp("joined_at", { withTimezone: true }).defaultNow(),
  leftAt: timestamp("left_at", { withTimezone: true })
});

export const messages = pgTable("messages", {
  id: uuid("id").primaryKey().defaultRandom(),
  meetingId: uuid("meeting_id")
    .notNull()
    .references(() => meetings.id, { onDelete: "cascade" }),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  streamMessageId: text("stream_message_id").notNull().unique(),
  content: text("content").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow()
});

export const aiTranscripts = pgTable("ai_transcripts", {
  id: uuid("id").primaryKey().defaultRandom(),
  meetingId: uuid("meeting_id")
    .notNull()
    .references(() => meetings.id, { onDelete: "cascade" }),
  text: text("text").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow()
});

export const aiSummaries = pgTable("ai_summaries", {
  id: uuid("id").primaryKey().defaultRandom(),
  meetingId: uuid("meeting_id")
    .notNull()
    .references(() => meetings.id, { onDelete: "cascade" }),
  summary: text("summary").notNull(),
  actionItems: jsonb("action_items").$type<
    { title: string; owner?: string; dueDate?: string }[]
  >(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow()
});

export const aiInsights = pgTable("ai_insights", {
  id: uuid("id").primaryKey().defaultRandom(),
  meetingId: uuid("meeting_id")
    .notNull()
    .references(() => meetings.id, { onDelete: "cascade" }),
  type: text("type").notNull(), // 'topic', 'decision', 'risk', etc.
  content: text("content").notNull(),
  metadata: jsonb("metadata").$type<Record<string, unknown>>(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow()
});

export const subscriptions = pgTable("subscriptions", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  provider: text("provider").notNull().default("polar"),
  externalId: text("external_id").notNull().unique(),
  status: text("status").notNull(), // 'active' | 'canceled' | 'past_due' | ...
  planId: text("plan_id").notNull(), // e.g. 'pro-monthly'
  currentPeriodEnd: timestamp("current_period_end", {
    withTimezone: true
  }),
  cancelAtPeriodEnd: boolean("cancel_at_period_end").notNull().default(false),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow()
});

export const usageLimits = pgTable("usage_limits", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  periodStart: timestamp("period_start", { withTimezone: true }).notNull(),
  periodEnd: timestamp("period_end", { withTimezone: true }).notNull(),
  aiMinutesUsed: integer("ai_minutes_used").notNull().default(0),
  aiMinutesLimit: integer("ai_minutes_limit").notNull().default(60),
  meetingsHosted: integer("meetings_hosted").notNull().default(0),
  meetingsLimit: integer("meetings_limit").notNull().default(30)
});

// Relations
export const usersRelations = relations(users, ({ many }) => ({
  meetings: many(meetings),
  subscriptions: many(subscriptions),
  usageLimits: many(usageLimits)
}));

export const meetingsRelations = relations(meetings, ({ one, many }) => ({
  host: one(users, {
    fields: [meetings.hostId],
    references: [users.id]
  }),
  participants: many(meetingParticipants),
  messages: many(messages),
  transcripts: many(aiTranscripts),
  summaries: many(aiSummaries),
  insights: many(aiInsights)
}));

