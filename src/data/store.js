const patients = [
  { id: 1, name: "Rahul", age: 25, gender: "Male" },
  { id: 2, name: "Priya", age: 30, gender: "Female" },
];

const doctors = [
  { id: 1, name: "Dr. Sharma", specialization: "Cardiologist" },
  { id: 2, name: "Dr. Patil", specialization: "Dentist" },
  { id: 3, name: "Dr. Khan", specialization: "Neurologist" },
];

const appoinments = [
  {
    id: 1,
    patientId: 1,
    patientName: "Rahul",
    doctorId: 2,
    doctorName: "Dr. Patil",
    date: "2026-12-10",
    status: "Booked",
  },
];

module.exports = {
  patients,
  doctors,
  appoinments,
};


