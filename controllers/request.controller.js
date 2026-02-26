import Request from "../models/request.model.js";
import Driver from "../models/driver.model.js";   // ✅ THIS WAS MISSING
import Ride from "../models/ride.model.js";
import { io } from "../server.js";
/*
========================================
CREATE NEW REQUEST
POST /api/request
========================================
*/
export const createRequest = async (req, res) => {
  try {
    const { name, emergencyType, location, phone } = req.body;

    if (!name || !emergencyType || !location || !phone) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    // 1️⃣ Create request
    const request = await Request.create({
      name,
      emergencyType,
      location,
      phone,
      status: "pending",
    });

    // 2️⃣ Find available driver
    const driver = await Driver.findOne({
  available: true,
  location: { $regex: new RegExp(`^${location}$`, "i") }
});

    if (!driver) {
      return res.status(200).json({
        message: "Request created but no drivers available",
        request,
      });
    }

    // 3️⃣ Create ride automatically
    // 3️⃣ Create ride automatically
const ride = await Ride.create({
  requestId: request._id,
  driverId: driver._id,
  pickupLocation: location,
  status: "assigned", // ✅ FIXED
}
);
io.emit("newRequest", {
  request,
  driver,
  ride,
});
    // 4️⃣ Lock driver
    driver.available = false;
    await driver.save();

    // 5️⃣ Update request
    request.status = "assigned";
    await request.save();

    res.status(201).json({
      message: "Driver assigned successfully",
      request,
      driver,
      ride,
    });

  } catch (error) {
    res.status(500).json({
      message: "Server Error",
      error: error.message,
    });
  }
};
/*
========================================
GET ALL REQUESTS
GET /api/request
========================================
*/
export const getRequests = async (req, res) => {
  try {
    const requests = await Request.find().sort({ createdAt: -1 });

    res.status(200).json(requests);

  } catch (error) {
    console.error("Get Requests Error:", error);
    res.status(500).json({ message: "Server Error" });
  }
};


/*
========================================
GET SINGLE REQUEST
GET /api/request/:id
========================================
*/
export const getRequestById = async (req, res) => {
  try {
    const request = await Request.findById(req.params.id);

    if (!request) {
      return res.status(404).json({
        message: "Request not found"
      });
    }

    res.status(200).json(request);

  } catch (error) {
    console.error("Get Request By ID Error:", error);
    res.status(500).json({ message: "Server Error" });
  }
};


/*
========================================
UPDATE REQUEST STATUS
PUT /api/request/:id
========================================
*/
export const updateRequestStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const updatedRequest = await Request.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!updatedRequest) {
      return res.status(404).json({
        message: "Request not found"
      });
    }

    res.status(200).json({
      message: "Request updated successfully",
      data: updatedRequest
    });

  } catch (error) {
    console.error("Update Request Error:", error);
    res.status(500).json({ message: "Server Error" });
  }
};


/*
========================================
DELETE REQUEST
DELETE /api/request/:id
========================================
*/
export const deleteRequest = async (req, res) => {
  try {
    const deletedRequest = await Request.findByIdAndDelete(req.params.id);

    if (!deletedRequest) {
      return res.status(404).json({
        message: "Request not found"
      });
    }

    res.status(200).json({
      message: "Request deleted successfully"
    });

  } catch (error) {
    console.error("Delete Request Error:", error);
    res.status(500).json({ message: "Server Error" });
  }
};