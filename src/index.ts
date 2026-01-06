import 'dotenv/config'
import express from 'express';
import { dbConnect } from './util/db.js';
import { router } from './routes/route.js';
import { router as convoRouter } from './routes/convoRouter.js';

await dbConnect();
const app = express()

app.use(express.json());


//auth group
app.use('/auth',router)
app.use('/conversations',convoRouter)

app.listen(3000, () => {
    console.log("Server is up");
})
