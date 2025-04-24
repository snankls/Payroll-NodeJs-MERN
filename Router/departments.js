import {
    getDepartments,
    createDepartment,
    getDepartment,
    updateDepartment,
    deleteDepartment
} from '../Controller/departments.js'

import express from "express";
let router = express.Router();

router.get("/", getDepartments);
router.post("/", createDepartment);
router.get("/:id", getDepartment);
router.put("/:id", updateDepartment);
router.delete("/:id", deleteDepartment);

export default router;