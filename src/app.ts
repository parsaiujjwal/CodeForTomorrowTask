import express from "express";
import cors from "cors";
import helmet from "helmet";
import routes from "./routes/analytics.routes";
import { configDotenv } from "dotenv";
configDotenv
const app = express()
app.use(express.json());
app.use(cors());
app.use(helmet())

app.use("/api", routes)
app.get("/",(req,res)=>{
    console.log("root hit")
    res.send("Server ok")
})

export default app;