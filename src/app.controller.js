import { connect } from "mongoose";
import { authRouter , userRouter } from "./Modules/index.js";
import { globalErrorHandler, NotFoundException } from "./Utils/response/Error.response.js";
import { successResponse } from "./Utils/response/success.response.js";
import cors from "cors";

const bootstrap = async (app, express) => {
  app.use(express.json() , cors());
  await connectDB();


  app.get ("/",(req,res)   =>{
    return successResponse({res ,
       statuscode:201 ,
        message:"Hello from success response"})
});

  app.use("/upload", express.static("/upload"));
  app.use ("/api/auth" ,authRouter);
  app.use ("/api/user" ,userRouter );



app.all("/dummy", (req,res)   =>{
    return res.status(404).json ({message: "Not Found Handeler !"})
    throw NotFoundException ({message: "Not Found Handeler"});
  
});

app.use (globalErrorHandler);

};

export default bootstrap;