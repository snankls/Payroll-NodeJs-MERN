import mongoose from "mongoose";
import AssetsReturns from '../Model/assets-returns.js'

// List
let getAssetsReturns = async (req, res) => {
  try {
    let assetsReturns = await AssetsReturns.find();
    res.status(200).json({
      status: "success",
      data: assetsReturns,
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
let createAssetsReturn = async (req, res) => {
    try {
      let assetsReturn = req.body;

      let newAssetsReturn = new AssetsReturns(assetsReturn);
      newAssetsReturn.validateSync();
      if (newAssetsReturn.errors) {
        return res.status(400).json({
          message: "Validation Error",
          errors: Object.keys(newAssetsReturn.errors),
        });
      }
      await newAssetsReturn.save();
      res.status(201).json({ message: "Record added Successfuly.", data: newAssetsReturn });
    } catch (error) {
      res.status(500).json({ message: "Server Error", error: error.message });
    }
};

// Edit / View
let getAssetsReturn = async (req, res) => {
  try {
    let id = req.params.id;
    //console.log("view id: ", id);
    
    if(!mongoose.Types.ObjectId.isValid(id))
    {
        return res.status(404).json({ message: "Invalid AssetsReturn Id" });
    }

    let assetsReturns = await AssetsReturns.findOne(
        {
            _id: id,
            status: { $ne: "Deleted" }
        }
    );

    if(!assetsReturns)
    {
        return res.status(404).json({ message: "Record not found" });
    }
      
    res.json({ message: "Record found", data: assetsReturns });
  } catch (error) {
    res.status(500).json({message: 'server error', error: error.message})
  }
}

// Update
let updateAssetsReturn = async (req, res) => {
  try {
    let id = req.params.id;
    let assetsReturn = req.body;

    // Validate assetsReturn data (optional)
    console.log("update record:", assetsReturn);

    let updatedAssetsReturn = await AssetsReturns.findByIdAndUpdate(id, assetsReturn, {
      new: true,
      runValidators: true, // Ensure validation rules are applied
    });

    if (!updatedAssetsReturn) {
      return res.status(404).json({ message: "Record not found" });
    }
    res.json({ message: "Record updated successfully.", data: updatedAssetsReturn });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// Delete
const deleteAssetsReturn = async (req, res) => {
    try {
      const { id } = req.params;
  
      const AssetsReturn = await AssetsReturns.findByIdAndUpdate(
        id,
        { status: "Deleted" },
        { new: true }
      );

      if (!AssetsReturn) {
        return res.status(404).json({ message: "Record not found." });
      }
  
      res.json({ message: "Record deleted.", data: AssetsReturn });
    } catch (error) {
      res.status(500).json({ message: "Server Error", error: error.message });
    }
};

export { getAssetsReturns, createAssetsReturn, getAssetsReturn, updateAssetsReturn, deleteAssetsReturn };