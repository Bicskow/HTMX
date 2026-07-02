const http = require('http');
const fs = require('fs');
const path = require('path');

const port = 3000;

const server = http.createServer((req, res) => {
    if(req.method === "GET" && req.url.startsWith("/change-color")) {
        console.log("Received request for color change");
        const url = new URL(req.url, `http://${req.headers.host}`);
        const colorClass = url.searchParams.get('color') || '';
        res.writeHead(200, {
            "Content-Type": "text/html"
        });
        res.end(`<div id="response-wrapper" class="${colorClass}"><div id="response"></div></div>`);
    } else if(req.method === "GET" && req.url === "/"  ) {
        const filePath = path.join(__dirname, 'index.html');

        fs.readFile(filePath, (err, data) => {
            if (err) {
                res.writeHead(500, { "Content-Type": "text/plain" });
                res.end("Internal Server Error");
                return;
            }
            res.writeHead(200, {   
                "Content-Type": "text/html"
            });
            res.end(data);
        });
    } else if(req.method === "POST") {
        let body = '';
        req.on('data', chunk => {
            body += chunk.toString();
        });

        req.on('end', () => { 
            const params = new URLSearchParams(body);
            const parsedData = Object.fromEntries(params.entries());
            res.writeHead(200, {
                "Content-Type": "application/html"
            })
            res.end(`<p>Hello, <strong>${parsedData.name}</strong>!</p>`);
        });
    }
});

server.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});