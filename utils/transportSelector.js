export const selectTransport = (emergencyLevel, situation) => {
  if (situation === "FLOOD") return ["BOAT", "BUS"];
  if (situation === "FIRE") return ["AMBULANCE", "CAR"];
  if (situation === "ACCIDENT") return ["AMBULANCE", "TEMPO"];

  return {
    HIGH: ["AMBULANCE", "CAR"],
    MEDIUM: ["CAR", "BUS"],
    LOW: ["BIKE", "BUS"]
  }[emergencyLevel];
};