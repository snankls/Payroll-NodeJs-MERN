import mongoose from "mongoose";

const departmentSchema = new mongoose.Schema({
  departmentId: { type: String },
  name: { type: String },
  description: { type: String },
  status: { type: String },
  created_by_id: { type: String },
  updated_by_id: { type: String },
}, { timestamps: true });

export default mongoose.model("departments", departmentSchema);