import jwt from "jsonwebtoken";
import{
    ACCESS_EXPIRES,
   Refresh_ADMIN_Secret_key,
   REFRESH_EXPIRES,
   Refresh_USER_Secret_key,
   Token_ADMIN_Access__key,
   Token_USER_Access_key,

   

} from "../../../config/config.service.js";
import { RoleEnum, SignatureEnum } from "../enums/user.enum.js";


export const genereteToken = ({
    payload,
    secretkey,
    opations = {expiresIn: ACCESS_EXPIRES} , //3000


})=>
     {
    return jwt.sign(payload ,secretkey, options);
};
export const verifyToken =({token , sekretkey}) => {
    return jwt.verify(token , sekretkey);


};

export const getsignature =({signatureLevel = SignatureEnum.User})=>{
    console.log(signatureLevel);


let signature = {accessSignature : undefined ,  refreshSignature: undefined};


  switch (signatureLevel) {
    case SignatureEnum.Admin:
        signature.accessSignature = Token_ADMIN_Access__key;
        signature,refreshSignature = Refresh_ADMIN_Secret_key;
        break;
      case SignatureEnum.User:
        signature.accessSignature = Token_USER_Access_key;
        signature,refreshSignature = Refresh_USER_Secret_key;
        break;
  
    default:
        signature.accessSignature = Token_USER_Access_key;
        signature,refreshSignature = Refresh_USER_Secret_key;
      
  }

  console.log(signature);

  return signature;
};


export const getsignatureCredientials =async (user)=> {
    const signature = await getsignature({
        signatureLevel:
         user.role != RoleEnum.Admin ? SignatureEnum.User: SignatureEnum.Admin,
    });


    console.log(signature);


    const accessToken  = genereteToken({
        payload :{id : user._id},
        secretkey: signature.accessSignature,
        options:{ expiresIn:ACCESS_EXPIRES },


    });
       const refreshToken  = genereteToken({
        payload :{id : user._id},
        secretkey: signature.refreshSignature,
        options:{ expiresIn:REFRESH_EXPIRES },


    });
    return {
        accessToken,
        refreshToken,

    };
};