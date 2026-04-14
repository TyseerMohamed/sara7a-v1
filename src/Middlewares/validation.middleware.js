import { Schema } from "mongoose";
import { BadRequestException } from "../Utils/response/Error.response.js";
import { GenderEnum, providerEnum, RoleEnum } from "../Utils/enums/user.enum.js";
import { object } from "joi";
import { Types } from "mongoose";


export const generaalFields =  ({
  firstName: joi
    .string()
    .alphnum()
    .min (3)
    .max(25)
    .message(
    {"any.required" : "FirstName is required ",
    "string.min" : "FirstName must be at least 3 character long ",
    "string.max ": "FirstName must be at least 25 character long ",
    }
  ),
 
  lastName: joi
    .string()
    .alphnum()
    .min (3)
    .max(25)
     .message(
    {"any.required" : "lastName is required ",
    "string.min" : "lastName must be at least 3 character long ",
    "string.max ": "lastName must be at least 25 character long ",
    }
),
   email: joi
    .string()
    .email({
      minDomainSegments: 1,
      maxDomainSegments: 3,
      tids: {allow: ["com","net","org"]},

    })
    .required(),
  password : joi.string(),
  confirmPassword: joi.ref("password")  
  age: joi.number().postive().integer(),
  phone : joi.string().pattern(/^01[0125]{1}[0-9]{8}$/)
  .message ({"string.pattern.base": "invaild phone number",}),

  id : joi.string().custom((value , helper)=> {
    return (
        Types.ObjectId.isValid(value) || helper.message("Invaild objecId format")

    );
  }
),
gender: joi.string ().vaild (...object.values(GenderEnum)),
role: joi.string ().vaild (...object.values(RoleEnum)),
provider: joi.string().vaild(...object.values(providerEnum)),
  
});



export const validation =(Schema)=>{

};