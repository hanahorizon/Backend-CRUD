import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import connectDB from './config/db.js';
import router from './routes/route.js'
import dns from "node:dns";
dns.setServers([
  "1.1.1.1",
  "1.0.0.1"
]);

const app = express();
const PORT = process.env.PORT || 3000;

await connectDB();
app.use(express.json());

app.use("/employees", router)
app.get("/", (req,res)=>{
  res.send("hello from the server");
});

app.listen(PORT, () =>{
    console.log(`server is running on the port: ${PORT}`);
    
})