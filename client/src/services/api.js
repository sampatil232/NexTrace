export async function getMonitors() {
  return [
    { id: 1, name: "Login API", status: "up", latency: 120 },
    { id: 2, name: "Payment API", status: "down", latency: null },
  ];
}