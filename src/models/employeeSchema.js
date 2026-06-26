import mongoose from "mongoose";

const employeeSchema = mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
  },

  {
    age: {
      type: Number,
      required: true,
    },
  },

  {
    email: {
      required: true,
    },
  },

  {
    contact: {
      type: Number,
      required: true,
    },
  },

  {
    city: {
      type: String,
      required: true,
    },
  },
);

const Employee= mongoose.model("Employee", employeeSchema);
export default Employee;