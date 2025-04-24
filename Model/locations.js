import mongoose from "mongoose";

const locationSchema = new mongoose.Schema({
  locationId: { type: String },
  name: { type: String },
  status: { type: String },
  created_by_id: { type: String },
  updated_by_id: { type: String },
}, { timestamps: true });

export default mongoose.model("locations", locationSchema);