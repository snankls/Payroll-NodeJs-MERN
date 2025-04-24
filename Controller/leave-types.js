import mongoose from "mongoose";
import LeaveTypes from '../Model/leave-types.js'

// List
let getLeaveTypes = async (req, res) => {
  try {
    let leaveType = await LeaveTypes.find();
    res.status(200).json({
      status: "success",
      data: leaveType,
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
let createLeaveType = async (req, res) => {
    try {
      let leaveType = req.body;

      let newLeaveType = new LeaveTypes(leaveType);
      newLeaveType.validateSync();
      if (newLeaveType.errors) {
        return res.status(400).json({
          message: "Validation Error",
          errors: Object.keys(newLeaveType.errors),
        });
      }
      await newLeaveType.save();
      res.status(201).json({ message: "Record added Successfuly.", data: newLeaveType });
    } catch (error) {
      res.status(500).json({ message: "Server Error", error: error.message });
    }
};

// Edit / View
let getLeaveType = async (req, res) => {
  try {
    let id = req.params.id;
    //console.log("view id: ", id);
    
    if(!mongoose.Types.ObjectId.isValid(id))
    {
        return res.status(404).json({ message: "Invalid LeaveType Id" });
    }

    let leaveType = await LeaveTypes.findOne(
        {
            _id: id,
            status: { $ne: "Deleted" }
        }
    );

    if(!leaveType)
    {
        return res.status(404).json({ message: "Record not found" });
    }
      
    res.json({ message: "Record found", data: leaveType });
  } catch (error) {
    res.status(500).json({message: 'server error', error: error.message})
  }
}

// Update
let updateLeaveType = async (req, res) => {
  try {
    let id = req.params.id;
    let leaveType = req.body;

    // Validate leaveType data (optional)
    console.log("update record:", leaveType);

    let updatedLeaveType = await LeaveTypes.findByIdAndUpdate(id, leaveType, {
      new: true,
      runValidators: true, // Ensure validation rules are applied
    });

    if (!updatedLeaveType) {
      return res.status(404).json({ message: "Record not found" });
    }
    res.json({ message: "Record updated successfully.", data: updatedLeaveType });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// Delete
const deleteLeaveType = async (req, res) => {
    try {
      const { id } = req.params;
  
      const LeaveType = await LeaveTypes.findByIdAndUpdate(
        id,
        { status: "Deleted" },
        { new: true }
      );

      if (!LeaveType) {
        return res.status(404).json({ message: "Record not found." });
      }
  
      res.json({ message: "Record deleted.", data: LeaveType });
    } catch (error) {
      res.status(500).json({ message: "Server Error", error: error.message });
    }
};

export { getLeaveTypes, createLeaveType, getLeaveType, updateLeaveType, deleteLeaveType };