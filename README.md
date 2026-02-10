📌 Project Description

Meet AI is an AI-powered SaaS video meeting platform designed to help users create, manage, and analyze meetings with the help of intelligent automation. The platform combines modern web technologies with AI-driven features such as automated meeting summaries, AI chat assistance, and meeting insights to improve productivity and collaboration. It is suitable for teams, students, and organizations looking for a scalable, SaaS-style meeting solution.

The application is built as a full-stack system with a modern frontend, secure authentication, real-time communication, AI integration, and subscription-based monetization. The project follows clean architecture principles and is designed to be production-ready and extensible for future enhancements.

🚀 Key Features

✅ User Authentication
Secure authentication using email/password and OAuth (Google & GitHub) with protected routes and session management.

📅 Meeting Management
Create, edit, view, and manage meetings through a structured dashboard.

🎥 Real-Time Video Meetings
Host and join video meetings with real-time participant management.

💬 In-Meeting Chat
Real-time messaging inside meetings for better collaboration.

🤖 AI-Powered Summaries
Automatically generate concise meeting summaries using AI.

🧠 AI Chat Assistant
Ask questions and get intelligent insights related to meeting content.

📄 Transcription & Insights
AI-powered transcription and analysis of meetings for key takeaways.

💳 Subscriptions & Billing
SaaS-style subscription plans with billing and access control.

🎨 Responsive UI
Modern, clean, and mobile-friendly UI built with Tailwind CSS.

🛠 Tech Stack

This is a full-stack AI-powered video meeting SaaS built with:

Next.js 15 (App Router) + React 19 + TypeScript

Tailwind CSS v4 + shadcn/ui

Better Auth (Email/Password + Google + GitHub)

tRPC + Next.js Server Actions

PostgreSQL (Neon) + Drizzle ORM

Stream Video & Stream Chat (Real-time meetings & chat)

OpenAI (Transcription, summarization, AI insights)

Inngest (Background jobs & async processing)

Polar.sh (Subscriptions & billing)

🧠 Project Implementation
🔸 1. Frontend (Next.js + Tailwind CSS)

The frontend is built using Next.js App Router and React with a component-based architecture. Tailwind CSS and shadcn/ui are used to create a responsive, accessible, and modern UI.

🔸 2. Authentication & Authorization

Better Auth is used to handle secure authentication, OAuth login, sessions, and route protection, including role-based access for free and premium users.

🔸 3. Database & Backend Logic

PostgreSQL hosted on Neon is used for data storage, with Drizzle ORM managing schemas, migrations, and queries. Backend communication is handled using tRPC and server actions for end-to-end type safety.

🔸 4. Real-Time Communication

Stream Video SDK enables real-time video meetings, while Stream Chat SDK provides in-meeting messaging and presence features.

🔸 5. AI & Background Jobs

OpenAI powers transcription, summaries, and AI insights. Inngest is used to handle background jobs for AI processing, retries, and scalability.

🔸 6. SaaS Subscriptions

Polar.sh is integrated for subscription plans, billing management, and webhook-based subscription state synchronization.

⚠️ Limitations (Current Version)

Requires third-party services for video, AI, and billing

Advanced analytics and enterprise controls are not included

🌱 Future Scope / Enhancements

Advanced analytics dashboards

Team and organization workspaces

Live transcription during meetings

Admin-level monitoring and controls

Feature usage limits and AI quotas

🚀 Getting Started
1️⃣ Install Dependencies
npm install

2️⃣ Environment Setup

Copy .env.example to .env.local and fill in all required values.

3️⃣ Run Database Migrations
npm run db:generate
npm run db:migrate

4️⃣ Start Development Server
npm run dev

📖 About

Meet AI is a production-grade, portfolio-ready SaaS project showcasing full-stack development skills, real-time systems, AI integration, authentication, payments, and scalable architecture.
