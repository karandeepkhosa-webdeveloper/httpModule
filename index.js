import http from 'http';

const app = http.createServer((req, res)=>{
    console.log('server created');
    if(req.url === '/'){
        res.statusCode=200;
        res.end("<h1>Hello World</h1>");
    }
    else{
        if(req.url === '/pizza'){
            res.statusCode=200;
            res.end("<h1>This is your pizza</h1>");
        }
        else if(req.url === '/home'){
            res.statusCode=200;
            res.end("<h1>Welcome home</h1>");
        }
        else if(req.url === '/about'){
            res.statusCode=200;
            res.end("<h1>Welcome to About Us</h1>");
        }
        else if(req.url === '/node'){
            res.statusCode=200;
            res.end("<h1>Welcome to my Node Js project</h1>");
        }
        else{
            res.statusCode=404;
            res.end("<h1>Page Not Found</h1>")
        }
    }
})

app.listen(3000, ()=>{
    console.log('server is listening')
})