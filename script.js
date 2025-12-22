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

app.get('/', function(req, res){// here function(req,res) is a requestHandler which is a middleware
    res.send("HEllo world")
})

app.listen(3000);

