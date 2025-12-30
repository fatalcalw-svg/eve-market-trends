import { Router } from "express";
import { getSystem } from "../../controllers/universeController";

const r = Router();
r.get("/systems/:id", getSystem);
export default r;
