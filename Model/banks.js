import mongoose from "mongoose";

const bankSchema = new mongoose.Schema({
  accountHolder: { type: String },
  bankName: { type: String },
  branchName: { type: String },
  accountNumber: { type: String },
  ibanNumber: { type: String },
  swiftCode: { type: String },
  status: { type: String },
  created_by_id: { type: String },
  updated_by_id: { type: String },
}, { timestamps: true });

export default mongoose.model("banks", bankSchema);