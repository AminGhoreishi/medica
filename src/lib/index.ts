export * from "./fonts";
export * from "./utils";
export * from "./db";

export const appConfig = {
  apiBaseUrl: process.env.NEXT_PUBLIC_API_URL || "",
};
