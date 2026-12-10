require("dotenv").config();
const express = require("express");
const sql = require("mssql");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
app.use(express.json());
app.use(cors());
app.use(bodyParser.json());

// SQL Server Configuration
const dbConfig = {
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    server: process.env.DB_SERVER,
    database: process.env.DB_NAME,
    port: parseInt(process.env.DB_PORT),
    options: {
        encrypt: true,
        trustServerCertificate: true,
    },
};

// Function to connect to the database
async function connectDB() {
    try {
        await sql.connect(dbConfig);
        console.log("✅ Connected to MS SQL Server!");
    } catch (error) {
        console.error("❌ Database connection failed:", error);
    }
}

connectDB(); // Connect to database

// API Route to Test Connection
app.get("/test", async (req, res) => {
    try {
        const result = await sql.query("SELECT 1 AS test");
        res.json({ message: "Database connected!", result: result.recordset });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});

app.post("/add_patient", async (req, res) => {
    const { aadhaar, name, contact, blood_group, age, sex, uhid, date, time } = req.body;

    try {
        const result = await sql.query(`
            INSERT INTO Patients (Aadhaar, Name, Contact, BloodGroup, Age, Sex, UHID, Date, Time)
            VALUES ('${aadhaar}', '${name}', '${contact}', '${blood_group}', ${age}, '${sex}', '${uhid}', '${date}', '${time}')
        `);
        res.json({ message: "✅ Patient data stored successfully!", result });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.post("/add_medical", async (req, res) => {
    const { uhid, appointment_date, chief_concerns, diagnosis, treatment, medications, review_date, admission_date, room_no, bed_no, surgery_required, surgery_details, discharge_date } = req.body;

    try {
        const result = await sql.query(`
            INSERT INTO MedicalRecords (UHID, AppointmentDate, ChiefConcerns, Diagnosis, Treatment, Medications, ReviewDate, AdmissionDate, RoomNo, BedNo, SurgeryRequired, SurgeryDetails, DischargeDate)
            VALUES ('${uhid}', '${appointment_date}', '${chief_concerns}', '${diagnosis}', '${treatment}', '${medications}', '${review_date}', '${admission_date}', '${room_no}', '${bed_no}', ${surgery_required}, '${surgery_details}', '${discharge_date}')
        `);
        res.json({ message: "✅ Medical record stored successfully!", result });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});
