import express from 'express'
const app = express();
app.use(express.json());


let student = [
    {
        id: 1,
        name: "Jeffery",
        age: 27,
        course: "MERN",
        email: "jeffery_sta@yahoo.com"
    },
    {
        id: 2,
        name: "Meera",
        age: 17,
        course: "CCN",
        email: "meera_123@yahoo.com"
    },
    {
        id: 3,
        name: "Arun",
        age: 24,
        course: "JAVA",
        email: "arun1999@yahoo.com"
    },
]

//Get All the student details

app.get('/getStudent', (req, res) => {
    res.status(200).json({
        message: "All Students Deatils",
        StudentDetails: student
    })
})

//Add Student Details

app.post('/addStudent', (req, res) => {
    const { name, age, course, email } = req.body;

    if (!name | !age | !course | !email) {
        return res.status(404).json({
            message: "All fields are required"
        })
    }
    const newStuent = {
        id: student.length + 1,
        name: name,
        age: age,
        course: course,
        email: email
    };
    student.push(newStuent);
    res.status(202).json({
        message: "Student added successfully",
        StudentDetails: student
    })

})

//Edit Student details

app.put('/editStudent/:id', (req, res) => {
    const StudentID = Number(req.params.id);
    const EditStudent = student.find((stu) => stu.id === StudentID);

    if (!EditStudent) {
        return res.status(404).json({
            message: "Student Not found"
        })
    }

    const { name, age, course, email } = req.body;
    if (!name | !age | !course | !email) {
        return res.status(404).json({
            message: "All field are required"
        })
    }

    EditStudent.name = name;
    EditStudent.age = age;
    EditStudent.course = course;
    EditStudent.email = email;

    res.status(200).json({
        message: "Student details edited successfully",
        StudentDetails: EditStudent
    })
})

//Delete Student

app.delete('/deleteStudent/:id', (req, res) => {
    const deleID = Number(req.params.id);
    const deleStuendentIndex = student.findIndex((stu) => stu.id === deleID);

    if (deleStuendentIndex === -1) {
        return res.status(404).json({
            message: "Student not found"
        })
    }

    const deleStudent = student.splice(deleStuendentIndex, 1);
    res.status(202).json({
        message: "Student deleted successfully",
        StudentDetails: deleStudent[0]

    })

})

app.listen(3000, () => {
    console.log("Server is running on http://localhost:3000")
})