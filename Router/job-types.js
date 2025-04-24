import {
    getJobTypes,
    createJobType,
    getJobType,
    updateJobType,
    deleteJobType
} from '../Controller/job-types.js'

import express from "express";
let router = express.Router();

router.get("/", getJobTypes);
router.post("/", createJobType);
router.get("/:id", getJobType);
router.put("/:id", updateJobType);
router.delete("/:id", deleteJobType);

export default router;