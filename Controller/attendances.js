import mongoose from "mongoose";
import Attendances from '../Model/attendances.js'

// List
let getAttendances = async (req, res) => {
  try {
    let attendances = await Attendances.find();
    res.status(200).json({
      status: "success",
      data: attendances,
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
let createAttendance = async (req, res) => {
    try {
      let attendance = req.body;

      let newAttendance = new Attendances(attendance);
      newAttendance.validateSync();
      if (newAttendance.errors) {
        return res.status(400).json({
          message: "Validation Error",
          errors: Object.keys(newAttendance.errors),
        });
      }
      await newAttendance.save();
      res.status(201).json({ message: "Record added Successfuly.", data: newAttendance });
    } catch (error) {
      res.status(500).json({ message: "Server Error", error: error.message });
    }
};

// Edit / View
let getAttendance = async (req, res) => {
  try {
    let id = req.params.id;
    //console.log("view id: ", id);
    
    if(!mongoose.Types.ObjectId.isValid(id))
    {
        return res.status(404).json({ message: "Invalid Attendance Id" });
    }

    let attendances = await Attendances.findOne(
        {
            _id: id,
            status: { $ne: "Deleted" }
        }
    );

    if(!attendances)
    {
        return res.status(404).json({ message: "Record not found" });
    }
      
    res.json({ message: "Record found", data: attendances });
  } catch (error) {
    res.status(500).json({message: 'server error', error: error.message})
  }
}

// Update
let updateAttendance = async (req, res) => {
  try {
    let id = req.params.id;
    let attendance = req.body;

    // Validate attendance data (optional)
    console.log("update record:", attendance);

    let updatedAttendance = await Attendances.findByIdAndUpdate(id, attendance, {
      new: true,
      runValidators: true, // Ensure validation rules are applied
    });

    if (!updatedAttendance) {
      return res.status(404).json({ message: "Record not found" });
    }
    res.json({ message: "Record updated successfully.", data: updatedAttendance });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// Delete
const deleteAttendance = async (req, res) => {
    try {
      const { id } = req.params;
  
      const Attendance = await Attendances.findByIdAndUpdate(
        id,
        { status: "Deleted" },
        { new: true }
      );

      if (!Attendance) {
        return res.status(404).json({ message: "Record not found." });
      }
  
      res.json({ message: "Record deleted.", data: Attendance });
    } catch (error) {
      res.status(500).json({ message: "Server Error", error: error.message });
    }
};

export { getAttendances, createAttendance, getAttendance, updateAttendance, deleteAttendance };