import Ride from "../models/ride.model.js";
import { io } from "../server.js";

/* ================= REQUEST RIDE ================= */

export const requestRide = async (req, res) => {
  try {
    const { pickup, destination } = req.body;

    const ride = await Ride.create({
      user: req.user._id,
      pickup,
      destination,
      status: "pending",
    });

    /* 🔥 REALTIME EVENT */
    io.emit("newRide", ride);

    res.status(201).json(ride);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* ================= ACCEPT RIDE ================= */

export const acceptRide = async (req, res) => {
  try {
    const ride = await Ride.findById(req.params.id);

    ride.driver = req.user._id;
    ride.status = "accepted";

    await ride.save();

    io.emit("rideAccepted", ride);

    res.json(ride);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* ================= ADMIN ================= */

export const getAllRides = async (req, res) => {
  const rides = await Ride.find().populate("user driver");
  res.json(rides);
};