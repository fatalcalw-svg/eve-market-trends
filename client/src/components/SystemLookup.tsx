import React, { useState } from "react";
import { getUniverseSystem } from "../services/esiService";

export default function SystemLookup() {
  const [id, setId] = useState("");
  const [result, setResult] = useState<any | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function lookup(e?: React.FormEvent) {
    e?.preventDefault();
    setError(null);
    setResult(null);
    if (!/^\d+$/.test(id)) {
      setError("System ID must be a number (e.g. 30000142)");
      return;
    }
    setLoading(true);
    try {
      const data = await getUniverseSystem(id);
      setResult(data);
    } catch (err: any) {
      setError(err?.message || "Failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <form
        onSubmit={lookup}
        style={{ display: "flex", gap: 8, alignItems: "center" }}
      >
        <input
          placeholder="System ID (e.g. 30000142)"
          value={id}
          onChange={(e) => setId(e.target.value)}
        />
        <button type="submit">Lookup</button>
      </form>

      {loading && <div style={{ marginTop: 8 }}>Loading…</div>}
      {error && (
        <div style={{ marginTop: 8, color: "#ff8a8a" }}>Error: {error}</div>
      )}
      {result && (
        <div style={{ marginTop: 12 }}>
          <table>
            <tbody>
              <tr>
                <th>Name</th>
                <td>{result.name}</td>
              </tr>
              <tr>
                <th>Security</th>
                <td>{result.security_status}</td>
              </tr>
              <tr>
                <th>Constellation</th>
                <td>{result.constellation_id}</td>
              </tr>
              <tr>
                <th>Position</th>
                <td>
                  {result.position
                    ? `${result.position.x.toFixed(
                        2
                      )}, ${result.position.y.toFixed(
                        2
                      )}, ${result.position.z.toFixed(2)}`
                    : "n/a"}
                </td>
              </tr>
            </tbody>
          </table>
          <pre>{JSON.stringify(result, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}
