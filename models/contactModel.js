const mongoose = require('mongoose');

const contactSchema = new mongoose.Schema({
    user_id: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'Auth',
    },
    name: {
        type: String,
        required: [true, 'Please provide your name'],
        trim: true,
        maxlength: [50, 'Name cannot be more than 50 characters']
    },
    email: {
        type: String,
        required: [true, 'Please provide your email'],
        trim: true,
    },
    mobile: {
        type: String,
        required: [true, 'Please provide your mobile number'],
        trim: true,
        maxlength: [15, 'Mobile number cannot be more than 15 characters']
    }
},{
    timestamps: true

})

const Contact = mongoose.model('Contact', contactSchema);
module.exports = Contact;