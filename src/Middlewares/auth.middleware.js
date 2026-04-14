import { findById } from "../DB/Models/database.repository";
import UserModel from "../DB/Models/user.model";
import { TokentypeEnum } from "../Utils/enums/user.enum";
import { BadRequestException, ForbiddenException, NotFoundException } from "../Utils/response/Error.response";
import { getsignature, verifyToken } from "../Utils/Token/token";

export const decodedToken = async ({authorization , tokenType = TokentypeEnum.Access }) =>{

    const [Bearer , token] = authorization.split (" ") || [];

    if (!Bearer || !token)
        throw BadRequestException ({ message: "Invalid Token"}) ;

    console.log(Bearer);


    let signature = await getsignature ({signatureLevel: Bearer});



    const decoded = verifyToken ({
        token,
        secretKey: tokenType === TokentypeEnum.Access ? signature.accessSignature :signature.refreshSignature,
    });
    const user = await findById ({model: UserModel , id: decodedToken.id});
    if (!user) throw NotFoundException ({message: "Not Registered Account"});
    return (user , decoded);

};

export const authentication = ({tokenType = TokentypeEnum.Access}) => {
    return async (req , res , next) => {
        const {user , decoded} = 
        (await decodedToken ({
            authorization: req.headers.authorization ,
            tokenType,
        })) || {};

        req.user = user;
        req.decoded = decoded;
        return next () ;
    };
};

export const authorization = ({accessRole = []}) => {
    return async (req , res , next) => {
        if (!accessRole.includes(req.user.role))
            throw ForbiddenException ({message: "Unathorized Access"});

        return next();
        
    };
};