import { Router } from "express";
import { statusHandler } from "../../controllers/statusController";

const r = Router();
r.get("/", statusHandler);
export default r;
