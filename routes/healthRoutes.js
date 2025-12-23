import express from "express";
import Patient from "../models/Patient.js";
import HospitalService from "../services/HospitalService.js";
import DoctorService from "../services/DoctorService.js";

export default function healthRoutes(modules) {
  const router = express.Router();

  router.post("/ask", async (req, res) => {
    const { module, question, patient } = req.body;
    if (!modules[module]) return res.status(400).json({ error: "Invalid module" });

    const answer = await modules[module].process(question);

    let emergency = /chest pain|difficulty breathing|severe pain/i.test(answer);

    let hospitalData = [];
    let doctorInfo = null;

    if (patient?.location) {
      hospitalData = HospitalService.findNearest(patient.location);
      if (hospitalData.length > 0) {
        doctorInfo = DoctorService.notifyDoctor(patient, hospitalData[0]);
      }
    }

    res.json({
      answer,
      emergency,
      hospitals: hospitalData,
      doctorInfo
    });
  });

  return router;
}
