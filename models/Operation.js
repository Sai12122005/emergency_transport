import mongoose from "mongoose";

const operationSchema = new mongoose.Schema({
  name: String,
  location: String,
  emergencyLevel: String,
  transportType: String,
  driverId: mongoose.Schema.Types.ObjectId,

  status: {
    type: String,
    default: "CREATED"
  },

  progress: {
    type: Number,
    default: 10
  },

  createdAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model("Operation", operationSchema);