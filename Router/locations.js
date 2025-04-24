import {
    getLocations,
    createLocation,
    getLocation,
    updateLocation,
    deleteLocation
} from '../Controller/locations.js'

import express from "express";
let router = express.Router();

router.get("/", getLocations);
router.post("/", createLocation);
router.get("/:id", getLocation);
router.put("/:id", updateLocation);
router.delete("/:id", deleteLocation);

export default router;