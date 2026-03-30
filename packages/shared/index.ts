// Define arguments for the rotate command
export type RotateArgs = { angle: number };

// The strict command structures (Extensible for future commands)
export type CommandPayload = 
  | { type: "rotate"; args: RotateArgs };

// The final object stored in the backend and sent to the device
export type DeviceCommand = {
  command_id: string;
  timestamp: number;
} & CommandPayload;