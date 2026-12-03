import express from "express";

// impot routes
import patientRoutes from "./routes/patientRoutes.js";
import doctorRoutes from "./routes/doctorRoutes.js";
import appointmentRoutes from "./routes/apponmentsRoutes.js";

// 1. Create Express application
const app = express();

// 2. Middleware
app.use(express.json());

const PORT = 3000;

app.get("/", (req, res) => {
  res.send("Express server is Running");
});

app.use("/api/patients", patientRoutes);
app.use("/api/doctors", doctorRoutes);
app.use("/api/appointments", appointmentRoutes);

app.use((req, res) => {
  res.status(404).json({
    message: "API route not found",
  });
});

app.listen(process.env.PORT, () => {
  console.log(`Server listening at http://localhost:${process.env.PORT}/`);
});
