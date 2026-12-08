import express from 'express';
import session from 'express-session';

const app = express();

app.use(session({
    secret:'mySecretKey',
    resave:false,
    saveUninitialized:false,
    cookie:{
        maxAge:60000
    }
}))
//create a session
app.get('/login', (req,res) => {
    req.session.username = 'Meera';
    res.send('Login successfully');
});

//read session
app.get('/dashboard', (req,res) => {
    if(req.session.username){
        res.send(`Welcome ${req.session.username}`)
    }
    else{
        res.send('Please Login first')
    }
});

//destroy session
app.get('/logout', (req,res) => {
    req.session.destroy((err) => {
        if(err){
            return res.status(500).send("Logout Failed")
        }
        res.clearCookie('connect.sid');
        res.send("Logout successfully")
    })
})
app.listen(3000 ,()=>{
    console.log("server is running on http://localhost:3000")
})


app.listen(3000 ,()=>{
    console.log("server is running on http://localhost:3000")
})