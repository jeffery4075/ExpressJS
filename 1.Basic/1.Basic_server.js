// const express = require('express');

import express from 'express';
const app = express()

//Home Page
app.get('/', (req, res) =>{
    res.send("Welcome to Express JS")
})

app.get('/about', (req, res) =>{
    res.send("About Page")
})

app.get('/contact', (req, res) =>{
    res.send("Contact Page")
})

app.get('/students', (req, res) =>{
    res.send("Student Details")
})

app.get('/students/:id', (req, res) =>{
    const studentID = req.params.id;

    console.log(`Student Id:- ${studentID}`);

});


app.get('/products/:id', (req,res) => {
    res.json({
        message:"Products Deatils",
        ProductID: req.params.id
    })
})

app.get('/student', (req,res) => {
    const name = req.query.name;
    const age = req.query.age;

    res.json({
        message:"Students Details",
        StudentName:name,
        StudentAge:age

    })
})


app.listen(3000, () =>{
    console.log("Server is running on http://localhost:3000")
})














