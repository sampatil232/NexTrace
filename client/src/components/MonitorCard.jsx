export default function MonitorCard({ name, status, latency }) {
  return (
    <div style={{ border: "1px solid #ccc", borderRadius: 8, padding: 16, marginBottom: 12 }}>
      <h3>{name}</h3>
      <p>{status === "up" ? "🟢 Up" : "🔴 Down"}</p>
      <p>Latency: {latency === null ? "N/A" : `${latency} ms`}</p>
    </div>
  );
}