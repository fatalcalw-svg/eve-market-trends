import {
  fetchStatus,
  fetchUniverseSystem,
  fetchMarketOrders,
} from "../api/esiApi";
import type { EsiStatus, UniverseSystem, MarketOrder } from "../types";

/**
 * Very small in-memory cache for demo purposes.
 * For production use react-query / swr or a global cache.
 */
const cache = new Map<string, any>();

export async function getStatus(): Promise<EsiStatus> {
  const key = "status";
  if (cache.has(key)) return cache.get(key);
  const data = await fetchStatus();
  cache.set(key, data);
  return data;
}

export async function getUniverseSystem(
  systemId: string | number
): Promise<UniverseSystem> {
  const key = `system:${systemId}`;
  if (cache.has(key)) return cache.get(key);
  const data = await fetchUniverseSystem(systemId);
  cache.set(key, data);
  return data;
}

export async function getMarketOrders(
  regionId: string | number,
  page = 1,
  type_id?: number
): Promise<MarketOrder[]> {
  const key = `market:${regionId}:p${page}${type_id ? `:t${type_id}` : ""}`;
  if (cache.has(key)) return cache.get(key);
  const data = await fetchMarketOrders(regionId, page, type_id);
  cache.set(key, data);
  return data;
}
