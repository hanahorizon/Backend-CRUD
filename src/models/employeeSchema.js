import mongoose from "mongoose";

const employeeSchema = mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    age: {
      type: Number,
      required: true,
    },

    gender: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
    },

    contact: {
      type: Number,
      required: true,
    },

    city: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

const Employee = new mongoose.model("Employee", employeeSchema);
export default Employee;

