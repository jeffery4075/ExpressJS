// Q2. Then why do we need express.Router()?
// Suppose you're building a bigger application with 50 routes.
// If you write all 50 routes inside app.js, your code becomes difficult to manage.So Express gives us something called Router.
// Think of a router as a mini application that handles a particular group of routes.

// Q.What is middleware?

// Middleware is a function that runs during the journey of a request through your server.Imagine you're entering a college.
// The security guard checks your ID before allowing you to enter.The guard is like middleware!


import express from 'express'
const router = express.Router();

// What does next() do?
// "I've finished my work. Continue processing this request."

// Without next(), if your middleware doesn't send a response either, the request will remain unfinished.

router.use((req, res, next) => {
    console.log("Router level middleware executed");
    next();
});


//get all students

router.get('/', (req, res) => {
    console.log("All Students")
    res.send("Here are all students");

});

router.get('/:id', (req, res) => {
    res.send("Student id " + req.params.id);
})


export default router;