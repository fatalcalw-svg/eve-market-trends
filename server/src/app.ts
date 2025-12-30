import express from "express";
import cors from "cors";
import rateLimit from "express-rate-limit";
import routes from "./routes";
import errorHandler from "./middlewares/errorHandler";
import requestLogger from "./middlewares/requestLogger";
import config from "./config";

const app = express();

// Middlewares
app.use(cors({ origin: config.CORS_ORIGIN }));
app.use(express.json());
app.use(requestLogger);

// Basic rate-limiter
app.use(
  rateLimit({
    windowMs: config.RATE_LIMIT_WINDOW_MS,
    max: config.RATE_LIMIT_MAX,
    standardHeaders: true,
    legacyHeaders: false,
  })
);

// Routes
app.use("/api", routes);

// Health
app.get("/health", (_req, res) =>
  res.json({ ok: true, uptime: process.uptime() })
);

// Error handler (should be last)
app.use(errorHandler);

export default app;
