const http = require('http');
const fs = require('fs');
const path = require('path');

const server = http.createServer((request, response) => {
    const url = new URL(request.url, 'http://127.0.0.1');
    const params = url.searchParams;
    const keys = Array.from(params.keys());

    if (keys.length === 0) {
        response.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
        response.end('Hello world');
        return;
    }

    if (keys.length === 1 && keys[0] === 'hello') {
        const name = params.get('hello') ?? '';

        if (name.trim().length === 0) {
            response.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
            response.end('Enter a name');
            return;
        }

        response.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
        response.end(`Hello ${name}`);
        return;
    }

    if (keys.length === 1 && keys[0] === 'users') {
        const usersPath = path.join(process.cwd(), 'data', 'users.json');

        fs.promises
            .readFile(usersPath, 'utf8')
            .then((content) => {
                response.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
                response.end(content);
            })
            .catch(() => {
                response.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
                response.end('');
            });

        return;
    }

    response.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
    response.end('');
});

const host = '127.0.0.1';
const port = Number(process.env.PORT) || 3003;

server.listen(port, host, () => {
    console.log(`Сервер запущен по адресу http://${host}:${port}`);
});