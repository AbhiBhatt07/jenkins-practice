const http = require('node:http');
const sum = require('./sum');
http.createServer((req, res) => {
    res.end(`Hello from jenkins! 2 + 3 = ${sum(2, 3)}\n`);
}).listen(3000);
