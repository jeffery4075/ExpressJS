import express from 'express';
import session from 'express session';


const app = express();
app.use(express.json());

app.use(session({
    secret:'mySecretKey',
    resave:false,
    saveUnintialozed:false,

    cookie:{
        maxAge:60000
    }
}));


const user = {
    username:'Admin',
    password:12345
}
// login is pots as we are giving data 

app.post('/login', (req,res) => {
    const {username, password} = req.body;
    if(username === user.username && password === user.password )
})










