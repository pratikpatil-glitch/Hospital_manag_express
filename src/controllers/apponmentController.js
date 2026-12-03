import prisma from "../config/prisma.js";

// GET all appointments
export const getAppointments = async (req, res) => {
  try {
    const appointments = await prisma.appointment.findMany({
      include: {
        patient: true,
        doctor: true,
      },
    });

    res.status(200).json({
      data: appointments,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch appointments",
    });
  }
};

export const bookAppointment = async (req, res) => {
  try {
    const { patientId, doctorId, date } = req.body;

    const appointment = await prisma.appointment.create({
      data: {
        date: new Date(date),

        patient: {
          connect: { id: Number(patientId) },
        },

        doctor: {
          connect: { id: Number(doctorId) },
        },
      },

      include: {
        patient: true,
        doctor: true,
      },
    });

    res.status(201).json({
      message: "Appointment booked successfully",
      data: appointment,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to book appointment. Check patient ID and doctor ID.",
    });
  }
};
