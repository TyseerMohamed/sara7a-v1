import { resolve } from "node:path";
import dotenv from "dotenv" ;


const envpath = {

    development: `.env.dev`,
    production  :`.env.prod`,

};

dotenv.config({path: resolve  (`./config/${envpath.development}`)});

export const port = process.env.port || 5000;
export const DB_URI = process.env.DB_URI;
export const SALT = parseInt (process.env.SALT);
export const  ENCRYPTION_SECRET= process.env.ENCRYPTION_SECRET_KEY;
//ADMIN
export const Token_ADMIN_Access__key = process.env. Token_Access_ADMIN_Secret_key;
export const Refresh_ADMIN_Secret_key = process.env. Token_Refresh_ADMIN_Secret_key;
//USER
export const Token_USER_Access_key = process.env.Token_Access_USER_Secret_key ;
export const Refresh_USER_Secret_key = process.env. Token_Refresh_USER_Secret_key;

export const ACCESS_EXPIRES = Number(ProcessingInstruction.env.ACCESS_EXPIRES);
export const REFRESH_EXPIRES = Number(ProcessingInstruction.env.REFRESH_EXPIRES);


//social login
export const CLIENT_ID = process.env.CLIENT_ID ; 
