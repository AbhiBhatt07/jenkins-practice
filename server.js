const http = require('node:http');
const sum = require('./sum');
http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html' });
  res.end(`
    <div style="font-family:sans-serif;text-align:center;margin-top:20vh">
      <div style="display:inline-block;padding:35px 55px;border-radius:16px;background:#1e1e2e;color:#fff;box-shadow:0 10px 25px rgba(0,0,0,0.2);border-top:5px solid #007bff">
        <span style="background:#28a745;color:#fff;padding:4px 12px;border-radius:20px;font-size:12px;font-weight:bold;letter-spacing:1px">BUILD SUCCESS</span>
        <h2 style="margin:15px 0 10px">Updated via Jenkins Pipeline! 🚀</h2>
        <p style="font-size:20px;color:#cdd6f4">2 + 3 = <b style="color:#89b4fa">${sum(2, 3)}</b></p>
        <p style="font-size:12px;color:#a6adc8;margin-top:20px">Deployed at: ${new Date().toLocaleTimeString()}</p>
      </div>
    </div>
  `);
}).listen(3000);
