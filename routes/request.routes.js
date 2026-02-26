import express from "express";
import {
  createRequest,
  getRequests,
  getRequestById,
  updateRequestStatus,
  deleteRequest
} from "../controllers/request.controller.js";

const router = express.Router();

router.post("/", createRequest);
router.get("/", getRequests);
router.get("/:id", getRequestById);
router.put("/:id", updateRequestStatus);
router.delete("/:id", deleteRequest);

export default router;