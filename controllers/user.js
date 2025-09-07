const User = require("../model/user")
const  {v4 : uuidv4} = require("uuid")
const {setuser} = require("../service/auth")

async function handleSignup(req,res) {
    const body = req.body;
    console.log(body)
    await User.create({
      name : body.name,
      email : body.email,
      password : body.password,
    })
    return res.render("signin")
}

async function handlelogin(req,res,) {
const {email ,password} = req.body;
const user = User.findOne({email,password});
if(!user)  return res.render("signin") ;
const sesionId = uuidv4();
setuser(sesionId,user)
res.cookie("uid",sesionId);
return  res.redirect("/")
}
module.exports={handleSignup,handlelogin} 
    