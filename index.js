const express = require("express")
const app = express();

//middlewares - these 3 line runs on every req before hitting the route
app.use(express.json());//parses json
app.use(express.urlencoded({extended:true}))//parses html form data
app.use(express.static("public"))//serves static files from /public

//view engine - tells express when someone calls res.render() look for ejs file in /views folder
app.set("view engine","ejs"); //tells express to use ejs for rendering
//look for ejs file when rendering

//routes - in routes/post.js 
const postsRouter = require("./routes/posts")

app.use("/",postsRouter)

const port = 3000
app.listen(port,()=>{console.log(`server running on http://localhost:${port}`)})