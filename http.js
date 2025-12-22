const http = require("http");

const server = http.createServer(function(req,res){
    res.end("hello world");
})

server.listen(3000);

// express.js:- It framework manages everything from receiving the  request and givinh the response