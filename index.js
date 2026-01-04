import express from"express";
import mongoConnection from "./Db.js";
import expenseRouter from './routes/expenseRoutes.js';
import cors from 'cors'
const app= express();
//midlware
app.use(express.json())
app.use(cors())
mongoConnection();
app.get('/test',(req,res)=>{
res.send("Hi am backend")
})
const Port=7000;
app.use('/expense',expenseRouter);
app.listen(Port,()=>{
    console.log("Backend is running on port"+Port)
}) 