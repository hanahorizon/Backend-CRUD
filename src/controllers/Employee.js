import Employee from '../models/employeeSchema.js';
import mongoos from 'mongoose';

export const addEmployee = async (req, res) =>{
    try{
        const emp = Employee.create(req.body);
        res.status(201).json(emp);
    } catch (error) {
        res.status(500).json({message: error.message});
    }
};

export const GetEmployees = async (req, res) =>{
    try{
        const allEmp = await Employee.find()
        res.status(200).json({allEmp})
    } catch(error) {
        res.status(500).json({message: error.message});
    }
};

export const EmpById = async ()=>{
    try{
        const emp = Employee.findById(req.params.id);
        res.status(200).json({emp});
    } catch(error){
        res.status(500).json({message: error.message});
    }
};

export const updateEmp = async ()=>{
    try{
        const emp = Employee.findByIdAndUpdate(
            req.params.id,  //the id from params
            req.body,        // the new data from form
            {new: true}      // the new updated info.
        );
        res.status(200).json({emp});
    } catch(error){
        res.status(500).json({message: error.message});
    }
};

export const deleteEmp = async (req, res) =>{
    try{
        await Employee.findByIdAndDelete(req.params.id);

        res.status(200).json({
            message: "employee deleted successfully",
        });

    } catch(error){
        res.status(500).json({message: error.message})
    }
};