import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  fullName: { type: String },
  userName: { type: String },
  emailAddress: { type: String },
  password: { type: String, required: true },
  mobileNumber: { type: String },
  address: { type: String },
  image: { type: String },
  role: { type: String },
  status: { type: String },
  created_by_id: { type: String },
  updated_by_id: { type: String },
}, { timestamps: true });

export default mongoose.model("users", userSchema);