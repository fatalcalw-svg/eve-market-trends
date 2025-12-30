import { Request, Response, NextFunction } from "express";
import * as esiService from "../services/esiService";

export async function getSystem(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const id = req.params.id;
    if (!/^\d+$/.test(id))
      return res.status(400).json({ ok: false, error: "Invalid system id" });

    const data = await esiService.getUniverseSystem(id);
    res.json({ ok: true, data });
  } catch (err) {
    next(err);
  }
}
