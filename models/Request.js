import mongoose from "mongoose";

const requestSchema = new mongoose.Schema(
  {
    name: String,
    emergencyType: String,
    location: {
       type: String,
       required: true,
   },
    phone: String,
    status: {
      type: String,
      default: "pending",
    },
  },
  { timestamps: true }
);

/* ✅ FIXES OverwriteModelError */
const Request =
  mongoose.models.Request ||
  mongoose.model("Request", requestSchema);

export default Request;