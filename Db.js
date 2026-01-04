import mongoose from"mongoose";
const mongo_URL="mongodb+srv://shreyashreyashetty2_db_user:1223@cluster0.ztxsrwu.mongodb.net/"
const mongoConnection=()=>{
    try {
        const connection= mongoose.connect(mongo_URL)
        console.log("Database Connected")
    } catch (error) {
       // console.log("error in db")
            console.log("error")
    
        
    }
}
export default mongoConnection;