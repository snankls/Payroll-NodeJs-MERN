import mongoose from "mongoose";
import AssetsTypes from '../Model/assets-types.js'

// List
let getAssetsTypes = async (req, res) => {
  try {
    let assetstypes = await AssetsTypes.find();
    res.status(200).json({
      status: "success",
      data: assetstypes,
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
let createAssetsType = async (req, res) => {
    try {
      let assetstype = req.body;

      let newAssetsType = new AssetsTypes(assetstype);
      newAssetsType.validateSync();
      if (newAssetsType.errors) {
        return res.status(400).json({
          message: "Validation Error",
          errors: Object.keys(newAssetsType.errors),
        });
      }
      await newAssetsType.save();
      res.status(201).json({ message: "Record added Successfuly.", data: newAssetsType });
    } catch (error) {
      res.status(500).json({ message: "Server Error", error: error.message });
    }
};

// Edit / View
let getAssetsType = async (req, res) => {
  try {
    let id = req.params.id;
    //console.log("view id: ", id);
    
    if(!mongoose.Types.ObjectId.isValid(id))
    {
        return res.status(404).json({ message: "Invalid AssetsType Id" });
    }

    let assetstypes = await AssetsTypes.findOne(
        {
            _id: id,
            status: { $ne: "Deleted" }
        }
    );

    if(!assetstypes)
    {
        return res.status(404).json({ message: "Record not found" });
    }
      
    res.json({ message: "Record found", data: assetstypes });
  } catch (error) {
    res.status(500).json({message: 'server error', error: error.message})
  }
}

// Update
let updateAssetsType = async (req, res) => {
  try {
    let id = req.params.id;
    let assetstype = req.body;

    // Validate assetstype data (optional)
    console.log("update record:", assetstype);

    let updatedAssetsType = await AssetsTypes.findByIdAndUpdate(id, assetstype, {
      new: true,
      runValidators: true, // Ensure validation rules are applied
    });

    if (!updatedAssetsType) {
      return res.status(404).json({ message: "Record not found" });
    }
    res.json({ message: "Record updated successfully.", data: updatedAssetsType });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// Delete
const deleteAssetsType = async (req, res) => {
    try {
      const { id } = req.params;
  
      const AssetsType = await AssetsTypes.findByIdAndUpdate(
        id,
        { status: "Deleted" },
        { new: true }
      );

      if (!AssetsType) {
        return res.status(404).json({ message: "Record not found." });
      }
  
      res.json({ message: "Record deleted.", data: AssetsType });
    } catch (error) {
      res.status(500).json({ message: "Server Error", error: error.message });
    }
};

export { getAssetsTypes, createAssetsType, getAssetsType, updateAssetsType, deleteAssetsType };