import mongoose from "mongoose";

const requestSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    emergencyType: { type: String, required: true },
    location: { type: String, required: true },
    phone: { type: String, required: true },
    status: {
      type: String,
      default: "pending",
    },
  },
  { timestamps: true }
);

/* ✅ prevents overwrite model error */
export default mongoose.models.Request ||
  mongoose.model("Request", requestSchema);