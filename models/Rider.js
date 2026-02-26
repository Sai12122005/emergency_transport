const riderSchema = new mongoose.Schema({
  name: String,

  location: {
    type: String, // 👈 STRING LOCATION
    required: true
  },

  emergencyLevel: {
    type: String,
    enum: ["LOW", "MEDIUM", "HIGH", "CRITICAL"]
  },

  situation: String
});