import mongoose from "mongoose";

const leaveApplicationSchema = new mongoose.Schema({
  employeeId: { type: String },
  leaveTypeId: { type: String },
  dateFrom: { type: String },
  dateTo: { type: String },
  description: { type: String },
  status: { type: String },
  created_by_id: { type: String },
  updated_by_id: { type: String },
}, { timestamps: true });

export default mongoose.model("leaveapplications", leaveApplicationSchema);