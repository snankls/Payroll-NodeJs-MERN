import {
    getLeaveApplications,
    createLeaveApplication,
    getLeaveApplication,
    updateLeaveApplication,
    deleteLeaveApplication
} from '../Controller/leave-applications.js'

import express from "express";
let router = express.Router();

router.get("/", getLeaveApplications);
router.post("/", createLeaveApplication);
router.get("/:id", getLeaveApplication);
router.put("/:id", updateLeaveApplication);
router.delete("/:id", deleteLeaveApplication);

export default router;