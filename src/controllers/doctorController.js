import prisma from "../config/prisma.js";

export const getDoctors = async (req, res) => {
  try {
    const doctors = await prisma.doctor.findMany({

    });
    res.status(200).json({ data: doctors });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Failed to fetch doctors", error: error.message });
  }
};

export const createDoctor = async (req, res) => {
  try {
    const { name, specialization } = req.body;

    if (!name || !specialization) {
      return res
        .status(400)
        .json({ message: "Name and specialization are required" });
    }

    const doctor = await prisma.doctor.create({
      data: { name, specialization },
    });

    res
      .status(201)
      .json({ message: "Doctor created successfully", data: doctor });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Failed to create doctor", error: error.message });
  }
};

