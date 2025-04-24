import {
    getAssetsReturns,
    createAssetsReturn,
    getAssetsReturn,
    updateAssetsReturn,
    deleteAssetsReturn
} from '../Controller/assets-returns.js'

import express from "express";
let router = express.Router();

router.get("/", getAssetsReturns);
router.post("/", createAssetsReturn);
router.get("/:id", getAssetsReturn);
router.put("/:id", updateAssetsReturn);
router.delete("/:id", deleteAssetsReturn);

export default router;