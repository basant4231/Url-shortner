const express = require("express");
const  {handleGenerateshorturl} = require("../controllers/url")

const router  = express.Router();

router.post("/",handleGenerateshorturl);

module.exports = router