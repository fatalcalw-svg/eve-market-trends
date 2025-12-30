import React from "react";
import { useApi } from "../hooks/useApi";
import { getStatus } from "../services/esiService";

export default function Status() {
  const { data: status, loading, error } = useApi(() => getStatus(), []);

  if (loading) return <div>Loading status…</div>;
  if (error) return <div style={{ color: "#ff8a8a" }}>Error: {error}</div>;
  if (!status) return <div>No status</div>;

  return (
    <div>
      <div>Players: {status.players}</div>
      <div>Server version: {status.server_version}</div>
      <div>Start time: {status.start_time}</div>
      <div style={{ marginTop: 8 }}>
        <small>Raw:</small>
      </div>
      <pre>{JSON.stringify(status, null, 2)}</pre>
    </div>
  );
}
