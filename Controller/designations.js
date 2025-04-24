import mongoose from "mongoose";
import Designations from '../Model/designations.js'

// List
let getDesignations = async (req, res) => {
  try {
    let designations = await Designations.find();
    res.status(200).json({
      status: "success",
      data: designations,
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
let createDesignation = async (req, res) => {
    try {
      let designation = req.body;

      let newDesignation = new Designations(designation);
      newDesignation.validateSync();
      if (newDesignation.errors) {
        return res.status(400).json({
          message: "Validation Error",
          errors: Object.keys(newDesignation.errors),
        });
      }
      await newDesignation.save();
      res.status(201).json({ message: "Record added Successfuly.", data: newDesignation });
    } catch (error) {
      res.status(500).json({ message: "Server Error", error: error.message });
    }
};

// Edit / View
let getDesignation = async (req, res) => {
  try {
    let id = req.params.id;
    //console.log("view id: ", id);
    
    if(!mongoose.Types.ObjectId.isValid(id))
    {
        return res.status(404).json({ message: "Invalid Designation Id" });
    }

    let designations = await Designations.findOne(
        {
            _id: id,
            status: { $ne: "Deleted" }
        }
    );

    if(!designations)
    {
        return res.status(404).json({ message: "Record not found" });
    }
      
    res.json({ message: "Record found", data: designations });
  } catch (error) {
    res.status(500).json({message: 'server error', error: error.message})
  }
}

// Update
let updateDesignation = async (req, res) => {
  try {
    let id = req.params.id;
    let designation = req.body;

    // Validate designation data (optional)
    console.log("update record:", designation);

    let updatedDesignation = await Designations.findByIdAndUpdate(id, designation, {
      new: true,
      runValidators: true, // Ensure validation rules are applied
    });

    if (!updatedDesignation) {
      return res.status(404).json({ message: "Record not found" });
    }
    res.json({ message: "Record updated successfully.", data: updatedDesignation });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// Delete
const deleteDesignation = async (req, res) => {
    try {
      const { id } = req.params;
  
      const Designation = await Designations.findByIdAndUpdate(
        id,
        { status: "Deleted" },
        { new: true }
      );

      if (!Designation) {
        return res.status(404).json({ message: "Record not found." });
      }
  
      res.json({ message: "Record deleted.", data: Designation });
    } catch (error) {
      res.status(500).json({ message: "Server Error", error: error.message });
    }
};

export { getDesignations, createDesignation, getDesignation, updateDesignation, deleteDesignation };