import React, { useEffect, useState } from "react";
import { getMarketOrders } from "../services/esiService";
import type { MarketOrder } from "../types";

export default function MarketOrders() {
  const [regionId, setRegionId] = useState("10000002");
  const [orders, setOrders] = useState<MarketOrder[] | null>(null);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchOrders(regionId, page);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function fetchOrders(rid: string, p = 1) {
    setLoading(true);
    setError(null);
    setOrders(null);
    try {
      const data = await getMarketOrders(rid, p);
      setOrders(data);
    } catch (err: any) {
      setError(err?.message || "Failed");
    } finally {
      setLoading(false);
    }
  }

  function onSearch(e?: React.FormEvent) {
    e?.preventDefault();
    setPage(1);
    fetchOrders(regionId, 1);
  }

  return (
    <div>
      <form
        onSubmit={onSearch}
        style={{ display: "flex", gap: 8, alignItems: "center" }}
      >
        <input value={regionId} onChange={(e) => setRegionId(e.target.value)} />
        <button type="submit">Fetch</button>
        <div style={{ marginLeft: "auto" }}>
          <small>Page:</small> {page}
        </div>
      </form>

      {loading && <div style={{ marginTop: 8 }}>Loading market orders…</div>}
      {error && (
        <div style={{ marginTop: 8, color: "#ff8a8a" }}>Error: {error}</div>
      )}

      {orders && (
        <div style={{ marginTop: 10 }}>
          <table>
            <thead>
              <tr>
                <th>Type</th>
                <th>Price</th>
                <th>Volume</th>
                <th>Is Buy</th>
                <th>Location</th>
              </tr>
            </thead>
            <tbody>
              {orders.slice(0, 50).map((o, i) => (
                <tr key={i}>
                  <td>{o.type_id}</td>
                  <td>{o.price}</td>
                  <td>
                    {o.volume_remain}/{o.volume_total}
                  </td>
                  <td>{o.is_buy_order ? "Buy" : "Sell"}</td>
                  <td>{o.location_id}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div style={{ marginTop: 8 }}>
            <small>
              Showing first 50 items (ESI returns paginated results).
            </small>
          </div>
        </div>
      )}
    </div>
  );
}
