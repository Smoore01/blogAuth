const express = require("express")
const mongoose = require("mongoose")
require("dotenv").config()
const app = express()
const db = process.env.MONGO_URI
const port = process.env.PORT || 1000
const authRouter = require('./routes/authRouter')
const auth = require("./middleware/authentication")
const blogRouter = require("./routes/blogRouter")
const notfound = require("./utils/notfound")

app.use (express.json())
app.use('/api/v1', authRouter)
app.use("/api/v1/Blog", auth, blogRouter)
app.get("/", (req, res)=>{
    res.status(200).json({success:true, message:"server is live"})
})
app.use(notfound)

app.get("/test", auth, (req, res)=>{
    res.send("Pass authentication")
})


const start = async () => {
    try {
        await mongoose.connect(db)
        app.listen(port, () => {
            console.log(`Server listening on ${port}`)
        })  
    } catch (error) {
        console.log(error) 
    }
}
start()

















