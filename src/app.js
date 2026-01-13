const http = require('http');
const url = require('url');
const getUsers = require('./modules/users');

const server = http.createServer((req, res) => {
    const parsedUrl = url.parse(req.url, true);
    const query = parsedUrl.query;
    const pathname = parsedUrl.pathname;

    const hasQuery = Object.keys(query).length > 0;

    if (hasQuery) {
        if ('hello' in query) {
            const name = query.hello;
            
            if (name && name.trim() !== '') {
                res.statusCode = 200;
                res.statusMessage = 'OK';
                res.setHeader('Content-Type', 'text/plain; charset=utf-8');
                res.write(`Hello, ${name}`);
                res.end();
            } else {
                res.statusCode = 400;
                res.statusMessage = 'Bad Request';
                res.setHeader('Content-Type', 'text/plain; charset=utf-8');
                res.write('Enter a name');
                res.end();
            }
            return;
        }

        if ('users' in query) {
            try {
                const usersData = getUsers();
                res.statusCode = 200;
                res.statusMessage = 'OK';
                res.setHeader('Content-Type', 'application/json');
                res.write(usersData);
                res.end();
            } catch (error) {
                res.statusCode = 500;
                res.statusMessage = 'Internal Server Error';
                res.end();
            }
            return;
        }

        res.statusCode = 500;
        res.statusMessage = 'Internal Server Error';
        res.end();
        return;
    }

    if (pathname === '/' && !hasQuery) {
        res.statusCode = 200;
        res.statusMessage = 'OK';
        res.setHeader('Content-Type', 'text/plain; charset=utf-8');
        res.write('Hello, World!');
        res.end();
        return;
    }

    res.statusCode = 200;
    res.statusMessage = 'OK';
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.write('Hello, World!');
    res.end();
});

const PORT = process.env.PORT || 3003;

server.listen(PORT, () => {
    console.log(`Сервер запущен на http://127.0.0.1:${PORT}/`);
});