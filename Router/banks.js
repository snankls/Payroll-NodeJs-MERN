import {
    getBanks,
    createBank,
    getBank,
    updateBank,
    deleteBank
} from '../Controller/banks.js'

import express from "express";
let router = express.Router();

router.get("/", getBanks);
router.post("/", createBank);
router.get("/:id", getBank);
router.put("/:id", updateBank);
router.delete("/:id", deleteBank);

export default router;