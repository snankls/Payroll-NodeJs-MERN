import {
    getLoans,
    createLoan,
    getLoan,
    updateLoan,
    deleteLoan
} from '../Controller/loans.js'

import express from "express";
let router = express.Router();

router.get("/", getLoans);
router.post("/", createLoan);
router.get("/:id", getLoan);
router.put("/:id", updateLoan);
router.delete("/:id", deleteLoan);

export default router;