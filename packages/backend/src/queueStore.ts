import { DeviceCommand } from "@qund/shared";

// In-memory store (Replace with Redis or a DB in production)
let deviceQueue: Record<string, DeviceCommand[]> = {};

export const queueStore = {
  addCommand: (deviceId: string, command: DeviceCommand) => {
    if (!deviceQueue[deviceId]) deviceQueue[deviceId] = [];
    deviceQueue[deviceId].push(command);
  },
  getCommands: (deviceId: string) => {
    return deviceQueue[deviceId] ||[];
  },
  removeCommand: (deviceId: string, commandId: string) => {
    if (!deviceQueue[deviceId]) return;
    deviceQueue[deviceId] = deviceQueue[deviceId].filter(
      (cmd) => cmd.command_id !== commandId
    );
  }
};