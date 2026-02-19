const jwt = require("jsonwebtoken");

module.exports =function(req,res,next){
    const token = req.header["authorization"];
    if(!token) return res.status(401).send("Access Denied");
    
    jwt.verify(token,process.env.SECRET_KEY,(err,user)=>{
        if(err) return res.status(403).send("Invalid Token");
        req.user=user;
        next();
    })
};