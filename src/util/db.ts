import mongoose from "mongoose"


export const dbConnect = async() => {
    // const connection = await mongoose.connect('mongodb+srv://vaibhavsingh4141_db_user:Tyqst1ySO19ZcbQd@cluster0.jonpwa9.mongodb.net/')
    const connection = await mongoose.connect('mongodb://127.0.0.1:27017')
}
