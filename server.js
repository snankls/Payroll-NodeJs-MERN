import express from "express";
import dotenv from "dotenv";

import Employees from "./Router/employees.js";
import Departments from "./Router/departments.js";
import Designations from "./Router/designations.js";
import JobTypes from "./Router/job-types.js";
import Attendances from "./Router/attendances.js";
import CompanyAssets from "./Router/company-assets.js";
import AssetsTypes from "./Router/assets-types.js";
import AssetsReturns from "./Router/assets-returns.js";
import Loans from "./Router/loans.js";
import LeaveApplications from "./Router/leave-applications.js";
import LeaveTypes from "./Router/leave-types.js";
import Banks from "./Router/banks.js";
import Locations from "./Router/locations.js";
import Users from "./Router/users.js";
import dbConnect from "./Config/Database.js";

const app = express();
dotenv.config();
dbConnect();

app.use(express.json());

// Router Lists
app.use("/employees", Employees);
app.use("/departments", Departments);
app.use("/designations", Designations);
app.use("/job-types", JobTypes);
app.use("/attendances", Attendances);
app.use("/company-assets", CompanyAssets);
app.use("/assets-types", AssetsTypes);
app.use("/assets-returns", AssetsReturns);
app.use("/loans", Loans);
app.use("/leave-applications", LeaveApplications);
app.use("/leave-types", LeaveTypes);
app.use("/banks", Banks);
app.use("/locations", Locations);
app.use("/users", Users);

let port = process.env.PORT;
let host = process.env.HOST;
app.listen(port, host, () => {
    console.log(`server is running at http://${host}:${port}`);
});