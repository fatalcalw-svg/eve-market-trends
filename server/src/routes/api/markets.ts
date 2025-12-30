import { Router } from "express";
import { getMarketOrdersHandler } from "../../controllers/marketsController";

const r = Router();
r.get("/:regionId/orders", getMarketOrdersHandler);
export default r;
