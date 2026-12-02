// import express from 'express'
// import Student from '../models/studentModel.js'

// const router = express.Router();

// //Add student

// router.post('/addStudent', async (req, res) => {
//     try {
//         //The Student is the Mongoose Model 
//         // that we imported at the beginning of our program.
//         const student = new Student(req.body);
//         await student.save();
//         res.status(201).json({
//             message: "Student added successfully",
//             StudentDisplay: student
//         })
//     }
//     catch (error) {
//         res.status(500).json({
//             message: error.message
//         })
//     }
// })
// //Get all Students

// router.get('/getStudent', async (req, res) => {
//     try {
//         const allStudents = await Student.find();
//         res.status(200).json({
//             message: "All students retrieved successfully",
//             StudentDisplay: allStudents
//         });

//     } catch (error) {
//         res.status(500).json({
//             message: error.message
//         })

//     }
// })

// //Get single Student

// router.get('/getStudent/:id', async (req, res) => {
//     try {
//         const singleStudent = await Student.findById(req.params.id);
//         //We know that Mongoose's findById() returns null when no matching document exists.
//         //if(!SingleStudent)
//         //Therefore, using the strict equality operator (===) explicitly communicates what we are checking.
//         //Both approaches are correct. This is a readability improvement rather than a necessary correction.
//         if (singleStudent === null) {
//             return res.status(404).json({
//                 message: "Student not found"
//             });
//         }
//         res.status(200).json({
//             message: "Student details fetched successfully",
//             StudentDisplay: singleStudent
//         })
//     } catch (error) {
//         res.status(500).json({
//             message: error.message
//         })

//     }
// })
// //update Student
// router.put('/updateStudent/:id', async (req, res) => {
//     try {
//         const updatedStudent = await Student.findByIdAndUpdate(
//             req.params.id,
//             req.body,
//             { new: true, runValidators: true }
//         )
//         if (!updatedStudent) {
//             return res.status(404).json({
//                 message: "Student not found"
//             });
//         }
//         res.status(200).json({
//             message: "Student details updated successfully",
//             StudentDisplay: updatedStudent
//         })
//     } catch (error) {
//         res.status(500).json({
//             message: error.message
//         })

//     }
// })

// //delete Student

// router.delete('/deleteStudent/:id', async (req, res) => {
//     try {
//         const deletedStudent = await Student.findByIdAndDelete(req.params.id);

//         if (!deletedStudent) {
//             return res.status(404).json({
//                 message: "Student not found"
//             })
//         }
//         res.status(200).json({
//             message: "Student deleted successfully",
//             StudentDisplay: deletedStudent
//         })
//     } catch (error) {
//         res.status(500).json({
//             message: error.message
//         })
//     }

// })
// export default router;

import express from 'express';

import {
    getStudents,
    addStudent,
    getStudentById,
    updateStudent,
    deleteStudent
} from '../controllers/studentController.js';

const router = express.Router();

// Get All Students

router.get('/getStudents',getStudents);

// Add Student

router.post('/addStudent',addStudent);

// Get Student By ID

router.get('getStudentById/:id',getStudentById);

// Update Student

router.put('updateStudent/:id',updateStudent);

// Delete Student

router.delete('deleteStudent/:id',deleteStudent);

export default router;











