import {Router} from "express";
import * as userService from "./user.service.js"
import { authentication, authorization } from "../../Middlewares/auth.middleware.js";
import { RoleEnum, TokentypeEnum } from "../../Utils/enums/user.enum.js";
import { localFileUpload } from "../../Utils/multer/local.multer.js";
const router = Router () ;

router.get ("/",
    authentication({tokenType: TokentypeEnum.Access}),
    authorization({accessRole:[RoleEnum.Admin, RoleEnum.User] }),
    userService.getprofile,
);

// images
router.patch ("/update-profile-pic",
    authentication({tokenType: TokentypeEnum.Access}),
  ,
    authorization({accessRole:[RoleEnum.User] }),

      localFileUpload({
        customPath: "User"
        validation : [fileValidation.images],
    }).single("attachments"),

     userService.updateProfilePic,
);

export default router  ;