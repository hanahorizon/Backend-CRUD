import express from 'express';
import connectDB from './config/db.js';
import dotenv from 'dotenv';
dotenv.config();
import dns from "node:dns";
dns.setServers([
  "1.1.1.1",
  "1.0.0.1"
]);

const app = express();
const PORT = process.env.PORT;

await connectDB();

app.get("/", (req,res)=>{
  res.send("hello from the server");
});

app.listen(PORT, () =>{
    console.log(`server is running on the port: ${PORT}`);
    
})