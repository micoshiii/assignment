const express = require("express");
const jwt = require("jsonwebtoken");

const path= require("path");
const { authMiddleware } = require("./middleware");

const app = express();

app.use(express.json());

const notes = [];
const users=[{
    username: "ram" ,
    password:"sita14"
}];

//now creating the api routes
//POST
app.post("/signup" , function(req , res){
    const username = req.body.username;
    const password = req.body.password;
    const userExists = users.find(user => user.username == username);
    
    if(userExists){
        res.status(404).json({
            message: "user with this username already exists"
        })
        return;
    }

    users.push({
        username: username ,
        password: password
    })

    res.json({
        message: " u have signed up successfully."
    })

})

app.post("/signin" , function(req , res){
    const username = req.body.username;
    const password = req.body.password;
    const userExists = users.find(user => user.username == username && user.password == password);

    if(!userExists){
        res.status(404).json({
            message: "incorrect credentials"
        })
        return;
    }

    const token = jwt.sign({
        username: username 
    } , "sita14");

    res.json({
        token: token 
    })

})

app.post("/notes" , authMiddleware , function(req , res){

    const username = req.username;

    const note = req.body.note;
    notes.push(note , username);
    res.json({
        message: "done"
    })

})

//GET
app.get("/" , function(req , res){

    res.sendFile(path.join(__dirname , "frontend" , "index.html" ));

})

app.get("/signup" , function(req , res){

    res.sendFile(path.join(__dirname , "frontend" , "signup.html" ));
    
})

app.get("/signin" , function(req , res){
    
    res.sendFile(path.join(__dirname , "frontend" , "signin.html" ))
    
})

app.get("/notes" , authMiddleware , function(req , res){

    const username = req.username ;

    const userNotes = users.filter(note => note.username == username);
    res.json({
        notes: userNotes
    })
    
})




app.listen(3000);