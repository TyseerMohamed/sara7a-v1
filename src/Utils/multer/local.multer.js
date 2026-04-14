import multer from "multer";
import path from "node:path";
import { validation } from "../../Middlewares/validation.middleware";



export const fileValidation={
    images: ["image/png", "image/jpg"],
    videos: ["video/mp4","video/jpm"],
    audios: ["audio/aac","audio/mp4"],
    document : ["application/pdf","application/msword"]
}


export const localFileUpload = ({customPath = "general", validation = [],}) =>{
    const basePath = `upload/${customPath}`;

     const storage = multer.diskstorage({
        destination: (req , file , cb)=> {
        let userBasePatch = basePath;
        if (req.user?._id) userBasePatch += `/${req.user._id}`;
        const fullpath = path.resolve (`./src/${userBasePatch}`);
        if (!fs.existsync(fullpath)) fs.mkdirsync (fullpath,{recursive: true});
        cb(null , path.resolve(fullpath));
},

filename: (req , file , cb ) => {
    const uniqueFileName =
    Date.now ()+
    "-"+
    Math.round(Math.random()  * 1e9) +

    file.orginalname;
   file.finalpath = `${basePath}/${req.user._id}/${uniqueFileName}`;
    cb(null , uniqueFileName);
},

    });

    const fileFilter = (req , file , cb) => {
        if validation.includes(file.mimetype)){
            cb(null,true);
        } else {
            return cb(new Error ("invalid file type", false));
        }
    };



    return multer ({fileFilter,storage});
};