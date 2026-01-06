import type { NextFunction, Request,Response } from "express";
import type z from "zod";
import { SignInBody, SignUpBody } from "../types/types.js";
import bcrypt from 'bcrypt'
import { UserModel } from "../models/userModel.js";
import jwt from "jsonwebtoken";
import { Schema } from "zod/v3";
import mongoose, { MongooseError } from "mongoose";

type SingnUpBodyType = z.infer<typeof SignUpBody>
type SingnInBodyType = z.infer<typeof SignInBody>

export const singUp = async(req: Request<{},{},SingnUpBodyType>, res: Response) => {
    try{
        const {name, email, password, role, supervisorId} = req.body;
        const isSafeReq = SignUpBody.safeParse(req.body);
        
        if(!isSafeReq.success){
        return res.status(400).json({
            success:false,
            error:"Invalid request schema"
        })   
        }      

        if(supervisorId && !mongoose.Types.ObjectId.isValid(supervisorId)){
            return res.status(400).json({
                success:false,
                error: "Invalid supervisor Id"
            })
        }

        const isEmailExists = await UserModel.exists({
            email
        })

        if(isEmailExists){
return res.status(409).json({
                success: false,
                error: "Email already exists"
            })
        }
        if(role === 'agent'){

            if(!supervisorId){
                return res.status(400).json({
                success:false,
                error: "Invalid request schema"
            })
            }

            const isUser = await UserModel.findOne({
                _id: supervisorId
            })

            if(!isUser){
                return res.status(404).json({
                    success:false,
                    error: "Supervisor not found"
                })
            }

            if(isUser.role !== "supervisor"){
                  return res.status(400).json({
                    success:false,
                    error: "Invalid supervisor role"
                })
            }

    }

        const hashedPassword = await bcrypt.hash(password, 10)

    
        const user = new UserModel({
            _id: new mongoose.Types.ObjectId(),
            name,
            email,
            password:hashedPassword,
            role,
            supervisorId: new mongoose.Types.ObjectId(supervisorId)
        })

        const savedUser = await user.save();

    
        return res.status(201).json({
        "success": true,
        "data": {
             "_id": savedUser._id,
             "name": savedUser.name,
             "email": savedUser.email,
             "role": savedUser.role
        }
        })

    }catch(e : any){
         
    }
  
}

export const singIn = async(req: Request<{},{},SingnInBodyType>, res: Response) => {

    try{
     const {email, password} = req.body;

     const isSafeReq = SignInBody.safeParse(req.body);

        if(!isSafeReq.success){
        return res.status(400).json({
            success:false,
            error:"Invalid request schema"
        })}

    const user = await UserModel.findOne({
        email
    })

    if(!user){
        return res.status(401).json({
          "success": false,
          "error": "Unauthorized, token missing or invalid"
        })
        
    }
    
    const isCorrectPassword = await bcrypt.compare(password, user.password)

    if(!isCorrectPassword){
        return res.status(401).json({
            "success": false,
            "error": "Unauthorized, token missing or invalid"
        })
        
    }

    const payload = {
          "userId": String(user._id),
          "role": user.role
        }

    const jwt_token = jwt.sign(payload, process.env.JWT_SECRET!);

    return res.status(200).json({
    "success": true,
    "data": {
         "token": jwt_token
    }
    })

    }catch(e:any){
        console.log(e.message)
    }
    
}

export const getMe = async(req: Request, res: Response) => {

    try{
        
    const userData = await UserModel.findById(req.userId)

    if(!userData){
       return res.status(404).json({
          "success": false,
          "error": "User not found"
        })
        
    }

    return res.status(200).json({
     "success": true,
     "data": {
       "_id": userData._id,
       "name": userData.name,
       "email": userData.email,
       "role": userData.role
     }
})

    }catch(e:any){
       return res.json({
        success:false,
        error: e.message
       })
    }
  
}