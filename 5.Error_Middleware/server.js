import express from 'express'
const app = express();

app.get('/error', (req,res,next) => {
    const error = new Error("Unable to fetch student");
    next(error);
})

//error handle middleware
app.use((err,req,res,next) => {
    console.log(err.message);
    res.status(500).json({
        message : "error" +err.message
    })
})

app.listen(3000, ()=> {
    console.log("server is ruuning on http://localhost:3000")
})