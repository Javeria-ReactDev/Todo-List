require("dotenv").config();
const express = require('express');
const cors = require('cors');
const app = express();   
app.use(express.json());
app.use(cors());
const mongoose = require("mongoose")
require("./utilities/conn");

const todoModel = require("./Models/todo");


//add 
app.post('/add' , (req , res) =>{
    const task = req.body.task;
    if (!task){
        return res.status(400).send("Task cannot be empty")
    }
    todoModel.create({
        task : task
    })
    return res.status(201).send("Task Added Successfully!!");
})

//get
app.get('/get' , (req , res) =>{
    todoModel.find()
    .then(result => res.json((result)))
    .catch(err => res.json(err))
})

//update
app.put('/update/:id' , (req , res) =>{
    const {id} = req.params
    todoModel.findByIdAndUpdate({_id : id}, {done : true}, {new : true})
    .then(result => {
        location.reload()
    })
    .catch(err => res.json(err))   
})

//delete
app.delete('/delete/:id' , (req , res) =>{
    const {id} = req.params
    todoModel.findByIdAndDelete({_id : id})
    .then(result => {
        location.reload()
    })
    .catch(err => res.json(err))
})

app.listen(process.env.PORT, () =>{
    console.log("app is running")
})