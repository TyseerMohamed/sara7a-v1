import mongoose , {Mongoose}  from "mongoose";
import { DB_URI } from "../../../config/config.servuce.js";



const connectDB = async () => {
    try{
        mongoose.connection.on("connected",() => {
            console.log("MongoDb connectef successuful");
        });
        mongoose.connect(DB_URI,{
            serverSelectionTimesoutMS :5000,
        });
    } catch (error){
        console.log ("Error connection Database", error)
    }


};

export default connectDB;