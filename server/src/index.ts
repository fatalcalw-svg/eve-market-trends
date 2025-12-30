import dotenv from "dotenv";
dotenv.config();

import http from "http";
import app from "./app";
import logger from "./utils/logger";

const PORT = process.env.PORT ? Number(process.env.PORT) : 4000;

const server = http.createServer(app);

server.listen(PORT, () => {
  logger.info(`Server listening on port ${PORT}`);
});

process.on("unhandledRejection", (reason) => {
  logger.error("Unhandled Rejection:", reason as any);
});
process.on("uncaughtException", (err) => {
  logger.error("Uncaught Exception:", err);
});
