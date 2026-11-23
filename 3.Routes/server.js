//route level middleware

// import express form 'express'
import express from 'express'
import studentRoute from './studentRoute.js'

const app = express();
app.use('/students',studentRoute)



app.use(express.json());
//why do we use express.json()?
//We use express.json() middleware to parse incoming JSON requests 
// and put the parsed data in req.body.
//  It allows us to handle JSON data sent in the request body, making it easier to 
// work with APIs that send or receive JSON data.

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

//get all students

app.get('/getStudents', (req,res) => {
    res.status(200).json({
        message:"Student details fetched successfully",
        StudentDetails: student
    })
})

//Add Students

app.post('/addStudents', (req,res) =>{
    const{name,age,course,email} = req.body;
    if(!name||!age||!course||!email){
        return res.status(404).json({
            message:"All fields required"
        });
    }

    const newStuent = {
        id:student.length+1,
        name:name,
        age:age,
        course:course,
        email:email
    };
    student.push(newStuent);
    res.status(202).json({
        message:"Student successfully added",
        StudentDetails:student
    })
})

//edit students

 app.put('/editStudent/:id', (req,res) =>{
    const id = Number(req.params.id);
    const editStudent = student.find((stu) => stu.id === id);

    if(!editStudent){
        return res.status(404).json({
            message:"Student not found"
        })
    }

    const{name,age,course,email} = req.body;
    if(!name || !age|| !course || !email ){
        return res.status(404).json({
            message:"All field required"
        });
    }

    editStudent.name = name;
    editStudent.age = age;
    editStudent.course = course;
    editStudent.email = email;

    res.status(200).json({
        message:"Student updated successfully",
        StudentDetails:editStudent
    })

 })

//delete student

app.delete('/deleteStudent/:id', (req,res) => {
    const id = Number(req.params.id);
    const deleStudentIndex = student.findIndex((stu) => stu.id === id);

    //-1 means => I searched the whole array and couldn't find a matching element.
    if(deleStudentIndex === -1){
        return res.status(404).json({
            message:"Student not found",
        })
    }

    const deleteStudent = student.splice(deleStudentIndex,1);
    res.status(202).json({
        message:"Student deleted successfully",
        StudentDetails:deleteStudent[0]
    });
})




app.listen(3000, () =>{
    console.log("Server is running on http://localhost:3000")
})
