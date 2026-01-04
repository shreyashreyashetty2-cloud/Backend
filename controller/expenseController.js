import { json } from "express";
import Expense from "../models/Expense.js";
//CRUD->Create,Retrive,Update,Delete
export const createExpense=async(req,res)=>{
    try {
        const {title,amount,category}=req.body;
        const newExpense = await Expense.create({
            title:title,
            amount:amount,
            category:category
        })
        res.json({
            message:"data inserted Successfully",
            success:true
        })
    }catch(error) {
        console.log(error)
        res.json({
            message:"error",
            success:false
        })
    }
}
export const displayData=async(req,res)=>{
try {
    const data= await Expense.find()
    res.json({
        message:"Hurry i got data",
        success:true,
        data:data
    })
} catch (error) {
    console.log(error)
    res.json({
        message:"Error",
        success:false
})
}
}
export const singleView=async(req,res)=>{
    try {
        const id=req.params.id;
        const user=await Expense.findById(id);
        res.json({
            message:"I got data",
             success:true,
            data:user
        })
    } catch (error) {
        console.log(error)
        res.json({ 
            success:false,
            message:"i got error"
        })
    }
}
export const deleteData=async(req,res)=>{
    try {
        const id=req.params.id;
        const deleteData =await Expense.findByIdAndDelete(id); 
        res.json({
            message:"data deleted",
             success:true,
        })

    } catch (error) {
          console.log(error)
        res.json({ 
            success:false,
            message:"data not found"
        })
    }
}
export const updateData=async(req,res)=>{
    try {
        const id=req.params.id;
        const {title,amount,category}=req.body
        const newData= await Expense.findByIdAndUpdate(id,req.body,{new:true})
        res.json({
            success:true,
            message:"data updated successfully",
            data:newData
        })
    } catch (error) {
        console.log(error)
        res.json({ 
            success:false,
            message:"data not found"
        
    } )
}
}
    