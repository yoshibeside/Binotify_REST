declare global {
  namespace NodeJS {
    interface ProcessEnv {
      NODE_ENV: "development" | "production";
      PORT: string;
      SUBSCRIPTION_SERVICE_URL: string;
      SUBSCRIPTION_SERVICE_API_KEY: string;
      REDIS_PASSWORD: string;
      REDIS_DATA_KEY: string;
    }
  }
}

export {};
