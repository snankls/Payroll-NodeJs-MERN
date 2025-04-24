import mongoose from "mongoose";
import Banks from '../Model/banks.js'

// List
let getBanks = async (req, res) => {
  try {
    let banks = await Banks.find();
    res.status(200).json({
      status: "success",
      data: banks,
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
let createBank = async (req, res) => {
    try {
      let bank = req.body;

      let newBank = new Banks(bank);
      newBank.validateSync();
      if (newBank.errors) {
        return res.status(400).json({
          message: "Validation Error",
          errors: Object.keys(newBank.errors),
        });
      }
      await newBank.save();
      res.status(201).json({ message: "Record added Successfuly.", data: newBank });
    } catch (error) {
      res.status(500).json({ message: "Server Error", error: error.message });
    }
};

// Edit / View
let getBank = async (req, res) => {
  try {
    let id = req.params.id;
    //console.log("view id: ", id);
    
    if(!mongoose.Types.ObjectId.isValid(id))
    {
        return res.status(404).json({ message: "Invalid Bank Id" });
    }

    let banks = await Banks.findOne(
        {
            _id: id,
            status: { $ne: "Deleted" }
        }
    );

    if(!banks)
    {
        return res.status(404).json({ message: "Record not found" });
    }
      
    res.json({ message: "Record found", data: banks });
  } catch (error) {
    res.status(500).json({message: 'server error', error: error.message})
  }
}

// Update
let updateBank = async (req, res) => {
  try {
    let id = req.params.id;
    let bank = req.body;

    // Validate bank data (optional)
    console.log("update record:", bank);

    let updatedBank = await Banks.findByIdAndUpdate(id, bank, {
      new: true,
      runValidators: true, // Ensure validation rules are applied
    });

    if (!updatedBank) {
      return res.status(404).json({ message: "Record not found" });
    }
    res.json({ message: "Record updated successfully.", data: updatedBank });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// Delete
const deleteBank = async (req, res) => {
    try {
      const { id } = req.params;
  
      const Bank = await Banks.findByIdAndUpdate(
        id,
        { status: "Deleted" },
        { new: true }
      );

      if (!Bank) {
        return res.status(404).json({ message: "Record not found." });
      }
  
      res.json({ message: "Record deleted.", data: Bank });
    } catch (error) {
      res.status(500).json({ message: "Server Error", error: error.message });
    }
};

export { getBanks, createBank, getBank, updateBank, deleteBank };