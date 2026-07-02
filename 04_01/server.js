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
    // SSE is an independent browser web standard (not HTMX-specific) and runs over plain HTTP.
    // SSE keeps one HTTP response open and streams many "data:" events over it.
    // So this is still one request/one response, just long-lived instead of immediate.
    // Headers: text/event-stream enables SSE parsing, no-cache avoids buffering/cached chunks,
    // and keep-alive tells intermediaries/clients to keep the connection open.
    // We listen for "close" to detect disconnects and clear the interval to avoid leaks.
    } else if (req.url ==="/events") {
        res.writeHead(200,
            {
                "Content-Type": "text/event-stream",
                "Cache-Control": "no-cache",
                "Connection": "keep-alive"
            }
        )
        res.write("data: connected\n\n")
        const interval = setInterval(
            () => {
                const message = `<p>Current time: ${new Date().toLocaleString()}</p>`
                res.write(`data: ${message}\n\n`)
            }, 3000
        )
        req.on("close", ()=> {
            clearInterval(interval)
        })
    }
});

server.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});