import IORedis from "ioredis";
import config from "../config";
import logger from "../utils/logger";

let redis: IORedis | null = null;

if (config.CACHE_USE_REDIS) {
  redis = new IORedis(config.REDIS_URL);
  redis.on("error", (err) => logger.error("Redis error", err));
}

export default redis;
