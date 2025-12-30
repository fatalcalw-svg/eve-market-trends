import React from "react";
import Status from "../components/Status";
import SystemLookup from "../components/SystemLookup";
import MarketOrders from "../components/MarketOrders";

export default function Home() {
  return (
    <div>
      <section className="card">
        <h2>Server / ESI Status</h2>
        <Status />
      </section>

      <section className="card">
        <h2>Universe — System Lookup</h2>
        <SystemLookup />
      </section>

      <section className="card">
        <h2>Markets — Region Orders</h2>
        <MarketOrders />
      </section>
    </div>
  );
}
