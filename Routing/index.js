import http from 'http';

const server = http.createServer((req, res) => {
    if (req.url === '/') {
        res.end("<h1>Home</h1>");
    } else if (req.url === '/about'){
        res.end("<h2>About</h2>");
    } else if (req.url === '/contact') {
        res.end("<h3>Contact</h3>");
    } else {
        res.statusCode = 404;
        res.end("<h1>404 Page Not Found</h1>");
    }
});

server.listen(8000, () => {
    console.log("✅ Server running at http://localhost:8000");
});
