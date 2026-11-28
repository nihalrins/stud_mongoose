import express from 'express';
import mongoose from 'mongoose';
import Student from './models/Student.js';

const app=express();
app.use(express.json());
app.use(express.urlencoded({extended:true}));

//mongodb connection
mongoose.connect('mongodb://127.0.0.1:27017/studentsmsDB')
.then(()=>console.log("MongoDB connected"))
.catch(err=>console.log(err));

//add student
app.post('/addstudents',async(req,res)=>{
    try{
        const student=new Student(req.body);
        await student.save();
        res.status(201).json({
            message:"Student added successfully",
            student
        });

    }catch(error){
        res.status(500).json({
            message:error.message
        })

    }
});

//get all students
app.get('/getstudents',async(req,res)=>{
    try{
        const students=await Student.find();
        res.json(students);
    }catch(error){
        res.status(500).json({
            message:error.mezssage
        })
    }
});

app.get('/getstudent/:id',async(req,res)=>{
    try{
        const student=await Student.findById(req.params.id);
        if(!student){
            return res.status(404).json({message:"Student not found"})
        }
        res.json(student);

    }catch(error){
        res.status(500).json({
            message:error.message
        })

    }
});

//update student
app.put('/updatestudent/:id',async(req,res)=>{
    try{
        const student=await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new:true,runValidators:true}
        );

        if(!student){
            res.status(404).json ({message:"student not found "})
        }
        res.json({
            message:'student updated succesfully',
            student 
        })
    }catch(error){
        res.status(500).json({message:error.message});

    }
})
app.delete('/deletestudent/:id', async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) {
      res.status(404).json({ message: "student not found" });
    }
    res.json("Student deleted successfully");
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
})
        
