import mongoose from "mongoose";

const loanSchema = new mongoose.Schema({
  employeeId: { type: String },
  amount: { type: String },
  installmentPlan: { type: String },
  startDate: { type: String },
  endDate: { type: String },
  description: { type: String },
  status: { type: String },
  created_by_id: { type: String },
  updated_by_id: { type: String },
}, { timestamps: true });

export default mongoose.model("loans", loanSchema);