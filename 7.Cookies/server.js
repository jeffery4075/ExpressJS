import express from 'express';
import cookieParser from 'cookie-parser';
import session from 'express-session';

const app = express();
app.use(cookieParser());

//set cookie

app.get('/setCookie', (req,res) => {
    res.cookie('username','jeffery',{
        maxAge:600000,
        httpOnly:true
        // secure:true,
        // sameSite:'strict'
    });
    res.send('Cookie created successfully')
});

//read cookie
app.get('/getCookie', (req,res) => {
    const username = req.cookies.username;
    res.send(`Welcome ${username}`)
});

//delete a cookie

app.get('/deleteCookie', (req,res) => {
    res.clearCookie('username');
    res.send("cookie deleted successfully")
});





app.listen(3000 ,()=>{
    console.log("server is running on http://localhost:3000")
})