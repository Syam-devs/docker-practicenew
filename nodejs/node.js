const http = require('http');

const server = http.createServer((req, res) => {
  res.end('Hello Syam DevOps 🚀');
});

server.listen(3000);