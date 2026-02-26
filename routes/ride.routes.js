import express from "express";
import {
  requestRide,
  acceptRide,
  getAllRides,
} from "../controllers/ride.controller.js";

import {
  protect,
  authorizeRoles,
} from "../middleware/auth.middleware.js";

const router = express.Router();

/* USER requests ride */
router.post(
  "/request",
  protect,
  authorizeRoles("user"),
  requestRide
);

/* DRIVER accepts ride */
router.patch(
  "/accept/:id",
  protect,
  authorizeRoles("driver"),
  acceptRide
);

/* ADMIN view rides */
router.get(
  "/",
  protect,
  authorizeRoles("admin"),
  getAllRides
);

export default router;