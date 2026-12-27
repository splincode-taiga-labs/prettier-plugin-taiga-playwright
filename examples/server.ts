import {readFile} from 'node:fs/promises';
import {createServer} from 'node:http';

const html = await readFile(new URL('./index.html', import.meta.url));

createServer((request, response) => {
    if (request.url !== '/' && request.url !== '/salary') {
        response.writeHead(404).end();

        return;
    }

    response.writeHead(200, {'Content-Type': 'text/html; charset=utf-8'}).end(html);
}).listen(4200, 'localhost');
