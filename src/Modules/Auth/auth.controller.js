import {Router} from "express";
import * as authService from "./auth.service.js"
import { localFileUpload } from "../../Utils/multer/local.multer.js";
const router = Router ;


router.post ("/signup",
   /* localFileUpload().single("attachment"),*/
    validation(authValidation.signUpSchema),
     authService.signUp);



router.post ("/login",
    validation(authValidation.loginSchema),
     authService.login);


router.post ("/refresh-token", authService.refreshToken);

router.post("/social-login", authService.loginWithGoogle);


export default router  ;

