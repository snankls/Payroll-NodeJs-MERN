import mongoose from "mongoose";
import CompanyAssets from '../Model/company-assets.js'

// List
let getCompanyAssets = async (req, res) => {
  try {
    let companyAssets = await CompanyAssets.find();
    res.status(200).json({
      status: "success",
      data: companyAssets,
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
let createCompanyAsset = async (req, res) => {
    try {
      let companyasset = req.body;

      let newCompanyAsset = new CompanyAssets(companyasset);
      newCompanyAsset.validateSync();
      if (newCompanyAsset.errors) {
        return res.status(400).json({
          message: "Validation Error",
          errors: Object.keys(newCompanyAsset.errors),
        });
      }
      await newCompanyAsset.save();
      res.status(201).json({ message: "Record added Successfuly.", data: newCompanyAsset });
    } catch (error) {
      res.status(500).json({ message: "Server Error", error: error.message });
    }
};

// Edit / View
let getCompanyAsset = async (req, res) => {
  try {
    let id = req.params.id;
    //console.log("view id: ", id);
    
    if(!mongoose.Types.ObjectId.isValid(id))
    {
        return res.status(404).json({ message: "Invalid CompanyAsset Id" });
    }

    let companyAssets = await CompanyAssets.findOne(
        {
            _id: id,
            status: { $ne: "Deleted" }
        }
    );

    if(!companyAssets)
    {
        return res.status(404).json({ message: "Record not found" });
    }
      
    res.json({ message: "Record found", data: companyAssets });
  } catch (error) {
    res.status(500).json({message: 'server error', error: error.message})
  }
}

// Update
let updateCompanyAsset = async (req, res) => {
  try {
    let id = req.params.id;
    let companyasset = req.body;

    // Validate companyasset data (optional)
    console.log("update record:", companyasset);

    let updatedCompanyAsset = await CompanyAssets.findByIdAndUpdate(id, companyasset, {
      new: true,
      runValidators: true, // Ensure validation rules are applied
    });

    if (!updatedCompanyAsset) {
      return res.status(404).json({ message: "Record not found" });
    }
    res.json({ message: "Record updated successfully.", data: updatedCompanyAsset });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// Delete
const deleteCompanyAsset = async (req, res) => {
    try {
      const { id } = req.params;
  
      const CompanyAsset = await CompanyAssets.findByIdAndUpdate(
        id,
        { status: "Deleted" },
        { new: true }
      );

      if (!CompanyAsset) {
        return res.status(404).json({ message: "Record not found." });
      }
  
      res.json({ message: "Record deleted.", data: CompanyAsset });
    } catch (error) {
      res.status(500).json({ message: "Server Error", error: error.message });
    }
};

export { getCompanyAssets, createCompanyAsset, getCompanyAsset, updateCompanyAsset, deleteCompanyAsset };