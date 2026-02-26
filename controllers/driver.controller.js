import Driver from "../models/driver.model.js";

/**
 * GET ALL DRIVERS
 */
export const getAllDrivers = async (req, res) => {
  try {
    const drivers = await Driver.find();
    res.json(drivers);
  } catch (error) {
    res.status(500).json({
      message: "Error fetching drivers",
      error: error.message,
    });
  }
};

/**
 * GET AVAILABLE DRIVERS
 */
export const getAvailableDrivers = async (req, res) => {
  try {
    const drivers = await Driver.find({ available: true });
    res.json(drivers);
  } catch (error) {
    res.status(500).json({
      message: "Error fetching available drivers",
      error: error.message,
    });
  }
};

/**
 * CREATE DRIVER
 */
export const createDriver = async (req, res) => {
  try {
    console.log("BODY RECEIVED:", req.body);

    const { name, transportType, currentLocation, capacity } = req.body;

    // ✅ Correct validation
    if (!name || !transportType || !currentLocation) {
      return res.status(400).json({
        message: "name, transportType and currentLocation are required",
      });
    }

    const driver = new Driver({
      name,
      transportType,
      currentLocation,
      capacity: capacity || 1,
      available: true,
    });

    const savedDriver = await driver.save();

    res.status(201).json(savedDriver);

  } catch (error) {
    res.status(500).json({
      message: "Error creating driver",
      error: error.message,
    });
  }
};

/**
 * UPDATE AVAILABILITY
 */
export const updateAvailability = async (req, res) => {
  try {
    const { available } = req.body;

    const driver = await Driver.findByIdAndUpdate(
      req.params.id,
      { available },
      { new: true }
    );

    if (!driver) {
      return res.status(404).json({ message: "Driver not found" });
    }

    res.json(driver);

  } catch (error) {
    res.status(500).json({
      message: "Error updating driver",
      error: error.message,
    });
  }
};

/**
 * DELETE DRIVER
 */
export const deleteDriver = async (req, res) => {
  try {
    const driver = await Driver.findByIdAndDelete(req.params.id);

    if (!driver) {
      return res.status(404).json({ message: "Driver not found" });
    }

    res.json({ message: "Driver deleted successfully" });

  } catch (error) {
    res.status(500).json({
      message: "Error deleting driver",
      error: error.message,
    });
  }
};