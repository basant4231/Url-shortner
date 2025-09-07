const { getuser } = require("../../service/auth");

function restrictToLoginUser (req,res,next) {
    const useruid = req.cookies?.uid;
    if (!useruid) return res.render('signin');
      const user =   getuser(useruid)
      req.user = user;
      next()
}

module.exports = restrictToLoginUser;