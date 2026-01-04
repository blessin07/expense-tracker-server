import mongoose from "mongoose";
const {Schema} =mongoose
const expressSchema=new Schema({
    title:{
        type:String,
    },
    amount:{
        type:Number,
    },
    category:{
        type:String,
    }
},{timestamps:true})
export default mongoose.model("expense",expressSchema)