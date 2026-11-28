import express from 'express';
import path from 'path';
import multer from 'multer';
import { fileURLToPath } from 'url';
const app = express();

//get current directory

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use(express.static(path.join(__dirname,'public')));


//Create a storage config

const storage = multer.diskStorage({
    destination:(req,file,cb) => {
        cb(null,'uploads/')
    },

    filename:(req,file,cb) => {
        cb(null,Date.now()+path.extname(file.originalname))
    }
})
 
//initialize multer

const upload = multer({storage:storage});

//file upload route

app.post('/upload',upload.single('myfile'), (req,res) => {
    
    if(!req.file){
        return res.send("No file uploaded");
    }
    console.log(req.file);
    res.send("File uploaded successfully");
});


app.listen(3000, ()=>{
    console.log("Server is running on http://localhost:3000");
})