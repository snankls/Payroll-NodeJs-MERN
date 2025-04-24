import mongoose from "mongoose";
import Employees from '../Model/employees.js'

// List
let getEmployees = async (req, res) => {
  try {
    let employees = await Employees.find();
    res.status(200).json({
      status: "success",
      data: employees,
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
let createEmployee = async (req, res) => {
    try {
      let employee = req.body;

      let newEmployee = new Employees(employee);
      newEmployee.validateSync();
      if (newEmployee.errors) {
        return res.status(400).json({
          message: "Validation Error",
          errors: Object.keys(newEmployee.errors),
        });
      }
      await newEmployee.save();
      res.status(201).json({ message: "Record added Successfuly.", data: newEmployee });
    } catch (error) {
      res.status(500).json({ message: "Server Error", error: error.message });
    }
};

// Edit / View
let getEmployee = async (req, res) => {
  try {
    let id = req.params.id;
    //console.log("view id: ", id);
    
    if(!mongoose.Types.ObjectId.isValid(id))
    {
        return res.status(404).json({ message: "Invalid Employee Id" });
    }

    let employees = await Employees.findOne(
        {
            _id: id,
            status: { $ne: "Deleted" }
        }
    );

    if(!employees)
    {
        return res.status(404).json({ message: "Record not found" });
    }
      
    res.json({ message: "Record found", data: employees });
  } catch (error) {
    res.status(500).json({message: 'server error', error: error.message})
  }
}

// Update
let updateEmployee = async (req, res) => {
  try {
    let id = req.params.id;
    let employee = req.body;

    // Validate employee data (optional)
    console.log("update record:", employee);

    let updatedEmployee = await Employees.findByIdAndUpdate(id, employee, {
      new: true,
      runValidators: true, // Ensure validation rules are applied
    });

    if (!updatedEmployee) {
      return res.status(404).json({ message: "Record not found" });
    }
    res.json({ message: "Record updated successfully.", data: updatedEmployee });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// Delete
const deleteEmployee = async (req, res) => {
    try {
      const { id } = req.params;
  
      const Employee = await Employees.findByIdAndUpdate(
        id,
        { status: "Deleted" },
        { new: true }
      );

      if (!Employee) {
        return res.status(404).json({ message: "Record not found." });
      }
  
      res.json({ message: "Record deleted.", data: Employee });
    } catch (error) {
      res.status(500).json({ message: "Server Error", error: error.message });
    }
};

export { getEmployees, createEmployee, getEmployee, updateEmployee, deleteEmployee };