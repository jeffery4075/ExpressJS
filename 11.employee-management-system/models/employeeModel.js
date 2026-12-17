import mongoose from "mongoose";

const employeeSchema = new mongoose.Schema({
    name:{
        type:String,
        required: true
    },
    employeeId:{
        type:String,
        required:true,
        unique:true
    },
    email:{
        type:String,
        required:true
    },
    phone:{
        type:String,
        required:true
    },
    department:{
        type:String,
        required:true
    },
    designation:{
        type:String,
        required:true
    },
    salary:{
        type:Number,
        required: true
    },
    joiningDate:{
        type:Date,
        required: true
    },
    status:{
        type:String,
        required: true
    },
    profileImage:{
        type:String,
        default: ""
    }
});

const Employee = mongoose.model("employeeDB",employeeSchema);

export default Employee;