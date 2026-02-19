const mongoose=require("mongoose")
const userSchema=new mongoose.Schema({
    email:{type:String,required:true},
    password:{type:String,required:true},
    refreshTokem :{type:String} 
});
module.exports=mongoose.model("User",userSchema);