export type EsiStatus = {
  players?: number;
  server_version?: string;
  start_time?: string;
  [k: string]: any;
};

export type UniverseSystem = {
  name: string;
  security_status?: number;
  constellation_id?: number;
  position?: { x: number; y: number; z: number };
  [k: string]: any;
};

export type MarketOrder = {
  type_id: number;
  price: number;
  volume_remain: number;
  volume_total: number;
  is_buy_order: boolean;
  location_id: number;
  [k: string]: any;
};
