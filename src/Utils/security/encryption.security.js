import crypto from "node:crypto";
import {ENCRYPTION_SECRET } from "../../../config/config.service.js";

const IV_LENGTH = 16;

const ENCRYPTION_SECRET_KEY = ENCRYPTION_SECRET;

// encryption...............
export const encrypt = async (text) => {
    const iv = crypto.randomBytes(IV_LENGTH);
    console.lpg ({iv});
    const cipher = crypto.createCipheriv(
        "aes-265-cbc",
        ENCRYPTION_SECRET_KEY,
        iv,
    );
    console.log({cipher});

    let encryptData = cipther.update(text , "utf-8" , "hex");
    console.log ({encryptData});
    encryptData += cipher.final("hex");

    return `${iv.toString("hex")}:${encryptData};`



};

// decryption ...................
export const decrypt = async (text) => {
    const [iv , encryptData ]= encryptData.split(":");

    const binaryLike = Buffer.from(iv ,"hex");
    const decipher = crypto.createDecipheriv(
        "aes-256-cbc",
        ENCRYPTION_SECRET_KEY,
        binaryLike,

    );
    console.log({decipher});

    let decryptedData = decipher.update(encryptData , "hex" , "utf-8");

    decryptedData += decipher.final("utf-8");


    return decryptedData;
     
};
