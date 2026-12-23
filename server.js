const http = require('node:http');
const sum = require('./sum');
http.createServer((req, res) => { 
  res.writeHead(200, { 'Content-Type': 'text/html' }); 
  res.end(`<div style="font-family:sans-serif;text-align:center;margin-top:20vh"><div style="display:inline-block;padding:30px 50px;border-radius:12px;box-shadow:0 4px 15px rgba(0,0,0,0.1);border-top:5px solid #28a745"><h2>Hello from jenkins!</h2><p style="font-size:20px;color:#333">2 + 3 = <b>${sum(2, 3)}</b></p></div></div>`); 
}).listen(3000);