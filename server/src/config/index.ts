const toInt = (v: string | undefined, fallback: number) =>
  v ? Number(v) || fallback : fallback;

const config = {
  PORT: process.env.PORT ? Number(process.env.PORT) : 4000,
  CORS_ORIGIN: process.env.CORS_ORIGIN || "*",
  ESI_BASE: process.env.ESI_BASE || "https://esi.evetech.net/latest",
  ESI_DATASOURCE: process.env.ESI_DATASOURCE || "tranquility",
  CACHE_USE_REDIS: (process.env.CACHE_USE_REDIS || "false") === "true",
  REDIS_URL: process.env.REDIS_URL || "redis://localhost:6379",
  RATE_LIMIT_WINDOW_MS: toInt(process.env.RATE_LIMIT_WINDOW_MS, 60_000),
  RATE_LIMIT_MAX: toInt(process.env.RATE_LIMIT_MAX, 120),
};

export default config;
