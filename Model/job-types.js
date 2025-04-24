import mongoose from "mongoose";

const jobtypeSchema = new mongoose.Schema({
  jobtypeId: { type: String },
  name: { type: String },
  description: { type: String },
  status: { type: String },
  created_by_id: { type: String },
  updated_by_id: { type: String },
}, { timestamps: true });

export default mongoose.model("jobtypes", jobtypeSchema);