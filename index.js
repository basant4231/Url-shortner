const express = require('express');
const mongoose = require("mongoose");
const Url = require("./model/ulr")
const urlrouter =  require("./routes/url")
const path = require('path')
const staticRouter = require("./routes/staticroute")
const userrouter = require("./routes/user")
const cookieparser = require("cookie-parser");
const restrictToLoginUser = require('./controllers/middleware');

mongoose.connect("mongodb://127.0.0.1:27017/urlshort12").then(()=>console.log("db connected succesfully"))


const port = 3000;
const app = express();
app.use(express.json())
app.use(express.urlencoded({extended:false}))
app.use(cookieparser());

app.set("view engine", "ejs")
app.set("views", path.resolve("./views"))



app.use("/url", restrictToLoginUser, urlrouter)

app.get("/url/:shortId",async(req,res)=>{
    const shortId = req.params.shortId;
    const result = await Url.findOneAndUpdate({shortId}
        ,
        { $push : {
            visitHistory : {timestamps : Date.now()}
        }}
    )
    res.redirect(result.redirectedUrl)
})
app.use("/user", userrouter)

app.use("/",staticRouter)




app.listen(port,()=>console.log("server started"))
