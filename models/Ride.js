import mongoose from "mongoose";

const rideSchema = new mongoose.Schema(
  {
    requestId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Request",
    },
    driverId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Driver",
    },
    status: {
      type: String,
      default: "assigned",
    },
  },
  { timestamps: true }
);

const Ride =
  mongoose.models.Ride ||
  mongoose.model("Ride", rideSchema);

export default Ride;