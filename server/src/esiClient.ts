import axios from "axios";

const esi = axios.create({
  baseURL: "https://esi.evetech.net/latest",
  timeout: 10000,
  headers: { Accept: "application/json" },
  params: { datasource: "tranquility" },
});

export async function getStatus(): Promise<any> {
  const res = await esi.get("/status/");
  return res.data;
}

export async function getUniverseSystem(
  systemId: number | string
): Promise<any> {
  const res = await esi.get(
    `/universe/systems/${encodeURIComponent(String(systemId))}/`
  );
  return res.data;
}

export async function getMarketOrders(
  regionId: number | string,
  page = 1,
  type_id?: number
): Promise<any> {
  const params: Record<string, any> = { page };
  if (type_id !== undefined) params.type_id = type_id;
  const res = await esi.get(
    `/markets/${encodeURIComponent(String(regionId))}/orders/`,
    { params }
  );
  return res.data;
}
