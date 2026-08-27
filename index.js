const http = require("http");

const server = http.createServer((req, res) => {
    switch (req.url) {
        case "/":
            res.writeHead(200, { "Content-Type": "text/plain" });
            res.end("Welcome to my Node.js Server");
            break;
        case "/about":
            res.writeHead(200, { "Content-Type": "text/plain" });
            res.end("This is the About Page");
            break;
        case "/contact":
            res.writeHead(200, { "Content-Type": "text/plain" });
            res.end("Contact us at: example@example.com");
            break;
        default:
            res.writeHead(404, { "Content-Type": "text/plain" });
            res.end("404 Page Not Found");
    }
});

//5000 didn't work
server.listen(3000, () => {
    console.log("running on localhost 3000");
});
