import { useState } from "react";
import { CommandPayload } from "@pund/shared";
import { sendDeviceCommand } from "./apiClient";

function ControlPanel({ deviceId }: { deviceId: string }) {
  const [angle, setAngle] = useState<number>(10);
  const [status, setStatus] = useState<string>("Idle");

  const handleRotate = async () => {
    setStatus("Queueing command...");

    // TypeScript guarantees this payload matches exactly what the backend expects!
    const payload: CommandPayload = {
      type: "rotate",
      args: { angle }, 
    };

    try {
      await sendDeviceCommand(deviceId, payload);
      setStatus("Command waiting in queue for device...");
      
      // Reset status after a few seconds
      setTimeout(() => setStatus("Idle"), 3000);
    } catch (error) {
      setStatus("Error connecting to backend");
    }
  };

  return (
    <div style={{ padding: "20px", border: "1px solid #ccc", width: "300px" }}>
      <h3>Control Device: {deviceId}</h3>
      
      <div style={{ marginBottom: "15px" }}>
        <label>Rotate Angle: </label>
        <input 
          type="number" 
          value={angle} 
          onChange={(e) => setAngle(Number(e.target.value))} 
        />
      </div>

      <button onClick={handleRotate} style={{ cursor: "pointer" }}>
        Send Rotate Command
      </button>

      <p style={{ fontSize: "12px", color: "gray" }}>Status: {status}</p>
    </div>
  );
}

export default ControlPanel;