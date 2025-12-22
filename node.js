const fs = require('fs');

// in fs module we must learn about following things:
// fs.writeFile
// fs.readFile
// fs.appendFile
// fs.copyFile
// fs.rename
// fs.unlink

// fs.writeFile("abc.txt", "hey how  are you",function(err){
//     if(err)
//         console.log(err);
//     else
//         console.log("file written successfully");
// });

// fs.appendFile("abc.txt","I am fine is added in append file", function(err){
//     if(err)
//     {
//         console.log(err);
//     }
//     else{
//         console.log("data append");
//     }
// })

// fs.rename("abc.txt","cv.txt", function(err){
//     if(err)
//         console.error(err);
//     else
//         console.log("file renamed");
// })

// fs.copyFile("cv.txt","./copy/copy.txt",function(err){
//     if(err)
//         console.error(err);
//     else
//         console.log("file copied");
// })

// fs.unlink("cv.txt", function(err){
//     if(err)
//         console.error(err);
//     else
//         console.log("file removed")
// })

fs.readFile("./copy/copy.txt","utf-8", function(err, data){
    if(err)
        console.error(err);
    else
        console.log("File content:", data);
})