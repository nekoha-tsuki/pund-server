import { CommandPayload } from "@pund/shared";

const BACKEND_URL = "http://localhost:3000";

export const sendDeviceCommand = async (deviceId: string, payload: CommandPayload) => {
  const response = await fetch(`${BACKEND_URL}/api/devices/${deviceId}/command`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!response.ok) throw new Error("Failed to send command");
  return response.json();
};