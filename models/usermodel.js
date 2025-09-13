import mongoose from "mongoose";
import { types } from "pg";

const userSchema = new mongoose.Schema(
  {
   password :{
    type : String,
    required : true
   }
  },
  { timestamps: true }
);


const User =  mongoose.model("User", userSchema);

export default User ;
