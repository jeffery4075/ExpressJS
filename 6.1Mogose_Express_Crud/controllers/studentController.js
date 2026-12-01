import Student from "../models/studentModel.js";

//get all student
export const getStudents = async (req, res) => {
    try {
        const students = await Student.find()
        res.status(200).json({
            message: "Student details fetched successfully",
            StudentDetails: students
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

//Add Student

export const addStudent = async (req, res) => {
    try {
        const student = new Student(req.body)
        await student.save();

        res.status(201).json({
            message: "Student added successfully",
            StudentDetails: student
        });
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

//Get student by id

export const getStudentById = async (req, res) => {
    try {
        const student = await Student.findById(req.params.id)

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }
        res.status(200).json({
            message: "Student data fetched successfully",
            StudentDetails: student
        })
    } catch (error) {
        res.status(404).json({
            message: error.message
        });
    }
};

//Update Student

export const updateStudent = async (req, res) => {
    try {
        const student = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );
        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }
        res.status(200).json({
            message: "Student updated successfully",
            StudentDetails: student
        })
    } catch (error) {
        res.status(404).json({
            message: error.message
        });
    }
};

//Delete Student

export const deleteStudent = async (req, res) => {
    try {
        const student = await Student.findByIdAndDelete(
            req.params.id
        );
        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }
        res.status(200).json({
            message: "Student deleted successfully",
            StudentDetails: student
        })
    } catch (error) {
        res.status(404).json({
            message: error.message
        });
    }
};






