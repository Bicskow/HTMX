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
            const messages = [
                {id: 1, text: "This is the first one"},
                {id: 2, text: "The second message has arrived"},
                {id: 3, text: "Third message is irrelevant"},
                {id: 4, text: "This was the last one"}
            ]
            const randomMessage = messages[Math.floor(Math.random()* messages.length)]
            const content = 
            `<div class="content-box animated">
                <p  hx-get="details?id=${randomMessage.id}"
                    hx-target="#details-${randomMessage.id}"
                    class="clickable-message">
                    ${randomMessage.text}
                </p>
                <div id="details-${randomMessage.id}">
                </div>
                <p>Time was: ${new Date().toLocaleTimeString()}</p>
            </div>`;

            res.writeHead(200, {
                "Content-Type": "text/html"
            });
            res.end(
                content
            );
        }, 1000);
    } else if(req.method === "GET" && req.url.startsWith("/details")) {
        const url = new URL(req.url, `http://${req.headers.host}`)
        const id = url.searchParams.get("id");
        const details = {
            1: "Details about message 1",
            2: "Details about message 2",
            3: "Details about message 3",
            4: "Details about message 4",
        };
        const  detailsContent = `
            <div class="content-box animated">
                <p>${details[id] || "No details available"}</p>
            </div>
        `;
        res.writeHead(200, {"Content-Type": "text/html"});
        res.end(detailsContent);
    }
});

server.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});