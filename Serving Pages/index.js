import http from "http";
import fs from 'fs';
const server = http.createServer((req, res)=>{
    if(req.url=== '/'){
        res.writeHead(200, "ok", {"content-Type":"text/html"});
        fs.readFile('./public/Home.html',(error,data)=>{
            if(error)throw error;
            res.end(data);
        });
    }else{
        res.writeHead(404, "BAD", {"content-Type":"text/html"});
        res.end("<h3> 404 page nor found</h3>");
    }
});
server.listen(8000, ()=>console.log("server up!"));