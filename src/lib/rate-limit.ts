import { headers } from "next/headers";
import type { RateLimitOptions, RateLimitResult } from "@/types";

const rateLimitStore = new Map<string, readonly number[]>();

export const checkRateLimit = (
  key: string,
  options: RateLimitOptions
): RateLimitResult => {
  const currentTime = Date.now();
  const windowStartTime = currentTime - options.windowMs;
  const existingTimestamps = rateLimitStore.get(key) ?? [];
  const activeTimestamps = existingTimestamps.filter(
    (timestamp) => timestamp > windowStartTime
  );

  if (activeTimestamps.length >= options.limit) {
    const oldestActiveTimestamp = activeTimestamps[0] ?? currentTime;
    const retryAfterMs = oldestActiveTimestamp + options.windowMs - currentTime;
    const retryAfterSeconds = Math.max(1, Math.ceil(retryAfterMs / 1000));

    return {
      isAllowed: false,
      remaining: 0,
      retryAfterSeconds,
    };
  }

  const updatedTimestamps = [...activeTimestamps, currentTime];
  rateLimitStore.set(key, updatedTimestamps);

  if (rateLimitStore.size > 1000) {
    for (const [storeKey, timestamps] of rateLimitStore.entries()) {
      const valid = timestamps.filter((timestamp) => timestamp > windowStartTime);
      if (valid.length === 0) {
        rateLimitStore.delete(storeKey);
      } else {
        rateLimitStore.set(storeKey, valid);
      }
    }
  }

  return {
    isAllowed: true,
    remaining: options.limit - updatedTimestamps.length,
    retryAfterSeconds: 0,
  };
};

export const getClientIp = async (): Promise<string> => {
  const headerList = await headers();
  const forwardedFor = headerList.get("x-forwarded-for");
  if (forwardedFor) {
    const firstIp = forwardedFor.split(",")[0]?.trim();
    if (firstIp) {
      return firstIp;
    }
  }
  const realIp = headerList.get("x-real-ip");
  if (realIp) {
    return realIp.trim();
  }
  return "127.0.0.1";
};

