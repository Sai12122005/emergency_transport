import mongoose from "mongoose";

const driverSchema = new mongoose.Schema({
  name: String,
  vehicleNumber: String,
  phone: String,
  location: String,

  available: {
    type: Boolean,
    default: true,
  },
});

const Driver =
  mongoose.models.Driver ||
  mongoose.model("Driver", driverSchema);

export default Driver;