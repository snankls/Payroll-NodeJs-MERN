import {
    getDesignations,
    createDesignation,
    getDesignation,
    updateDesignation,
    deleteDesignation
} from '../Controller/designations.js'

import express from "express";
let router = express.Router();

router.get("/", getDesignations);
router.post("/", createDesignation);
router.get("/:id", getDesignation);
router.put("/:id", updateDesignation);
router.delete("/:id", deleteDesignation);

export default router;