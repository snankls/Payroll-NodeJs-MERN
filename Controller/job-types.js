import mongoose from "mongoose";
import JobTypes from '../Model/job-types.js'

// List
let getJobTypes = async (req, res) => {
  try {
    let jobTypes = await JobTypes.find();
    res.status(200).json({
      status: "success",
      data: jobTypes,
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
let createJobType = async (req, res) => {
    try {
      let jobtype = req.body;

      let newJobType = new JobTypes(jobtype);
      newJobType.validateSync();
      if (newJobType.errors) {
        return res.status(400).json({
          message: "Validation Error",
          errors: Object.keys(newJobType.errors),
        });
      }
      await newJobType.save();
      res.status(201).json({ message: "Record added Successfuly.", data: newJobType });
    } catch (error) {
      res.status(500).json({ message: "Server Error", error: error.message });
    }
};

// Edit / View
let getJobType = async (req, res) => {
  try {
    let id = req.params.id;
    //console.log("view id: ", id);
    
    if(!mongoose.Types.ObjectId.isValid(id))
    {
        return res.status(404).json({ message: "Invalid JobType Id" });
    }

    let jobTypes = await JobTypes.findOne(
        {
            _id: id,
            status: { $ne: "Deleted" }
        }
    );

    if(!jobTypes)
    {
        return res.status(404).json({ message: "Record not found" });
    }
      
    res.json({ message: "Record found", data: jobTypes });
  } catch (error) {
    res.status(500).json({message: 'server error', error: error.message})
  }
}

// Update
let updateJobType = async (req, res) => {
  try {
    let id = req.params.id;
    let jobtype = req.body;

    // Validate jobtype data (optional)
    console.log("update record:", jobtype);

    let updatedJobType = await JobTypes.findByIdAndUpdate(id, jobtype, {
      new: true,
      runValidators: true, // Ensure validation rules are applied
    });

    if (!updatedJobType) {
      return res.status(404).json({ message: "Record not found" });
    }
    res.json({ message: "Record updated successfully.", data: updatedJobType });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// Delete
const deleteJobType = async (req, res) => {
    try {
      const { id } = req.params;
  
      const JobType = await JobTypes.findByIdAndUpdate(
        id,
        { status: "Deleted" },
        { new: true }
      );

      if (!JobType) {
        return res.status(404).json({ message: "Record not found." });
      }
  
      res.json({ message: "Record deleted.", data: JobType });
    } catch (error) {
      res.status(500).json({ message: "Server Error", error: error.message });
    }
};

export { getJobTypes, createJobType, getJobType, updateJobType, deleteJobType };