import { email, z } from 'zod'


export const SignUpBody = z.object({
    name: z.string(),
    email: z.email(),
    password: z.string(),
    role: z.enum(["admin","supervisor","agent","candidate"]),
    supervisorId : z.string().optional()
})

export const SignInBody = z.object({
    email: z.email() ,
    password: z.string(),
})

export const fetchConvoBody = z.object({
    agentId: z.string() ,
})

export const createConvoBody = z.object({
    supervisorId: z.string() ,
})
