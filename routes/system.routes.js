import express from "express";
import { getSystemStats } from "../controllers/system.controller.js";

const router = express.Router();

router.get("/stats", getSystemStats);

export default router;