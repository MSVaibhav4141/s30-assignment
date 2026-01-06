import type { RequestHandler } from "express";
import type { JwtPayload } from "jsonwebtoken";
import jwt from "jsonwebtoken";


export const auth: RequestHandler = (req, res, next) => {
    try{
    const token = String(req.headers['authorization']).split(" ")[1];
    const JWT_SECRET= process.env.JWT_SECRET as string;

    interface JwtToken extends JwtPayload{
        userId:string,
        role:string
    }

    const decodedToken = jwt.verify(token!, JWT_SECRET) as JwtToken ;
    
    if(decodedToken){
        req.userId = decodedToken.userId;
        req.role = decodedToken.role;
        next();
    }

}catch(e:any){
    res.status(401).json({
          "success": false,
          "error": "Unauthorized, token missing or invalid"
        })
}
    
}