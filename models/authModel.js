// Authentication schema 

const mongoose = require('mongoose');

const authSchema = new mongoose.Schema({
    name: {
        type: String,
        trim: true,
    },
    email: {
        type: String,
        trim: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    username: {
        type: String,
        unique: true,
        trim: true,
        toLowerCase: true,
    }
},{
    timestamps: true
})

const Auth = mongoose.model('Auth', authSchema);

module.exports = Auth;