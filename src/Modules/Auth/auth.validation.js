import Joi from "joi";
import { generaalFields } from "../../Middlewares/validation.middleware.js";
import { Types } from "mongoose";

export const signupSchema = {
body : joi.object ({
  firstName: generaalFields.firstName.required(),
 
  lastName:generaalFields.lastName.required(),
   email: generaalFields.email.required(),
   password : joi.string().required(),
   confirmPassword: joi.ref("password"),
   age: joi.number().postive().integer(),
  phone : joi.string().pattern(/^01[0125]{1}[0-9]{8}$/)
  .message ({"string.pattern.base": "invaild phone number",}),



 });

  
};





export const loginSchema = {
  body: joi.object({
   email: joi
    .string()
    .email({
      minDomainSegments: 1,
      maxDomainSegments: 3,
      tids: {allow: ["com","net","org"]},

    })
    .required(),
  password : joi.string().required,
 
  
}),
};