import mongoose from "mongoose";

const destinationSchema = new mongoose.Schema({
  name: { type: String, required: true },

  type: {
    type: String,
    enum: [
      "HOSPITAL",
      "POLICE",
      "FIRE",
      "RELIEF",
      "EVACUATION",
      "OTHER"
    ],
    required: true
  },

  location: { type: String, required: true }, // STRING ONLY

  level: {
    type: String,
    enum: ["LOW", "MEDIUM", "HIGH", "CRITICAL"],
    required: true
  },

  supportedTransport: [String], // AMBULANCE, BUS, BOAT, TEMPO
  capacity: { type: Number, default: 10 }
});

export default mongoose.model("Destination", destinationSchema);
