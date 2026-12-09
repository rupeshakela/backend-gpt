import express from "express";
import Thread from "../models/Thread.js";
import getOpenAIAPIResponse from "../utils/openai.js";
const router=express.Router();

//test
router.post("/test",async(req,res)=>{
    try{
        const thread=new Thread({
            threadId:"rupesh",
            title:"testing thread2"
        });
        const response=await thread.save();
        res.send(response);
    }catch(err){
        console.log(err);
    }
});


//Show all the thread
router.get("/thread",async(req,res)=>{
    try{
        //This is will arrange the thred in updated most recent date on top
        const threads=await Thread.find({}).sort({updatedAt:-1});
        console.log(threads);
        res.json(threads);
    }catch(err){
        console.log(err);
        res.status(500).json({error:"Failed to fetch threads"});
    }
});
//Getting single thread
router.get("/thread/:threadId",async(req,res)=>{
    const {threadId}=req.params;
    try{
        const thread=await Thread.findOne({threadId});
        if(thread){
            return res.json(thread.messages);
        }
        res.status(404).json({error:"Thread not found"});
    }catch(err){
        console.log(err);
        res.status(500).json({error:"Failed to find the thread"});
    }

});

//Dleteting the thread
router.delete("/thread/:threadId",async(req,res)=>{
    const {threadId}=req.params;
    try{
        const thread=await Thread.findOneAndDelete({threadId});
        if(!thread){
            return res.status(404).json({
            message:"Thread not found"
            });
        }
        const threads=await Thread.find({}).sort({updatedAt:-1});
        console.log(threads);
        res.json({message:"Thread deleted successfully",threads});
    }catch(err){
        console.log(err);
        res.status(500).json({error:"Failed to delete the thread"});
    }
});

//create the thread
router.post("/chat",async(req,res)=>{
    const{threadId,message}=req.body;
    if(!threadId || !message){
        return res.status(400).json({error:"missing requires fileds"});
    }
    try{
        let thread=await Thread.findOne({threadId});
        if(!thread){
            //Create new thread in the database
            thread=new Thread({
                threadId,
                title:message,
                messages:[{role:"user",content:message}]
            });
        }else{
            thread.messages.push({role:"user",content:message})
        }
        const assistantReplay=await getOpenAIAPIResponse(message);
        console.log(assistantReplay)
        thread.messages.push({role:"assistant",content:assistantReplay});
        thread.updatedAt=new Date();
        await thread.save();

        res.json({reply:assistantReplay});
    }catch(err){
        console.log(err);
        res.status(500).json({error:"Something went wrong"});
    }
})

export default router;