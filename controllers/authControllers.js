const asyncHandler = require('express-async-handler');
const Auth = require('../models/authModel');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');


exports.loginUser = asyncHandler(async (req, res) => {
    const { username, email, password } = req.body;
    if (!username && !email || !password) {
        res.statusCode = 400;
        throw new Error("Email and password are required");
    }
    const user = await Auth.findOne({$or: [{email}, {username}]});
    if(user && (await bcrypt.compare(password, user.password))){
        const token = await jwt.sign({
            user:{
                username: user.username,
                email: user.email,
                id: user.id
            }
        },
        process.env.JWT_SECRET
    )
        const {password, ...safeUser} = user.toObject();
        res.status(200).json({ status: true, message: "Login successfully", token, data: safeUser });
    }else{
        res.statusCode = 401;
        throw new Error("Invalid credentials. Authentication failed!");
    }
})

exports.createUser = asyncHandler( async(req, res) => {
    const { email, name, password, username } = req.body;
    if(!email || !name || !password || !username){
        res.status(400);
        throw new Error("Please fill all the required Fields: name, email, username and password");
    }
    const user = await Auth.findOne({$or: [{email}, {username}]});
    if(user){
        if(user.email === email && user.username === username){
            res.status(403);
            throw new Error("Email and Username already exist")
        }
        if(user.email === email){
            res.status(403);
            throw new Error("Email already exist")
        }
        if(user.username === username){
            res.status(403);
            throw new Error("Username already exist")
        }
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    if(!hashedPassword){
        res.status(500);
        throw new Error("Something went wrong");
    }
    const newUser = await Auth.create({name, username, email, password: hashedPassword});
    if(newUser){
        const token = await jwt.sign({
            user:{
                email: newUser.email,
                username: newUser.username,
                id: newUser.id
            },
        },
        process.env.JWT_SECRET
        )
        const {password, ...safeUser} = newUser.toObject();
        res.status(200).json({status: true, message: "User created successfully", user: safeUser, token});
    }else{
        res.status(409);
        throw new Error("User creation failed");
    }
})

exports.currentUser = asyncHandler( async(req, res) => {
    if(!req.user){
        res.status(401);
        next(new Error("User is not Authorized"));
    }else{
        res.status(200).json(req.user);
    }
});