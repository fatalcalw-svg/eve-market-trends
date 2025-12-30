import axios from "./axiosInstance";
import type { EsiStatus, UniverseSystem, MarketOrder } from "../types";

// Thin API wrapper that mirrors server endpoints
export async function fetchStatus(): Promise<EsiStatus> {
  const res = await axios.get("/api/status");
  if (!res.data?.ok)
    throw new Error(res.data?.error || "Failed to fetch status");
  return res.data.data as EsiStatus;
}

export async function fetchUniverseSystem(
  id: string | number
): Promise<UniverseSystem> {
  const res = await axios.get(`/api/universe/systems/${id}`);
  if (!res.data?.ok)
    throw new Error(res.data?.error || "Failed to fetch system");
  return res.data.data as UniverseSystem;
}

export async function fetchMarketOrders(
  regionId: string | number,
  page = 1,
  type_id?: number
): Promise<MarketOrder[]> {
  const res = await axios.get(`/api/markets/${regionId}/orders`, {
    params: { page, type_id },
  });
  if (!res.data?.ok)
    throw new Error(res.data?.error || "Failed to fetch market orders");
  return res.data.data as MarketOrder[];
}
