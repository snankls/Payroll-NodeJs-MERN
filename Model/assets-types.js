import mongoose from "mongoose";

const assetstypesSchema = new mongoose.Schema({
  name: { type: String },
  status: { type: String },
  created_by_id: { type: String },
  updated_by_id: { type: String },
}, { timestamps: true });

export default mongoose.model("assetstypes", assetstypesSchema);