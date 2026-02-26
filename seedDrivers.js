import mongoose from "mongoose";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import Driver from "./models/driver.model.js";

dotenv.config();

/**
 * Driver seed data
 */
const drivers = [
  {
    name: "Ravi Kumar",
    transportType: "AMBULANCE",
    currentLocation: "Chennai",
    capacity: 2,
    available: true,
  },
  {
    name: "Suresh",
    transportType: "CAR",
    currentLocation: "Chennai",
    capacity: 4,
    available: true,
  },
  {
    name: "Mahesh",
    transportType: "BIKE",
    currentLocation: "Chennai",
    capacity: 1,
    available: true,
  },
  {
    name: "Arun",
    transportType: "AUTO",
    currentLocation: "Tambaram",
    capacity: 3,
    available: true,
  },
  {
    name: "Karthik",
    transportType: "AMBULANCE",
    currentLocation: "Velachery",
    capacity: 2,
    available: true,
  },
];

/**
 * Insert drivers into DB
 */
const seedDrivers = async () => {
  try {
    await connectDB();

    // optional: clear old drivers
    await Driver.deleteMany();

    // insert new drivers
    await Driver.insertMany(drivers);

    console.log("✅ Drivers added successfully!");
    process.exit();
  } catch (error) {
    console.error("❌ Error seeding drivers:", error);
    process.exit(1);
  }
};

seedDrivers();