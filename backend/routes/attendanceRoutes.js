const express = require("express");
const router = express.Router();
const Attendance = require("../models/Attendance");

router.post("/punch-in", async (req, res) => {
  const attendance = new Attendance({
    ...req.body,
    punchInTime: new Date(),
    status: "PUNCHED_IN"
  });

  await attendance.save();
  res.json({ message: "Punch-in recorded" });
});

router.post("/punch-out/:id", async (req, res) => {
  await Attendance.findByIdAndUpdate(req.params.id, {
    punchOutTime: new Date(),
    status: "PUNCHED_OUT"
  });

  res.json({ message: "Punch-out recorded" });
});

module.exports = router;
