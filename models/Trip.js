import mongoose from "mongoose";

const tripSchema = new mongoose.Schema(
  {
    riderName: {
      type: String,
      required: true,
      minlength: 2
    },
    pickupLocation: {
      type: String,
      required: true
    },
    emergencyLevel: {
      type: String,
      enum: ["LOW", "MEDIUM", "HIGH"],
      required: true
    },
    status: {
      type: String,
      enum: ["REQUESTED", "ASSIGNED", "COMPLETED"],
      default: "REQUESTED"
    }
  },
  { timestamps: true }
);

export default mongoose.model("Trip", tripSchema);