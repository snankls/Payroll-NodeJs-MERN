import mongoose from "mongoose";
import Loans from '../Model/loans.js'

// List
let getLoans = async (req, res) => {
  try {
    let loans = await Loans.find();
    res.status(200).json({
      status: "success",
      data: loans,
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
let createLoan = async (req, res) => {
    try {
      let loan = req.body;

      let newLoan = new Loans(loan);
      newLoan.validateSync();
      if (newLoan.errors) {
        return res.status(400).json({
          message: "Validation Error",
          errors: Object.keys(newLoan.errors),
        });
      }
      await newLoan.save();
      res.status(201).json({ message: "Record added Successfuly.", data: newLoan });
    } catch (error) {
      res.status(500).json({ message: "Server Error", error: error.message });
    }
};

// Edit / View
let getLoan = async (req, res) => {
  try {
    let id = req.params.id;
    //console.log("view id: ", id);
    
    if(!mongoose.Types.ObjectId.isValid(id))
    {
        return res.status(404).json({ message: "Invalid Loan Id" });
    }

    let loans = await Loans.findOne(
        {
            _id: id,
            status: { $ne: "Deleted" }
        }
    );

    if(!loans)
    {
        return res.status(404).json({ message: "Record not found" });
    }
      
    res.json({ message: "Record found", data: loans });
  } catch (error) {
    res.status(500).json({message: 'server error', error: error.message})
  }
}

// Update
let updateLoan = async (req, res) => {
  try {
    let id = req.params.id;
    let loan = req.body;

    // Validate loan data (optional)
    console.log("update record:", loan);

    let updatedLoan = await Loans.findByIdAndUpdate(id, loan, {
      new: true,
      runValidators: true, // Ensure validation rules are applied
    });

    if (!updatedLoan) {
      return res.status(404).json({ message: "Record not found" });
    }
    res.json({ message: "Record updated successfully.", data: updatedLoan });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// Delete
const deleteLoan = async (req, res) => {
    try {
      const { id } = req.params;
  
      const Loan = await Loans.findByIdAndUpdate(
        id,
        { status: "Deleted" },
        { new: true }
      );

      if (!Loan) {
        return res.status(404).json({ message: "Record not found." });
      }
  
      res.json({ message: "Record deleted.", data: Loan });
    } catch (error) {
      res.status(500).json({ message: "Server Error", error: error.message });
    }
};

export { getLoans, createLoan, getLoan, updateLoan, deleteLoan };