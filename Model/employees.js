import mongoose from "mongoose";

const employeeSchema = new mongoose.Schema({
  employeeId: { type: String },
  firstName: { type: String },
  lastName: { type: String },
  emailAddress: { type: String },
  mobileNumber: { type: String },
  gender: { type: String },
  dob: { type: String },
  joiningDate: { type: String },
  resignDate: { type: String },
  departmentId: { type: Number },
  designationId: { type: Number },
  jobTypeId: { type: Number },
  cityId: { type: Number },
  bankId: { type: Number },
  basidSalary: { type: Number },
  houseRent: { type: Number },
  medicalAllowance: { type: Number },
  petrolAllowance: { type: Number },
  totalSalary: { type: Number },
  description: { type: String },
  address: { type: String },
  image: { type: String },
  status: { type: String },
  created_by_id: { type: String },
  updated_by_id: { type: String },
}, { timestamps: true });

export default mongoose.model("employees", employeeSchema);