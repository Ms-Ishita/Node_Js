import*as fs from "fs";
fs.mkdir("f://d://node.js",(error)=>{
    if(error)throw error;
    console.log("Directory created....");
});
