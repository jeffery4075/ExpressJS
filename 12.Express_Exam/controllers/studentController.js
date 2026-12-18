import Student from "../model/studentModel.js";

// Add Student

export const addStudent = async (req, res) => {
    try {
        const {
            name,
            email,
            phone,
            course,
            batch,
            admissionDate,
            fees
        } = req.body;

        if (!name || !email || !phone || !course
            || !batch || !admissionDate || !fees) {

            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const existingStudent = await Student.findOne({ email });

        if (existingStudent) {
            return res.status(409).json({
                message: "Student already exists"
            });
        }

        const studentDetails = new Student({
            name,
            email,
            phone,
            course,
            batch,
            admissionDate,
            fees
        });

        await studentDetails.save();

        return res.status(201).json({
            message: "Student added successfully",
            Student: studentDetails
        });

    } catch (error) {
        return res.status(500).json({
            message: "Failed to add student"
        });
    }
};
// View All Students

export const getAllStudents = async (req, res) => {
    try {
        const student = await Student.find();

        return res.status(200).json({
            message: "Student retrieved successfully",
            Student: student
        });

    } catch (error) {
        return res.status(500).json({
            message: "Failed to retrieve Student"
        });
    }
};

//View only one student

export const getSingleStudent = async (req, res) => {
    try {
        const student = await Student.findById(req.params.studentId);

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        return res.status(200).json({
            message: "Student retrieved successfully",
            Student: student
        });

    } catch (error) {
        return res.status(500).json({
            message: "Failed to retrieve Student"
        });
    }
};

// Update Student details

export const updateStudent = async (req, res) => {
    try {
        const { studentId } = req.params;

        const {
            name,
            email,
            phone,
            course,
            batch,
            admissionDate,
            fees
        } = req.body;

        const student = await Student.findByIdAndUpdate(
            studentId,
            {
                name,
                email,
                phone,
                course,
                batch,
                admissionDate,
                fees
            },
            { new: true, runValidators: true }
        );

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        return res.status(200).json({
            message: "Student updated successfully",
            Student: student
        });

    } catch (error) {
        return res.status(500).json({
            message: "Failed to update student"
        });
    }
};

// Delete Student

export const deleteStudent = async (req, res) => {
    try {
        const { studentId } = req.params;

        const student = await Student.findByIdAndDelete(studentId);

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        return res.status(200).json({
            message: "Student deleted successfully"
        });

    } catch (error) {
        return res.status(500).json({
            message: "Failed to delete student"
        });
    }
};

// Filter Employees

export const filterStudent = async (req, res) => {
    try {
        const { course, batch, name } = req.query;

        if (!course && !batch && !name ) {
            return res.status(400).json({
                message: "Filter criteria is required"
            });
        }

        const query = {};

        if (course) {
            query.course = course;
        }

        if (batch) {
            query.batch = batch;
        }

        if (name) {
            query.name = name;
        }

        const student = await Student.find(query);

        return res.status(200).json({
            message: "Student filtered successfully",
            Student: student
        });

    } catch (error) {
        return res.status(500).json({
            message: "Failed to filter students"
        });
    }
};