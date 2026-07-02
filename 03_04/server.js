const http = require('http');
const fs = require('fs');
const path = require('path');

const port = 3000;

const server = http.createServer((req, res) => {
    if(req.method === "GET" && req.url === "/"  ) {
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
    } else if(req.method === "GET" && req.url.startsWith("/content")) {
        setTimeout(() => {
            const date = new Date()
            const messages = [
                "This is the first one",
                "The second message has arrived",
                "Third message is irrelevant",
                "This was the last one"
            ]
            const randomMessage = messages[Math.floor(Math.random()* messages.length)]
            const content = 
            `<div class="content-box animated">
                <p>${randomMessage}<!p>
                <p>Time was: ${date.toLocaleTimeString()}<!p>
            </div>`
            res.writeHead(200, {
                "Content-Type": "text/html"
            });
            res.end(
                content
            );
        }, 1000);
    }
});

server.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});