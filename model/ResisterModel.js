const mongoose = require('mongoose');

const ResisterSchema = new mongoose.Schema({    
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
          // prevents duplicate emails
    },
    password: {
        type: String,
        required: true
    }
});


const RegisterM = mongoose.model('Register', ResisterSchema);
module.exports = RegisterM;