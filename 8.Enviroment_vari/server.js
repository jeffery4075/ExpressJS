import express from 'express';
import dotenv from 'dotenv';

dotenv.config(); //To load the env file 

const app = express();

const PORT = process.env.PORT;

app.get('/', (req,res) => {
    res.send("Express server running");
})
app.listen(PORT, () => {
    console.log(`server running at http://localhost:${PORT}`)
})