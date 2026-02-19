import express from "express";
import dotenv from "dotenv"
import cors from "cors"
import cookieParser from "cookie-parser";
import connectDB from "./config/connectDB.js";
import passport from "passport";
import userRoutes from "./routes/userRoutes.js"



const app = express();

dotenv.config()


//to solve cors policy
const corsOptions = {
    origin: process.env.FRONTEND_URL,
    creditentials: true,
    optionSuccessStatus: 200,
}

app.use(cors(corsOptions))

app.use(express.json())

app.use(passport.initialize())

app.use(cookieParser())

app.use("/api/user", userRoutes)




const port = process.env.PORT
app.listen(port, ()=>{
    console.log(`server is running on ${port}`)
    connectDB()
})