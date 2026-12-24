const http = require('node:http');
const sum = require('./sum');
http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html' });
  res.end(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>Deployment Status</title>
    </head>
    <body style="margin:0;height:100vh;display:flex;align-items:center;justify-content:center;background:radial-gradient(circle at top left, #1e293b, #0f172a);font-family:system-ui,-apple-system,sans-serif;color:#f8fafc;">
      
      <div style="background:rgba(30,41,59,0.75);backdrop-filter:blur(12px);border:1px solid rgba(255,255,255,0.1);padding:40px 48px;border-radius:20px;box-shadow:0 25px 50px -12px rgba(0,0,0,0.5);text-align:center;max-width:400px;width:90%;">
        
        <div style="display:inline-flex;align-items:center;gap:8px;background:rgba(16,185,129,0.15);color:#34d399;border:1px solid rgba(16,185,129,0.3);padding:6px 14px;border-radius:999px;font-size:12px;font-weight:600;letter-spacing:0.8px;">
          <span style="width:8px;height:8px;background:#10b981;border-radius:50%;box-shadow:0 0 8px #10b981;"></span>
          BUILD SUCCESS
        </div>

        <h1 style="margin:20px 0 8px;font-size:24px;font-weight:700;letter-spacing:-0.5px;">
          Updated via Jenkins Pipeline! 🚀
        </h1>
        
        <p style="margin:0 0 24px;font-size:14px;color:#94a3b8;">
          Automated CI/CD deployment completed
        </p>

        <div style="background:rgba(15,23,42,0.6);border:1px solid rgba(255,255,255,0.05);border-radius:12px;padding:16px;margin-bottom:24px;">
          <span style="font-size:12px;text-transform:uppercase;letter-spacing:1px;color:#64748b;display:block;margin-bottom:4px;">Calculation Output</span>
          <span style="font-size:24px;font-weight:600;color:#e2e8f0;">
            2 + 3 = <strong style="color:#38bdf8;">${sum(2, 3)}</strong>
          </span>
        </div>

        <div style="font-size:12px;color:#64748b;border-top:1px solid rgba(255,255,255,0.08);padding-top:16px;">
          Deployed at <span style="color:#cbd5e1;font-weight:500;">${new Date().toLocaleTimeString()}</span>
        </div>

      </div>

    </body>
    </html>
  `);
}).listen(3000);

