import mongoose from "mongoose";
//const MONGO_URI="mongodb://localhost:27017/crud"
const  MONGO_URI="mongodb+srv://blessin2207:blessin1675@cluster0.icpduft.mongodb.net/expense"
const connectdb = async () => {
    try {
        await mongoose.connect(MONGO_URI)
        console.log("Mongodb connected")
    } catch (error) {
        console.log(error)
        
    }
}

 export default connectdb 
