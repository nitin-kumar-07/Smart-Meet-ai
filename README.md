# Meet AI - AI-powered SaaS video meeting platform

This is a full-stack AI-powered video meeting SaaS built with:

- Next.js 15 (App Router) + React 19 + TypeScript
- Tailwind CSS v4 + shadcn/ui
- Better Auth for authentication (email/password + Google + GitHub)
- tRPC + Next.js Server Actions
- PostgreSQL on Neon + Drizzle ORM
- Stream Video & Stream Chat for real-time meetings
- OpenAI for transcription, summarization and insights
- Inngest for background jobs
- Polar.sh for subscriptions and billing

## Getting started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy `.env.example` to `.env.local` and fill in all required values.

3. Run database migrations:

   ```bash
   npm run db:generate
   npm run db:migrate
   ```

4. Start the dev server:

   ```bash
   npm run dev
   ```

