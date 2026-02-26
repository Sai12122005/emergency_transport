export function decideTransport(emergencyLevel, useCase) {
  if (emergencyLevel === "HIGH") return "AMBULANCE";

  if (useCase === "DISASTER") return "BUS";

  return "CAR";
}