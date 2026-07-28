import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

export const connectDB = async ()=>{
    try{
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log("Mongo Db connection successful:" ,conn.connection.host);
    }catch(err){
        console.log("Connection Failed :", err);
        process.exit(1) // 1 indicates failed 0 indicates successfull operation.
    }
}