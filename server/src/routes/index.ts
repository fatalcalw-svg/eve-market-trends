import { Router } from "express";
import statusRoutes from "./api/status";
import universeRoutes from "./api/universe";
import marketsRoutes from "./api/markets";

const router = Router();

router.use("/status", statusRoutes);
router.use("/universe", universeRoutes);
router.use("/markets", marketsRoutes);

export default router;
