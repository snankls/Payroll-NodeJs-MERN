import mongoose from "mongoose";
import Users from '../Model/users.js'

// List
let getUsers = async (req, res) => {
  try {
    let users = await Users.find();
    res.status(200).json({
      status: "success",
      data: users,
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
let createUser = async (req, res) => {
    try {
      let user = req.body;

      let newUser = new Users(user);
      newUser.validateSync();
      if (newUser.errors) {
        return res.status(400).json({
          message: "Validation Error",
          errors: Object.keys(newUser.errors),
        });
      }
      await newUser.save();
      res.status(201).json({ message: "Record added Successfuly.", data: newUser });
    } catch (error) {
      res.status(500).json({ message: "Server Error", error: error.message });
    }
};

// Edit / View
let getUser = async (req, res) => {
  try {
    let id = req.params.id;
    //console.log("view id: ", id);
    
    if(!mongoose.Types.ObjectId.isValid(id))
    {
        return res.status(404).json({ message: "Invalid User Id" });
    }

    let users = await Users.findOne(
        {
            _id: id,
            status: { $ne: "Deleted" }
        }
    );
    //console.log("user response: ", users);

    if(!users)
    {
        return res.status(404).json({ message: "Record not found" });
    }
      
    res.json({ message: "Record found", data: users });
  } catch (error) {
    res.status(500).json({message: 'server error', error: error.message})
  }
}

// Update
let updateUser = async (req, res) => {
  try {
    let id = req.params.id;
    let user = req.body;

    // Validate user data (optional)
    console.log("update record:", user);

    let updatedUser = await Users.findByIdAndUpdate(id, user, {
      new: true,
      runValidators: true, // Ensure validation rules are applied
    });

    if (!updatedUser) {
      return res.status(404).json({ message: "Record not found" });
    }
    res.json({ message: "Record updated successfully.", data: updatedUser });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// Delete
const deleteUser = async (req, res) => {
    try {
      const { id } = req.params;
  
      const User = await Users.findByIdAndUpdate(
        id,
        { status: "Deleted" },
        { new: true }
      );

      if (!User) {
        return res.status(404).json({ message: "Record not found." });
      }
  
      res.json({ message: "Record deleted.", data: User });
    } catch (error) {
      res.status(500).json({ message: "Server Error", error: error.message });
    }
};

export { getUsers, createUser, getUser, updateUser, deleteUser };