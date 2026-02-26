import mongoose from "mongoose";

const riderRequestSchema = new mongoose.Schema({
  name: String,
  location: String,
  emergencyLevel: String,
  assignedDriver: String,
  status: { type: String, default: "PENDING" }
}, { timestamps: true });

export default mongoose.model("RiderRequest", riderRequestSchema);