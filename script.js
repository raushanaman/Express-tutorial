// fundamental of javascript
// arrays and objects
// functions returns
// async js coding

//var arr= [1,2,3,4];
//what you have to know while you learn array in js foreach, map,filter, find and indexof 

// arr.forEach(function(val){
//     console.log(val + "hello");
// })

// const newarr = arr.map(function(val){
//     return val*3;
// })
// console.log(newarr);
// when we create one new array from existing array in javacript then we use map.

// const filterArr = arr.filter(function(val){
//     return val < 3;
// })
// console.log(filterArr)

// var ans = arr.find(function(val){
//     if(val==2)
//         return val;
// })

// console.log(ans);
// find finds the first occurance of an element.

// All about express tutorial below

const express = require('express')
const app = express()

app.use(express.json());
app.use(express.urlencoded({extended: true}));

app.use(function(req,res,next){
    console.log("middleware called");
    next();
}); // it's a middleware 

app.get('/', function(req, res, next){
    return next(new Error("something going to be happen"))
})

// Error handling middleware MUST be at the end
app.use(function(err, req, res, next){
    console.log(err.stack)
    res.status(500).send("Something went wrong, don't")//the actual error message
})

app.listen(3000);

