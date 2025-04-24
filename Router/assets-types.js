import {
    getAssetsTypes,
    createAssetsType,
    getAssetsType,
    updateAssetsType,
    deleteAssetsType
} from '../Controller/assets-types.js'

import express from "express";
let router = express.Router();

router.get("/", getAssetsTypes);
router.post("/", createAssetsType);
router.get("/:id", getAssetsType);
router.put("/:id", updateAssetsType);
router.delete("/:id", deleteAssetsType);

export default router;