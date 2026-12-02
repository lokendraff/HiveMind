import mongoose from "mongoose";

const userSchema=new mongoose.Schema({
    firebaseUid:{
        type:String,
        unique:true
    },
    name:String,
    email:String,
    avatar:String,
    // [PHASE 2 - BILLING] plan:{
    // [PHASE 2 - BILLING]     type:String,
    // [PHASE 2 - BILLING]     default:"free"
    // [PHASE 2 - BILLING] },
    // [PHASE 2 - BILLING] credits:{
    // [PHASE 2 - BILLING]     type:Number,
    // [PHASE 2 - BILLING]     default:100
    // [PHASE 2 - BILLING] },
    // [PHASE 2 - BILLING] totalCredits:{
    // [PHASE 2 - BILLING]     type:Number,
    // [PHASE 2 - BILLING]     default:100
    // [PHASE 2 - BILLING] },
    // [PHASE 2 - BILLING] planExpiresAt:Date

},{
    timestamps:true
})

const User=mongoose.model("User",userSchema)
export default User