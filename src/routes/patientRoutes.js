import express from "express";

import {
  getPatients,
  getPatientById,
  addPatient,
  updatePatient,
  deletePatient,
} from "../controllers/patientController.js";

import { getDoctors } from "../controllers/doctorController.js";

const router = express.Router();

router.get("/:id", getDoctors);

router.get("/", getPatients);

// GET patient by ID
router.get("/:id", getPatientById);

// ADD patient
router.post("/", addPatient);

// UPDATE patient
router.put("/:id", updatePatient);

// DELETE patient
router.delete("/:id", deletePatient);

export default router;
