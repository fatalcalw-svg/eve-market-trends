import { Request, Response, NextFunction } from "express";
import * as esiService from "../services/esiService";

export async function getMarketOrdersHandler(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const regionId = req.params.regionId;
    const page = Number(req.query.page || 1);
    const type_id = req.query.type_id ? Number(req.query.type_id) : undefined;

    if (!/^\d+$/.test(regionId))
      return res.status(400).json({ ok: false, error: "Invalid region id" });

    const data = await esiService.getMarketOrders(regionId, page, type_id);
    res.json({ ok: true, page, data });
  } catch (err) {
    next(err);
  }
}
