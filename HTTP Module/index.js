import http from 'http';
// Create our server
const server = http.createServer((req, res)=>{
    //console.log(req);
    //res.setHeader("Content-Type", "text/html");
    // res.statusCode = 404;
    // res.statusMessage = "BAD";
    res.writeHead(202, "good",{"Content-Type": "text/html"});
    res.write("<h1>Hello from Node.js Server</h1>")
});
server.listen(8000, ()=>console.log("server up!"));