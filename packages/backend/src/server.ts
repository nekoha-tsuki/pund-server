import express from "express";
import cors from "cors";
import { v4 as uuidv4 } from "uuid";
import { CommandPayload, DeviceCommand } from "@pund/shared";
import { queueStore } from "./queueStore";

const app = express();
app.use(express.json());
app.use(cors());

// ==========================================
// FRONTEND API: Queue a command for a device
// ==========================================
app.post("/api/devices/:deviceId/command", (req, res) => {
  const { deviceId } = req.params;
  const payload = req.body as CommandPayload;

  const newCommand: DeviceCommand = {
    command_id: uuidv4(),
    timestamp: Date.now(),
    type: payload.type,
    args: payload.args,
  };

  queueStore.addCommand(deviceId, newCommand);
  console.log(`[Backend] Queued '${payload.type}' for device ${deviceId}`);
  
  res.status(202).json({ message: "Command queued", command_id: newCommand.command_id });
});

// ==========================================
// DEVICE API: Physical device polls this
// ==========================================
app.get("/api/devices/:deviceId/pending-commands", (req, res) => {
  const commands = queueStore.getCommands(req.params.deviceId);
  res.json(commands);
});

// ==========================================
// DEVICE API: Physical device acks completion
// ==========================================
app.post("/api/devices/:deviceId/commands/:commandId/ack", (req, res) => {
  const { deviceId, commandId } = req.params;
  queueStore.removeCommand(deviceId, commandId);
  console.log(`[Backend] Command ${commandId} completed by ${deviceId}`);
  res.sendStatus(200);
});

app.listen(3000, () => console.log("Backend running on http://localhost:3000"));