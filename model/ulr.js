const mongoose = require('mongoose');

const urlSchema = mongoose.Schema({
    shortId : {
        type : String,
        required : true,
        unique: true
    },
    redirectedUrl : {
        type : String,
        required : true,
    },
    visitHistory : [{timestamps :{type : Number}}],
},{timestamps : true})

const Url = mongoose.model("urls", urlSchema)

module.exports = Url;
