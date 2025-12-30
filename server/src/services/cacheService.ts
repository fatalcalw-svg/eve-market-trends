import NodeCache from "node-cache";
import redisClient from "../clients/redisClient";
import logger from "../utils/logger";

const localCache = new NodeCache();

export async function getCached<T>(key: string): Promise<T | null> {
  // Try Redis first (if present)
  if (redisClient) {
    try {
      const v = await redisClient.get(key);
      if (v) return JSON.parse(v) as T;
    } catch (err) {
      logger.warn("Redis get failed, falling back to local cache", err as any);
    }
  }
  const hit = localCache.get<T>(key);
  return hit ?? null;
}

export async function setCached<T>(
  key: string,
  value: T,
  ttlSec = 60
): Promise<void> {
  if (redisClient) {
    try {
      await redisClient.set(key, JSON.stringify(value), "EX", ttlSec);
      return;
    } catch (err) {
      logger.warn("Redis set failed, falling back to local cache", err as any);
    }
  }
  localCache.set(key, value, ttlSec);
}
