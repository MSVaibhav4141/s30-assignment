import type { Request, Response } from "express";
import z, { success } from "zod";
import { createConvoBody, fetchConvoBody } from "../types/types.js";
import { UserModel } from "../models/userModel.js";
import mongoose from "mongoose";
import { connectionModal } from "../models/connectionModel.js";

type assignConvoType = z.infer<typeof fetchConvoBody>
type createConvoType = z.infer<typeof createConvoBody>

export const createConvo = async(req: Request<{},{}, createConvoType>, res: Response) => {

    const {supervisorId} = req.body;

    const isSafeReq = createConvoBody.safeParse(req.body);

    if(!isSafeReq){
        return res.status(400).json({
            success:false,
            error:"Invalid request schema"
        })
    }
    
    if(!mongoose.Types.ObjectId.isValid(supervisorId)){
        return res.status(400).json({
            success:false,
            error:"Invalid request schema"
        })
    } 

    if(req.role !== 'candidate'){
        return res.status(403).json({
            success:false,
            error:"Forbidden, insufficient permissions"
        })
    }

    const user = await UserModel.findById(supervisorId);

    if(!user){
         return res.status(404).json({
            success:false,
            error: "Supervisor not found"
        })
    }
    if(user.role !== 'supervisor'){
         return res.status(400).json({
            success:false,
            error: "Invalid supervisor role"
        })
    }

    const isConversationActive = await connectionModal.exists({
        candidateId: req.userId!,
        status: { $in: ['open', 'assigned'] }
    })

    if(isConversationActive){
         return res.status(409).json({
            success:false,
            error: "Candidate already has an active conversation"
        })
    }

    const newConversation = new connectionModal({
        candidateId:req.userId,
        supervisorId,
        status:'open',
        createdAt:Date.now()
    })

    const conversation = await newConversation.save()
    return res.status(201).json({
          "success": true,
          "data": {
            "_id": conversation._id,
            "status": "open",
            "supervisorId": conversation.supervisorId
          }
        })
    

}

export const assignConvo = async(req: Request<{id:string},{}, assignConvoType>, res: Response) => {

    const {agentId} = req.body;
    const {id} = req.params
    const isSafeReq = fetchConvoBody.safeParse(req.body);

    if(!id){
         return res.status(400).json({
            success:false,
            error:"Invalid request schema"
        })
    }

    if(!isSafeReq){
        return res.status(400).json({
            success:false,
            error:"Invalid request schema"
        })
    }
    
    if(!mongoose.Types.ObjectId.isValid(agentId)){
        return res.status(400).json({
            success:false,
            error:"Invalid request schema"
        })
    } 
    if(!mongoose.Types.ObjectId.isValid(id)){
        return res.status(400).json({
            success:false,
            error:"Invalid request schema"
        })
    } 

    if(req.role !== 'supervisor'){
        return res.status(403).json({
            success:false,
            error:"Forbidden, insufficient permissions"
        })
    }
    const convo = await connectionModal.findById(id);

    if(!convo){
         return res.status(404).json({
            success:false,
            error:"Conversation not found"
        })
    }
    if(convo.status === 'closed'){
         return res.status(400).json({
            success:false,
            error:"Conversation is closed"
        })
    }

    if(String(convo.supervisorId) !== String(req.userId)){
         return res.status(403).json({
            success:false,
            error:"cannot assign agent"
        })
    }

    const user = await UserModel.findById(agentId);

    if(!user){
         return res.status(404).json({
            success:false,
            error: "Agent not found"
        })
    }
    if(user?.role !== 'agent'){
         return res.status(400).json({
            success:false,
            error: "Invalid agent role"
        })
    }

    if(String(user?.supervisorId) !== String(req.userId)){
        return res.status(403).json({
            success:false,
            error: "Agent doesn't belong to you"
        })
    }

    convo.agentId = new mongoose.Types.ObjectId(agentId);

    await convo.save()

    return res.status(200).json({
        "success": true,
  "data": {
    "conversationId": convo._id,
    "agentId": agentId,
    "supervisorId": req.userId
  }
    })

}