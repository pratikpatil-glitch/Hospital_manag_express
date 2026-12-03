import prisma from "../config/prisma.js";

// Get all paitents
export const getPatients = async (req, res) => {
  try {
    const patients = await prisma.patient.findMany();

    res.status(200).json({
      success: true,
      data: patients,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch patients",
    });
  }
};

// GET patient by ID
export const getPatientById = async (req, res) => {
  try {
    const id = Number(req.params.id);

    const patient = await prisma.patient.findUnique({
      where: { id },
    });

    if (!patient) {
      return res.status(404).json({
        message: "Patient not found",
      });
    }

    res.status(200).json({
      data: patient,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch patient",
    });
  }
};

//Add patient
export const addPatient = async (req, res) => {
  try {
    const { name, age, gender } = req.body;

    const patient = await prisma.patient.create({
      data: {
        name,
        age: Number(age),
        gender,
      },
    });

    res.status(201).json({
      message: "Patient added successfully",
      data: patient,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to add patient",
    });
  }
};

export const updatePatient = async (req, res) => {
  try {
    const id = Number(req.params.id);

    const patient = await prisma.patient.update({
      where: { id },
      data: req.body,
    });

    res.status(200).json({
      message: "Patient updated successfully",
      data: patient,
    });
  } catch (error) {
    if (error.code === "P2025") {
      return res.status(404).json({
        message: "Patient not found",
      });
    }

    res.status(500).json({
      message: "Failed to update patient",
    });
  }
};

// delete patient
export const deletePatient = async (req, res) => {
  try {
    const id = Number(req.params.id);

    await prisma.patient.delete({
      where: { id },
    });

    res.status(200).json({
      message: "Patient deleted successfully",
    });
  } catch (error) {
    if (error.code === "P2025") {
      return res.status(404).json({
        message: "Patient not found",
      });
    }

    res.status(500).json({
      message: "Failed to delete patient",
    });
  }
};

