import mongoose from "mongoose";
import { GenderEnum, providerEnum, RoleEnum } from "../../Utils/enums/user.enum.js";


const userSchema = new mongoose.Schema(
{
    firstName: {
        type:String,
        required: [true, "firstname is mandatory"],
        minlegnth:2,
         maxlegnth:25
    },
     lasttName: {
        type:String,
        required: [true, "lastname is mandatory"],
        minlegnth:2,
         maxlegnth:25
    },
    email:{
        type:String,
        required:true,
        unique: true,
    },
    password:{
        type:String,
        required:function (){
            return this.provider == providerEnum.System
        },

    },
    DOB:Data,
    age: Number,
    phone:String,
    gender:{
        type: String,
        enum: Object.value(GenderEnum),
        default: GenderEnum.Female
    },
    role:{
        type:String,
        enum: Object.value(RoleEnum),
       default: RoleEnum.User
    },
    provider:{
        type:String,
        enum: Object.value(providerEnum),
       default: providerEnum.System
        

    },
    confirmEmail:Data,
    profilepic : String,

},
{
timestamps: true,
toJSON: {virtuals: true},
toObject: {virtuals: true},
},
);

userSchema
.virtual("username")
.set(function(value){
    const [firstName,lasttName]=value?.split(" ") || [];
    this.set({firstName,lasttName});
})
.get(function(){
    return `${this.firstName}${this.lasttName}`;
});
const UserModel = mongoose.model("user", userSchema);

export default UserModel