import { compare } from "bcrypt";
import {create,findone,findById } from "../../DB/Models/database.repository.js";
import UserModel from "../../DB/Models/user.model.js";
import UserModel from "../../DB/Models/user.model.js";
import { HashEnum } from "../../Utils/enums/security.enum.js";
import { BadRequestException, ConflictException, NotFoundException } from "../../Utils/response/Error.response.js";
import { successResponse } from "../../Utils/response/success.response.js";
import { compareHash, genereteHash } from "../../Utils/security/hash.security.js";
import { encrypt } from "../../Utils/security/encryption.security.js";
import jwr from "jsonwebtoken";
import Joi from "joi";
import { genereteToken, verifyToken } from "../../Utils/Token/token.js";
import { REFRESH_EXPIRES } from "../../../config/config.service.js";
import  {OAuth2Client} from require('google-auth-library');
import { providerEnum } from "../../Utils/enums/user.enum.js";
import { signupSchema } from "./auth.validation.js";
import {signupSchema} from "./auth.validation.js";




export const signUp = async (req,res)=>{
   const { firstname ,lastname , email , password , phone } =req.body ;
  const validationResults = singnupSchema.validate(req.body);

  if(validationResults.error)
    throw BadRequestException({
      message:"validationError",
      extra: validationResults.error,

  });

    //  if (await findone ({model : UserModel , filter : { email}}));
    //    throw ConflictException ({message : "user Already Exists"});

    // const hashpassword = await genereteHash ({plaintext:password , algo:HashEnum.Argon})
    // const encryptData = await encrypt(phone);



    //  const user = await craete ({
    //     model : UserModel,
    //     data : [{ firstname ,lastname , email , password:hashpassword , phone:encryptData}],
    //  });

     return successResponse({
       res , 
       statuscode : 201 ,
       message: "user created suceesssfuly" ,
       data: {user},
       
     });


}  ;
export const login = async (req,res)=>{
    const {email , password} = req.body;

      const user = (await findone ({model : UserModel , filter : { email }}));
       if (!user)throw ConflictException ({message : "user Not Found "});
       const isPasswordValid = await compareHash({
        plaintext : password,
        ciphertext : user.password,
        algo: HashEnum.Argon

       });

       if (!isPasswordValid)
        throw BadRequestException({message: "invaild email or password"});


      const credienatials = getNewLoginCredientials(user);

     return successResponse({
       res , 
       statuscode : 200 ,
       message: "Login suceesssfuly" ,
       data: { Credential },
       
     });



};

export const refreshToken = async (req,res)=>{
};


async function verifyGoogleAccount(idToken) {
  const payload = ticket.getPayload();
  return payload;
}

// verify

export const loginWithGoogle = async (req,res) => {

const {idToken} = req.body;
const {email,Picture,given_name,family_name , email_verified}=
await verifyGoogleAccount ({idToken});

//logic 
if(email_verified)
  throw BadRequestException ({message: "Email not valid"});

const user = await findone ({model: UserModel , filter: {email}});
if(user){

  if(user.provider === providerEnum.Google){
    const credienatials = await getNewLoginCredientials(user);
    return successResponse ({
      res,
      message: "login  Successful ",
      data: {accessToken},
      statuscode: 200,
  }) ;
  };


}
//create user

const newuser = await create ({
  model: UserModel,
  data: [
    {
    firstName:given_name,
    lastName:family_name,
    email,
    profilepic:Picture,
    provider: providerEnum.Google,
    },
  ],
});
const credienatials = await getNewLoginCredientials(newuser);


  return successResponse ({
    res,
    message: "login Successful ",
    data: { credienatials },
    statuscode: 203,
  }) ;
}





/*
  const decodedToken = verifyToken ({token: authorization});

  const user = await findById ({model: UserModel , id: decodedToken});
  if (!user) throw NotFoundException ({message: "User Not Found"});

  const accessToken = genereteToken ({
    payload: {id: user._id , email: user.email } ,
  }) ;  */




