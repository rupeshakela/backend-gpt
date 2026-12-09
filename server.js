// import 'dotenv/config'; // Agar .env file use kar rahe hain toh yeh zaroori hai
// import OpenAI from 'openai';

// const client = new OpenAI({
//   apiKey: process.env.OPENAI_API_KEY,
//   baseURL: "https://api.groq.com/openai/v1", // 1. Sahi API URL
// });

// const response = await client.chat.completions.create({ // 2. Standard method
//   model: "openai/gpt-oss-120b", // 3. Active free model
//   messages:[{role:"user",content:"give me joke related to computer science in hinglish , each word should be readable clearylly"}]
// });

// console.log(response.choices[0].message.content); // 4. Sahi output path



import express, { json } from 'express';
import cors from 'cors';
import 'dotenv/config';
import mongoose from 'mongoose';
import chatRoutes from "./routes/chat.js";
const app=express();
const port=8000;
app.use(express.json());
app.use(cors());
app.use("/api",chatRoutes);

app.listen(port,()=>{
    console.log(`server is lsiting at port ${port}`);
    connectDB();
});


const connectDB=async()=>{
    try{
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("Connected with database");
    }catch(err){
        console.log("Failed to connect "+err);
    }
}
app.get("/test",async(req,res)=>{
    res.json({
        msg:"This is fina checkup after that i am not going to check Ok this is final ok"
    })
});

// app.post("/test",async(req,res)=>{

//     const options={
//         method:"post",
//         headers:{
//             "Content-Type": "application/json",
//             "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`
//         },
//         body:JSON.stringify({
//             model: "openai/gpt-oss-120b",
//             messages:[{
//                 role:"user",
//                 content:req.body.message
//             }]
//         })
//     };
//     try{
//         const responce=await fetch('https://api.groq.com/openai/v1/chat/completions',options);

//         const data=await responce.json();
//         console.log(data);
//         res.send(data.choices[0].message.content);
//     }catch(err){
//         console.log(err);
//     }
// })