import "dotenv/config";
import mongoose from "mongoose";
const { models } = mongoose;
const getOpenAIAPIResponse=async(message)=>{
    const options={
        method:"post",
        headers:{
            "Content-Type": "application/json",
            "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`
        },
        body:JSON.stringify({
            model: "openai/gpt-oss-120b",
            messages:[{
                role:"user",
                content:message
            }]
        })
    };
    try{
        const response=await fetch('https://api.groq.com/openai/v1/chat/completions',options);

        const data=await response.json();
        console.log(data);
       return data.choices[0].message.content;
    }catch(err){
        console.log(err);
    }
}

export default getOpenAIAPIResponse;