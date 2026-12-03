import express from "express";

const router = express.Router();

import {
  getAppointments,
  bookAppointment,
} from "../controllers/apponmentController.js";

router.get("/", getAppointments);

// BOOK appointment
router.post("/", bookAppointment);

export default router;
