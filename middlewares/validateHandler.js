const asyncHandler = require('express-async-handler');
const jwt = require('jsonwebtoken');

const validateToken = asyncHandler(async(req, res, next) => {

    let token;
    const authorization = req.headers.authorization || req.headers.Authorization;
    if(authorization && authorization.startsWith("Bearer ")){
        token = authorization.split(' ')[1];
        jwt.verify(token, process.env.JWT_SECRET,(err, decoded)=> {
            if(err){
                res.status(401);
                return next(new Error('User is not authorized'));
            }
            req.user = decoded.user;
            next();
        })
    }else{
        res.status(401);
        return next(new Error('Token not found or malformed'));
    }
})

module.exports = validateToken;