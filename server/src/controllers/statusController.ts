import { Request, Response, NextFunction } from "express";
import * as esiService from "../services/esiService";

export async function statusHandler(
  _req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const data = await esiService.getStatus();
    res.json({ ok: true, data });
  } catch (err) {
    next(err);
  }
}
