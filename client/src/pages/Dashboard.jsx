import { useEffect, useState } from "react";
import { getMonitors } from "../services/api";
import MonitorCard from "../components/MonitorCard";

export default function Dashboard() {
  const [monitors, setMonitors] = useState([]);

  useEffect(() => {
    getMonitors().then(setMonitors);
  }, []);

  return (
    <main style={{ maxWidth: 600, margin: "0 auto", padding: 16 }}>
      <h1>NexTrace</h1>
      {monitors.map((m) => (
        <MonitorCard key={m.id} {...m} />
      ))}
    </main>
  );
}