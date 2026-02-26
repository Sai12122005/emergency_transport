import Driver from "../models/Driver.js";

export async function findAvailableDriver(transportType) {
  const driver = await Driver.findOne({
    transportType,
    isAvailable: true
  });

  return driver;
}