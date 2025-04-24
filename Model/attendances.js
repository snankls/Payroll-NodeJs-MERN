import mongoose from "mongoose";

const attendanceSchema = new mongoose.Schema({
  employeeId: { type: String },
  date: { type: String },
  checkIm: { type: String },
  checkOut: { type: String },
  duration: { type: String },
  notes: { type: String },
  status: { type: String },
  created_by_id: { type: String },
  updated_by_id: { type: String },
}, { timestamps: true });

export default mongoose.model("attendances", attendanceSchema);