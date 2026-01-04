import express from "express";
import {createExpense,displayData,singleView,deleteData,updateData} from "../controller/expenseController.js";
//instance
const router=express.Router();
//routes
//instance.HttpMethod('path',handler)
router.post('/add',createExpense);
router.get('/view',displayData);
router.get('/singleView/:id',singleView);
router.delete('/deleteData/:id',deleteData);
router.put('/updateData/:id',updateData);
export default router;