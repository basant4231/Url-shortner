const express = require("express");
const Urls = require("../model/ulr")

const router  = express.Router();

router.get('/', async(req,res)=>{
    const allurls = await Urls.find({})
    return res.render('home',{
        ulrs : allurls
    });

})
router.get("/signup", (req,res)=>{
    return res.render("signup")
})

router.get("/signin" , (req,res)=>{
    return res.render("signin")
})

module.exports = router;

