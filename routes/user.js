const express = require("express");
const {handleSignup, handlelogin} = require("../controllers/user");



const router  = express.Router();

router.post("/signup", handleSignup )
router.post("/signin", handlelogin)
module.exports = router


