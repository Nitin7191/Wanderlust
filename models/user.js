const mongoose=require("mongoose");
const Schema=mongoose.Schema;
const passportLocalMongoose=require("passport-local-mongoose");

const userSchema=new Schema({
    email:{
        type:String,
        required:true
    }
});
//username,password,hash,salt will be added by passport-mongoose

userSchema.plugin(passportLocalMongoose);
module.exports=mongoose.model("User",userSchema);