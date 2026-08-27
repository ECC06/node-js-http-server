const http = require("http");
const fs = require("fs");

const server = http.createServer((req, res) => {
    console.log(req.url);
    switch (req.url) {
        case "/":
            fs.readFile("index.html", "utf8", (err, data) => {
                if (err) {
                    res.writeHead(500, { "Content-Type": "text/html" });
                    res.end("<h1>500 Internal Server Error</h1>");
                    return;
                }
                res.writeHead(200, { "Content-Type": "text/html" });
                res.end(data);
            });
            break;
        case "/about":
            res.writeHead(200, { "Content-Type": "text/html" });
            res.end("<h1>This is the About Page</h1>");
            break;
        case "/contact":
            res.writeHead(200, { "Content-Type": "text/html" });
            res.end("<h1>Contact us at: example@example.com</h1>");
            break;
        case "/services":
            res.writeHead(200, { "Content-Type": "text/html" });
            res.end(
                "<h1>We offer Web Development and Mobile App Development services</h1>",
            );
            break;
        case "/time":
            res.writeHead(200, { "Content-Type": "text/html" });
            res.end(`<h1>${new Date().toString()}</h1>`);
            break;
        default:
            res.writeHead(404, { "Content-Type": "text/html" });
            res.end("<h1>404 Page Not Found</h1>");
    }
});

server.listen(3000, () => {
    console.log("running on localhost 3000");
});
