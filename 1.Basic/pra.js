import express from 'express'
const app = express()

app.get('/student/:id/', (req, res) => {
    const StudentID = req.params.id;
    console.log(`The student id is : ${StudentID}`);

    const name = req.query.name;
    const age = req.query.age;
    res.json({
        message: "Students Details",
        StudentID: StudentID,
        StudentName: name,
        StudentAge: age
    })
})

app.listen(3000, () => {
    console.log("Server is running on http://localhost:3000")
})