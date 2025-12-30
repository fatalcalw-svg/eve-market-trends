import axios, { AxiosInstance } from "axios";
import config from "../config";

const esi: AxiosInstance = axios.create({
  baseURL: config.ESI_BASE,
  timeout: 10000,
  headers: { Accept: "application/json" },
  params: { datasource: config.ESI_DATASOURCE },
});

export async function fetchEsi<T = any>(
  path: string,
  params?: Record<string, any>
): Promise<T> {
  const res = await esi.get<T>(path, { params });
  return res.data;
}
