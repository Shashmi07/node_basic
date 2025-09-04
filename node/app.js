const http =require ('http');

const hostname = '127.0.1.2';
const port = 8080;

const server= http.createServer((req,res) =>{
    res.statusCode=200;
    res.setHeader('Content-Type','text/html');
    res.end('<h1>Welcome</h1><p>This is my first Node.js server</p>');
});

server.listen(port,hostname,()=>{
    console.log(`Server running at http://${hostname}:${port}/`);
})