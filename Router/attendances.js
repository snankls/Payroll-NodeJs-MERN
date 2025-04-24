import {
    getAttendances,
    createAttendance,
    getAttendance,
    updateAttendance,
    deleteAttendance
} from '../Controller/attendances.js'

import express from "express";
let router = express.Router();

router.get("/", getAttendances);
router.post("/", createAttendance);
router.get("/:id", getAttendance);
router.put("/:id", updateAttendance);
router.delete("/:id", deleteAttendance);

export default router;