
import * as dbService from "../../DB/Models/database.repository.js";
import {successResponse} from "../../Utils/response/success.response.js";
import { decrypt } from "../../Utils/security/encryption.security.js";
import UserModel from "../../DB/Models/user.model.js";
import { verifyToken } from "../../Utils/Token/token.js";


export const getprofile = async (req,res)=> {
    req.user.phone = await decrypt (req.user.phone);


    return successResponse({
        res,
        message : "Done",
        statuscode : 200 ,
        data: req.user,
    });
};

export const updateProfilePic = async (req, res) => {
    const user = await dbService.findByIdAndUpdate ({
        model: UserModel,
        id: req.user._id,
        update  : { profilePic : req.file.finalPath},
    });

    return successResponse({
        res,
        message : "Done",
        statuscode : 200 ,
        data: { user },
    });
};