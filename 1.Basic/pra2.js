import express from 'express'
const app = express();

app.get('/student/:id/', (req,res) => {
    const studentID = req.params.id;
    console.log(`The student id is:- ${studentID}`)
    
    const name = req.query.name;
    const age = req.query.age;
    console.log(`The student name is:- ${name}`)
    console.log(`The student age is:- ${age}`)
    
    res.json({
        Message: "Student Details",
        StudentID: studentID,
        StudentName: name,
        StudentAge: age,
    })
})

app.listen(3000,()=>{
    console.log("The server is running on http://localhost:3000")
})