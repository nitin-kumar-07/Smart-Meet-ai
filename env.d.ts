namespace NodeJS {
  interface ProcessEnv {
    DATABASE_URL: string;
    BETTER_AUTH_SECRET: string;
    BETTER_AUTH_URL: string;

    GOOGLE_CLIENT_ID: string;
    GOOGLE_CLIENT_SECRET: string;
    GITHUB_CLIENT_ID: string;
    GITHUB_CLIENT_SECRET: string;

    STREAM_VIDEO_API_KEY: string;
    STREAM_VIDEO_SECRET: string;
    STREAM_CHAT_API_KEY: string;
    STREAM_CHAT_SECRET: string;

    OPENAI_API_KEY: string;

    POLAR_SECRET: string;
    POLAR_WEBHOOK_SECRET: string;

    NEXT_PUBLIC_POLAR_PUBLIC_KEY: string;
    NEXT_PUBLIC_APP_URL: string;

    INNGEST_EVENT_KEY: string;
  }
}

