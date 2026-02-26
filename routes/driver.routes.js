import express from "express";

import {
  getAllDrivers,
  getAvailableDrivers,
  createDriver,
  updateAvailability,
  deleteDriver,
} from "../controllers/driver.controller.js";

import {
  protect,
  authorizeRoles,
} from "../middleware/auth.middleware.js";

const router = express.Router();

/*
Base URL → /api/driver
*/

/* ADMIN ONLY */
router.get("/", protect, authorizeRoles("admin"), getAllDrivers);

router.post("/", protect, authorizeRoles("admin"), createDriver);

router.delete(
  "/:id",
  protect,
  authorizeRoles("admin"),
  deleteDriver
);

/* DRIVER + ADMIN */
router.patch(
  "/:id/availability",
  protect,
  authorizeRoles("driver", "admin"),
  updateAvailability
);

/* PUBLIC */
router.get("/available", getAvailableDrivers);

export default router;