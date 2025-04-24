import mongoose from "mongoose";

const companyassetsSchema = new mongoose.Schema({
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

export default mongoose.model("companyassets", companyassetsSchema);