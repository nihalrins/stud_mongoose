import mongoose from 'mongoose';
import { type } from 'node:os';
const studentSchema=new mongoose.Schema({
    name:{
        type: String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true

    },
    age:{
        type:Number,
        required:true
    },
    course:{
        type:String,
        required:true
    },
    phone:{
        type:Number,
        required:true
    },
    address:{
        type:String
    }


})

const Student= mongoose.model('Student',studentSchema)