import mongoose, { Schema, model } from "mongoose";

const connectionSchema = new Schema({
  candidateId: 
    {
    type: Schema.Types.ObjectId, 
    ref:'User'
    },
  agentId: 
  
    {
    type: Schema.Types.ObjectId, 
    ref:'User'
    },
  supervisorId: 
    
        {
        type: Schema.Types.ObjectId, 
        ref:'User'
        },
  status: 
    {
        type:String, 
        enum:["open" , "assigned" ,"closed"], 
        required:true
    },
  createdAt: {type: Date}
})

export const connectionModal = model('Connection', connectionSchema)