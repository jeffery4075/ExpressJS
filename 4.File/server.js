import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
const app = express();

//get current directory

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.static(path.join(__dirname,"public")));


app.get('/', (req,res) => {
    res.sendFile(path.join(__dirname,"public","index.html"))
})

app.get('/about', (req,res) => {
    res.sendFile(path.join(__dirname,"public","about.html"))
})

app.listen(3000, ()=>{
    console.log("Server is running on http://localhost:3000");
})