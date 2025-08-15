// without callback: it block our code & with callback
import fs from "fs"
console.log("start");
//let data = fs.readFileSync("test.txt");
fs.readFile("test.txt","utf-8",(err,res)=>{
    err?console.log(err):console.log(res)
});
//console.log(data.toString());

console.log("end");