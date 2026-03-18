//all route handlers create,edit,delete
//routes and methods
const express = require("express")
const router = express.Router()

//in memory db
let posts = [];
let idCounter = 1; //give each post a unique id

//GET (/ -show all posts)
router.get("/",(req,res)=>{
    res.render("index",{posts})//passes posts array to index.ejs
})
//GET (/create show create post form)
router.get("/create",(req,res)=>{
    res.render("create")
})
//POST (/create save new post and rounte to home)
router.post("/create",(req,res)=>{
    const {title,content} = req.body;

    const newPost = {
        id : idCounter++,
        title,
        content,
        date : new Date().toLocaleDateString()
    }
    posts.push(newPost)

    res.redirect("/")//after saving go back to homepage
})

//GET (/edit/:id)show edit form
router.get("/edit/:id",(req,res)=>{
    const post = posts.find((p)=>p.id === parseInt(req.params.id));
    res.render("edit",{post});//pass posts arr to edit.ejs
})

//POST(/edit/:id)save edited post
router.post("/edit/:id",(req,res)=>{
    const {title,content} = req.body;
    const post = posts.find(p=>p.id === parseInt(req.params.id));

    post.title = title;
    post.content = content;

    res.redirect("/")
})

//POST(/delete/:id)delete a post
router.post("/delete/:id",(req,res)=>{

posts = posts.filter((p)=> p.id !== parseInt(req.params.id))
res.redirect("/")
})
module.exports = router
