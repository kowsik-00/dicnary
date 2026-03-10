import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import axios from 'axios';
import {dictionaryValue }  from './utils/dictionary.js';
import { db } from "./public/database/db.js";
import { dbd } from "./public/database/dbd.js";
import jwt from 'jsonwebtoken';
import cookieParser from 'cookie-parser';
import valid from 'validator';

const port = process.env.PORT || 3002;

const app = express();
app.set('trust proxy', 1);

const __filename=fileURLToPath(import.meta.url);
const __dirname=path.dirname(__filename);

//for file path for excecution
app.set('view engine','ejs');
app.set('views',path.join(__dirname,'/public/view'));

app.use(express.urlencoded({extended:true}));
app.use(cookieParser());

app.use(express.json());

//for use some more css files
app.use(express.static(path.join(__dirname,'/public')));

function verifyJWT(req, res, next){
  const token =  req.cookies?.JWT_TOKEN;

  if (!token) {
    return res.redirect('/login')
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "hi am kowsik");
    req.user = decoded;
    next();
  } catch (err) {
    return res.redirect('/login')

  }
};

app.get('/home',verifyJWT,(req,res)=>{
    res.render('home',{title:"Home page"})
})

app.get("/", (req, res) => {
    const sql = "SELECT * FROM users";
  
    db.query(sql, (err, results) => {
      if (err) {
        console.error("users query failed:", err.message);
        return res.status(500).json({ error: "Database connection failed" });
      }
      res.send(results);
    });
  });
  

app.get('/about',verifyJWT,(req,res)=>{
    res.render('about',{title:"About page"})
})

app.get('/contact',verifyJWT,(req,res)=>{
    res.render('contact',{title:"Contact page"})
})

app.get('/singup',(req,res)=>{
        const errvalue = req.query.err === "true";
    
        res.render('signup', {
            title: "SignUp Page",
            errvalue
        });
});
    

app.post('/signup',(req,res)=>{
    const {fullName,email,password}=req.body;
    if (valid.isEmail(email)&&valid.isStrongPassword(password)) {
        
    const query="insert into users(Name,Email,Password) values (?,?,?)";
    db.query(query,[fullName,email,password],(err,result)=>{
        if(err) res.redirect("/singup?err=true");
        else res.redirect("/login");
    })
    }else{
        res.redirect("/singup?err=true");
    }
})

app.get('/login',(req,res)=>{
    const errvalue = req.query.err === "true";
    res.render('login',{title:"Login Page",errvalue})
})

app.post('/login',(req,res)=>{
    const {email,password} =req.body;
    let value

    db.query("select*from users where Email = ? and Password = ?",[email,password],(err,result)=>{
        if(err){
            console.error("login query failed:", err.message);
            return res.redirect('/login?err=true');
        }else{
            if (result.length==0) {
                console.log("User not defined");
                res.redirect('/login?err=true');
            }else{
                value={
                    fullName:result[0].Name,
                    email:result[0].Email,
                    password:result[0].Password
                }
                const jwtToken =jwt.sign(
                    {
                        name:value.fullName,
                        email:value.email,
                        password:value.password
                    },
                    process.env.JWT_SECRET || "hi am kowsik",
                    {
                        expiresIn:"360s"
                    }
                )
                res.cookie("JWT_TOKEN",jwtToken,{httpOnly:true});
                res.redirect('/home');
            }
        }
    })

})

app.get('/api', async (req, res) => {
    let query =req.query.value||"small";
    const value = await dictionaryValue(query);
    res.json(value);
});

app.get('/getData',(req,res)=>{
    let value=req.query.value;
    const sql = "SELECT * FROM dicnary where lower(words) = lower(?)";
    // const sql = "SELECT * FROM dicnary";
  
    dbd.query(sql,[value], async (err, results) => {
      if (err) {
        
        const baseUrl = `${req.protocol}://${req.get('host')}`;
        const response = await fetch(`${baseUrl}/api?value=${encodeURIComponent(value || "")}`);
        const data = await response.json();
        let jsonvalue={
            words:data.word,
            meaning:data.definition
        }
        res.json(jsonvalue);
      }
        else {
            if (results.length==0) {
                const baseUrl = `${req.protocol}://${req.get('host')}`;
                const response = await fetch(`${baseUrl}/api?value=${encodeURIComponent(value || "")}`);
                const data = await response.json();
                let jsonvalue={
                    words:data.word,
                    meaning:data.definition
                }
                res.json(jsonvalue);
                
            }else{
            res.json(results[0]);
            }
    }
    });
    // dbd.query(sql, (err, results) => {
    //     if (err) throw err;
    //   res.send(results);
    //   });
    // const query=s
})


if (!process.env.VERCEL) {
    app.listen(port,(err)=>{
        if(err){
            console.log("Error will happen in :"+err)
        }
        console.log("App running port is "+port)
    })
}

export default app;
