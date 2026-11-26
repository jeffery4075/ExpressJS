import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
const app = express();

//get current directory

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);



app.listen(3000, ()=>{
    console.log("Server is running on http://localhost:3000");
})