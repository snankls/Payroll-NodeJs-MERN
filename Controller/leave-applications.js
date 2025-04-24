import mongoose from "mongoose";
import LeaveApplications from '../Model/leave-applications.js'

// List
let getLeaveApplications = async (req, res) => {
  try {
    let leaveApplications = await LeaveApplications.find();
    res.status(200).json({
      status: "success",
      data: leaveApplications,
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
let createLeaveApplication = async (req, res) => {
    try {
      let leaveApplication = req.body;

      let newLeaveApplication = new LeaveApplications(leaveApplication);
      newLeaveApplication.validateSync();
      if (newLeaveApplication.errors) {
        return res.status(400).json({
          message: "Validation Error",
          errors: Object.keys(newLeaveApplication.errors),
        });
      }
      await newLeaveApplication.save();
      res.status(201).json({ message: "Record added Successfuly.", data: newLeaveApplication });
    } catch (error) {
      res.status(500).json({ message: "Server Error", error: error.message });
    }
};

// Edit / View
let getLeaveApplication = async (req, res) => {
  try {
    let id = req.params.id;
    //console.log("view id: ", id);
    
    if(!mongoose.Types.ObjectId.isValid(id))
    {
        return res.status(404).json({ message: "Invalid LeaveApplication Id" });
    }

    let leaveApplications = await LeaveApplications.findOne(
        {
            _id: id,
            status: { $ne: "Deleted" }
        }
    );

    if(!leaveApplications)
    {
        return res.status(404).json({ message: "Record not found" });
    }
      
    res.json({ message: "Record found", data: leaveApplications });
  } catch (error) {
    res.status(500).json({message: 'server error', error: error.message})
  }
}

// Update
let updateLeaveApplication = async (req, res) => {
  try {
    let id = req.params.id;
    let leaveApplication = req.body;

    // Validate leaveApplication data (optional)
    console.log("update record:", leaveApplication);

    let updatedLeaveApplication = await LeaveApplications.findByIdAndUpdate(id, leaveApplication, {
      new: true,
      runValidators: true, // Ensure validation rules are applied
    });

    if (!updatedLeaveApplication) {
      return res.status(404).json({ message: "Record not found" });
    }
    res.json({ message: "Record updated successfully.", data: updatedLeaveApplication });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// Delete
const deleteLeaveApplication = async (req, res) => {
    try {
      const { id } = req.params;
  
      const LeaveApplication = await LeaveApplications.findByIdAndUpdate(
        id,
        { status: "Deleted" },
        { new: true }
      );

      if (!LeaveApplication) {
        return res.status(404).json({ message: "Record not found." });
      }
  
      res.json({ message: "Record deleted.", data: LeaveApplication });
    } catch (error) {
      res.status(500).json({ message: "Server Error", error: error.message });
    }
};

export { getLeaveApplications, createLeaveApplication, getLeaveApplication, updateLeaveApplication, deleteLeaveApplication };