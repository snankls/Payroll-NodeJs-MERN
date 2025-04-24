import {
    getLeaveTypes,
    createLeaveType,
    getLeaveType,
    updateLeaveType,
    deleteLeaveType
} from '../Controller/leave-types.js'

import express from "express";
let router = express.Router();

router.get("/", getLeaveTypes);
router.post("/", createLeaveType);
router.get("/:id", getLeaveType);
router.put("/:id", updateLeaveType);
router.delete("/:id", deleteLeaveType);

export default router;