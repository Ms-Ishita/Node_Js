import*as fs from "fs/promises";
try{
    await fs.mkdir("f:\\d\\nodejs");
    console.log("folder Created ..")
}catch(error){
    console.log(error);
}