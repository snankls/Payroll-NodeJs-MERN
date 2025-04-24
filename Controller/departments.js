import mongoose from "mongoose";
import Departments from '../Model/departments.js'

// List
let getDepartments = async (req, res) => {
  try {
    let departments = await Departments.find();
    res.status(200).json({
      status: "success",
      data: departments,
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
let createDepartment = async (req, res) => {
    try {
      let department = req.body;

      let newDepartment = new Departments(department);
      newDepartment.validateSync();
      if (newDepartment.errors) {
        return res.status(400).json({
          message: "Validation Error",
          errors: Object.keys(newDepartment.errors),
        });
      }
      await newDepartment.save();
      res.status(201).json({ message: "Record added Successfuly.", data: newDepartment });
    } catch (error) {
      res.status(500).json({ message: "Server Error", error: error.message });
    }
};

// Edit / View
let getDepartment = async (req, res) => {
  try {
    let id = req.params.id;
    //console.log("view id: ", id);
    
    if(!mongoose.Types.ObjectId.isValid(id))
    {
        return res.status(404).json({ message: "Invalid Department Id" });
    }

    let departments = await Departments.findOne(
        {
            _id: id,
            status: { $ne: "Deleted" }
        }
    );

    if(!departments)
    {
        return res.status(404).json({ message: "Record not found" });
    }
      
    res.json({ message: "Record found", data: departments });
  } catch (error) {
    res.status(500).json({message: 'server error', error: error.message})
  }
}

// Update
let updateDepartment = async (req, res) => {
  try {
    let id = req.params.id;
    let department = req.body;

    // Validate department data (optional)
    console.log("update record:", department);

    let updatedDepartment = await Departments.findByIdAndUpdate(id, department, {
      new: true,
      runValidators: true, // Ensure validation rules are applied
    });

    if (!updatedDepartment) {
      return res.status(404).json({ message: "Record not found" });
    }
    res.json({ message: "Record updated successfully.", data: updatedDepartment });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// Delete
const deleteDepartment = async (req, res) => {
    try {
      const { id } = req.params;
  
      const Department = await Departments.findByIdAndUpdate(
        id,
        { status: "Deleted" },
        { new: true }
      );

      if (!Department) {
        return res.status(404).json({ message: "Record not found." });
      }
  
      res.json({ message: "Record deleted.", data: Department });
    } catch (error) {
      res.status(500).json({ message: "Server Error", error: error.message });
    }
};

export { getDepartments, createDepartment, getDepartment, updateDepartment, deleteDepartment };