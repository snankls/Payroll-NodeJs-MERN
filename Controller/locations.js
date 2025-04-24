import mongoose from "mongoose";
import Locations from '../Model/locations.js'

// List
let getLocations = async (req, res) => {
  try {
    let locations = await Locations.find();
    res.status(200).json({
      status: "success",
      data: locations,
      message: null,
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      data: null,
      message: error.message,
    });
  }
};

// Add
let createLocation = async (req, res) => {
    try {
      let location = req.body;

      let newLocation = new Locations(location);
      newLocation.validateSync();
      if (newLocation.errors) {
        return res.status(400).json({
          message: "Validation Error",
          errors: Object.keys(newLocation.errors),
        });
      }
      await newLocation.save();
      res.status(201).json({ message: "Record added Successfuly.", data: newLocation });
    } catch (error) {
      res.status(500).json({ message: "Server Error", error: error.message });
    }
};

// Edit / View
let getLocation = async (req, res) => {
  try {
    let id = req.params.id;
    //console.log("view id: ", id);
    
    if(!mongoose.Types.ObjectId.isValid(id))
    {
        return res.status(404).json({ message: "Invalid Location Id" });
    }

    let locations = await Locations.findOne(
        {
            _id: id,
            status: { $ne: "Deleted" }
        }
    );

    if(!locations)
    {
        return res.status(404).json({ message: "Record not found" });
    }
      
    res.json({ message: "Record found", data: locations });
  } catch (error) {
    res.status(500).json({message: 'server error', error: error.message})
  }
}

// Update
let updateLocation = async (req, res) => {
  try {
    let id = req.params.id;
    let location = req.body;

    // Validate location data (optional)
    console.log("update record:", location);

    let updatedLocation = await Locations.findByIdAndUpdate(id, location, {
      new: true,
      runValidators: true, // Ensure validation rules are applied
    });

    if (!updatedLocation) {
      return res.status(404).json({ message: "Record not found" });
    }
    res.json({ message: "Record updated successfully.", data: updatedLocation });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// Delete
const deleteLocation = async (req, res) => {
    try {
      const { id } = req.params;
  
      const Location = await Locations.findByIdAndUpdate(
        id,
        { status: "Deleted" },
        { new: true }
      );

      if (!Location) {
        return res.status(404).json({ message: "Record not found." });
      }
  
      res.json({ message: "Record deleted.", data: Location });
    } catch (error) {
      res.status(500).json({ message: "Server Error", error: error.message });
    }
};

export { getLocations, createLocation, getLocation, updateLocation, deleteLocation };