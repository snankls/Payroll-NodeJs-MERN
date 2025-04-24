import mongoose from "mongoose";

const designationSchema = new mongoose.Schema({
  designationId: { type: String },
  name: { type: String },
  description: { type: String },
  status: { type: String },
  created_by_id: { type: String },
  updated_by_id: { type: String },
}, { timestamps: true });

export default mongoose.model("designations", designationSchema);