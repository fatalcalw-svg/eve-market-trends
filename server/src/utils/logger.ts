const isProd = process.env.NODE_ENV === "production";

const logger = {
  info: (...args: any[]) => {
    if (isProd) {
      console.log(JSON.stringify({ level: "info", msg: args }));
    } else {
      console.log("[INFO]", ...args);
    }
  },
  warn: (...args: any[]) => {
    if (isProd) {
      console.warn(JSON.stringify({ level: "warn", msg: args }));
    } else {
      console.warn("[WARN]", ...args);
    }
  },
  error: (...args: any[]) => {
    if (isProd) {
      console.error(JSON.stringify({ level: "error", msg: args }));
    } else {
      console.error("[ERROR]", ...args);
    }
  },
};

export default logger;
