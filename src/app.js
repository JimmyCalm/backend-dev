const http = require('http');
const getUsers = require('./modules/users');


const server = http.createServer((req, res) => {
    if (req.url === '/users') {
        res.statusCode = 200;
        res.statusMessage = 'OK';
        res.setHeader('Content-Type', 'application/json');
        res.write(getUsers());
        res.end();
        return;
    }

  res.statusCode = 200;
  res.statusMessage = 'OK';
  res.setHeader('Content-Type', 'text/plain');
  res.write('Hello, World!');
  res.end();
});

server.listen(3000, () => {
  console.log('Сервер запущен на http://127.0.0.1:3000/');
});