import {
    getEmployees,
    createEmployee,
    getEmployee,
    updateEmployee,
    deleteEmployee
} from '../Controller/employees.js'

import express from "express";
let router = express.Router();

router.get("/", getEmployees);
router.post("/", createEmployee);
router.get("/:id", getEmployee);
router.put("/:id", updateEmployee);
router.delete("/:id", deleteEmployee);

export default router;