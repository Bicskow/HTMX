const WebSocket =  require("ws")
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
        }
});

const wss = new WebSocket.Server({server});
let count = 0;
wss.on("connection", (ws)=>{
    console.log("Client connected")
    ws.send(`<p id="counter">Count: ${count}</p>`);

    ws.on("message", (ws) => {
    count++;
    console.log(`Count is now ${count}`);

    wss.clients.forEach((client) => {
        if(client.readyState == WebSocket.OPEN){
            client.send(`<p id="counter">Count: ${count}</p>`);
        }
    })

})
})



server.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});