import express from 'express';
import {
    addEmployee,
    GetEmployees,
    EmpById,
    updateEmp,
    deleteEmp,
} from '../controllers/Employee.js'

const router = express.Router();

router.post("/", addEmployee );
router.get('/', GetEmployees);
router.get("/:id", EmpById);
router.put("/:id", updateEmp);
router.delete("/:id", deleteEmp);


export default router;