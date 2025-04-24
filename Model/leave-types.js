import mongoose from "mongoose";

const leavetypeSchema = new mongoose.Schema({
  name: { type: String },
  description: { type: String },
  status: { type: String },
  created_by_id: { type: String },
  updated_by_id: { type: String },
}, { timestamps: true });

export default mongoose.model("leavetype", leavetypeSchema);