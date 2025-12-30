import { fetchEsi } from "../clients/esiClient";
import { getCached, setCached } from "./cacheService";

export async function getStatus() {
  const cacheKey = "esi:status";
  const cached = await getCached<any>(cacheKey);
  if (cached) return cached;

  const data = await fetchEsi("/status/");
  await setCached(cacheKey, data, 60);
  return data;
}

export async function getUniverseSystem(systemId: number | string) {
  const cacheKey = `esi:universe:system:${systemId}`;
  const cached = await getCached<any>(cacheKey);
  if (cached) return cached;

  const data = await fetchEsi(
    `/universe/systems/${encodeURIComponent(String(systemId))}/`
  );
  await setCached(cacheKey, data, 300);
  return data;
}

export async function getMarketOrders(
  regionId: number | string,
  page = 1,
  type_id?: number
) {
  const cacheKey = `esi:market:${regionId}:p${page}${
    type_id ? `:t${type_id}` : ""
  }`;
  const cached = await getCached<any>(cacheKey);
  if (cached) return cached;

  const params: any = { page };
  if (type_id !== undefined) params.type_id = type_id;
  const data = await fetchEsi(
    `/markets/${encodeURIComponent(String(regionId))}/orders/`,
    params
  );
  await setCached(cacheKey, data, 30);
  return data;
}
