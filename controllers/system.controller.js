import Driver from "../models/driver.model.js";
import Ride from "../models/ride.model.js";
import Request from "../models/request.model.js";

/**
 * GET SYSTEM STATS
 * GET /api/system/stats
 */
export const getSystemStats = async (req, res) => {
  try {
    // Drivers
    const totalDrivers = await Driver.countDocuments();
    const availableDrivers = await Driver.countDocuments({ available: true });

    // Rides
    const activeRides = await Ride.countDocuments({ status: "ongoing" });
    const completedRides = await Ride.countDocuments({ status: "completed" });

    // Requests
    const pendingRequests = await Request.countDocuments({
      status: "pending",
    });

    res.status(200).json({
      totalDrivers,
      availableDrivers,
      activeRides,
      completedRides,
      pendingRequests,
    });

  } catch (error) {
    res.status(500).json({
      message: "Error fetching system stats",
      error: error.message,
    });
  }
};