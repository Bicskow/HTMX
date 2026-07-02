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
            res.writeHead(200, {
                "Content-Type": "text/html"
            });
            res.end(
                `<div class="content-box animated">
                    <p>Loaded from server</p>
                    <p>Watch me slide in!</p>
                </div>`
            );
        }, 1000);
    }
});

server.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});