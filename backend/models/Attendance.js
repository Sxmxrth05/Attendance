const mongoose = require("mongoose");

const AttendanceSchema = new mongoose.Schema({
  employeeId: String,
  punchInTime: Date,
  punchOutTime: Date,
  location: {
    latitude: Number,
    longitude: Number
  },
  wifiBSSID: String,
  status: String
});

module.exports = mongoose.model("Attendance", AttendanceSchema);
