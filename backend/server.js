const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const Student = require('./models/student.js');

require('dotenv').config();

const app = express();

app.use(cors());

app.use(express.json());

app.use(express.urlencoded({
    extended: true
}));

app.get('/students', async (req, res)=>{
    try{
        const students = await Student.find().sort({
            _id: -1
        });
        res.json(students);
    }
    catch(error){
        res.status(500).json({message: error.message});
    }
});

app.post('/students', async(req, res)=>{
    try{
        const student = await Student.create(req.body);
        res.status(201).json(student);
    }
    catch(error){
        res.status(400).json({
            message: error.message
        });
    }
});

app.put('/students/:id', async(req, res)=>{
    try{
        const student = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidator: true
            }
        );
        if (!student){
            return res.status(400).json({
                message: "Please provide valid details"
            });
        }
        res.json(student);
    }
    catch(error){
        res.status(400).json({
            message: error.message
        });
    }
});

app.delete('/students/:id', async(req, res)=>{
    try{
        const student = await Student.findByIdAndDelete(req.params.id);
        if (!student){
            return res.status(404).json({
                message: "Student not found"
            });
        }
        res.json({
            message: "Student data deleted successfully"
        });
    }
    catch(error){
        res.status(400).json({
            message: error.message
        });
    }
});

mongoose.connect(process.env.MONGO_URI)
.then(()=>{
    console.log("Mongo db connected successfully");
    app.listen(process.env.PORT || 8000, ()=>{
        console.log("Backend running on 8000");
    });
})
.catch(console.error);