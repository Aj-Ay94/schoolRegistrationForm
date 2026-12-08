import express from "express";
import path from "path";
import { fileURLToPath } from "url"; 
import mongoose from 'mongoose';

// line 3, 7 & 8 are not required if we are not using es6, since __dirname is not defined in es6 so we defined it our self. 
const __filename = fileURLToPath(import.meta.url); 
const __dirname = path.dirname(__filename); 

const app = express();
const port = 3000;

const url = "mongodb://localhost:27017/collegedb";

app.use(express.static(path.join(__dirname,"public")));
app.use(express.urlencoded({extended:true}));

mongoose.connect(url)
.then(()=>console.log("Mongodb Connected Succesfully."))
.catch(err=>console.log(err));

const studentSchema = mongoose.Schema({
    studentName: {
        type: String,
        required: true
    },
    studentAge: {
        type:String,
        required: true
    },
    permanentAddress: {
        type:String,
        required: true
    },
    email: {
        type:String,
        required: true
    },
    studentNumber: {
        type:Number,
        required: true
    },
    sex:{
        type: String,
        enum: ["male","female","other"],
        required: true
    },
    fatherName: {
        type:String,
        required: true
    },
    fOccupation: {
        type:String,
        required: true
    },
    motherName: {
        type:String,
        required: true
    },
    mOccupation: {
        type:String,
        required: true
    },
    gaurdianNumber: {
        type:Number,
        required: true
    }
});

const student = mongoose.model("students",studentSchema);

app.get("/students",(req,res)=>{
    res.sendFile(path.join(__dirname,"public","index.html"));
});

app.post("/students",async(req , res)=>{
    const filter = req.body;
    const data = await student.create(filter);

    res.json(data);
});

app.listen(port,()=>{
    console.log(`Server listening on port ${port}`);
});