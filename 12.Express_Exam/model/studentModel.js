import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    phone: {
        type: String,
        required: true
    },
    course: {
        type: String,
        required: true
    },
    batch: {
        type: String,
        required: true
    },
    admissionDate: {
        type: Date,
        required: true
    },
    fees: {
        type: Number,
        required: true
    }
});

const Student = mongoose.model("studentDB", studentSchema);

export default Student;