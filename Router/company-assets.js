import {
    getCompanyAssets,
    createCompanyAsset,
    getCompanyAsset,
    updateCompanyAsset,
    deleteCompanyAsset
} from '../Controller/company-assets.js'

import express from "express";
let router = express.Router();

router.get("/", getCompanyAssets);
router.post("/", createCompanyAsset);
router.get("/:id", getCompanyAsset);
router.put("/:id", updateCompanyAsset);
router.delete("/:id", deleteCompanyAsset);

export default router;