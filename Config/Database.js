import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

function dbConnect() {
  try {
    mongoose
      .connect(process.env.MONGODB_URI)
      .then(() => {
        console.log("Database connected");
      })
      .catch((error) => {
        console.log(error);
      });
  } catch (error) {
    console.log(error);
  }
}

export default dbConnect;