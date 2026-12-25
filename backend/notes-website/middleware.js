function authMiddleware(req , res , next){
    const token = req.body.token;
    if(!token){
        res.status(403).json({
            message: "u are not logged in"
        })
        return;
    }
 
    const decoded = jwt.verify(token , "sita14");
    const username = decoded.username;

    if(!username){
        res.status(403).json({
            message: "malformed token"
        })
        return;
    }

    req.username = username ;
    next();

    module.exports = {
        authMiddleware
    }

}