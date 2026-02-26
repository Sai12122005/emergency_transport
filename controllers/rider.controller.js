import Driver from "../models/Driver.js";
import { selectTransport } from "../utils/transportSelector.js";
import { getLocationScore } from "../utils/locationScore.js";

export const requestRide = async (req, res) => {
  const { name, location, emergencyLevel, situation } = req.body;

  if (!name || !location || !emergencyLevel) {
    return res.status(400).json({ message: "Missing required fields" });
  }

  const transportPriority = selectTransport(emergencyLevel, situation);

  const drivers = await Driver.find({
    available: true,
    transportMode: { $in: transportPriority }
  });

  if (!drivers.length) {
    return res.status(404).json({ message: "No drivers available" });
  }

  let selectedDriver = null;
  let bestScore = Infinity;

  for (const driver of drivers) {
    const score = getLocationScore(location, driver.location);

    if (score < bestScore) {
      bestScore = score;
      selectedDriver = driver;
    }
  }

  selectedDriver.currentLoad += 1;
  if (selectedDriver.currentLoad >= selectedDriver.capacity) {
    selectedDriver.available = false;
  }

  await selectedDriver.save();

  res.json({
    message: "Driver assigned",
    driver: selectedDriver
  });
};