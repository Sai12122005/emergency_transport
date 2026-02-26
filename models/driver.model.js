import mongoose from "mongoose";

const driverSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  transportType: {
    type: String,
    required: true, // ambulance / auto / van
  },
  location: {
  type: String,
  required: true
},
  capacity: {
    type: Number,
    default: 1,
  },
  available: {
    type: Boolean,
    default: true,
  },
});

export default mongoose.models.Driver ||
  mongoose.model("Driver", driverSchema);