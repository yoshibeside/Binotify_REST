declare global {
  namespace NodeJS {
    interface ProcessEnv {
      NODE_ENV: "development" | "production";
      PORT: string;
      SUBSCRIPTION_SERVICE_URL: string;
      SUBSCRIPTION_SERVICE_API_KEY: string;
      REDIS_PASSWORD: string;
      REDIS_URL: string;
      JWT_SECRET: string;
    }
  }
}

export {};
