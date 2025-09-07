const Url = require("../model/ulr")
const shortid = require("shortid")
async function handleGenerateshorturl(req,res) {
   const body = req.body;
   if(!body.url) return res.status(404).send("url required");
   const shortId = shortid()
   await Url.create({
    shortId : shortId,
    redirectedUrl : body.url,
    visitHistory : [],
   });
   return res.render('home', {
      shortid : shortId
   })
}

module.exports = {handleGenerateshorturl}