import mongoose from "mongoose";

const assetsreturnSchema = new mongoose.Schema({
  employeeId: { type: String },
  issueDate: { type: String },
  description: { type: String },
  status: { type: String },
  created_by_id: { type: String },
  updated_by_id: { type: String },
  details: [
    {
      item: { type: String },
      description: { type: String }
    }
  ]
}, { timestamps: true });

export default mongoose.model("assetsreturns", assetsreturnSchema);