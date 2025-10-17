const mongoose = require('mongoose');
const employeeSchema = new mongoose.Schema({
    fullname: 
    { type: String, 
      required: true 
    },
    Email: 
    { 
        type: String, 
        required: true, 
        unique: true 
    },
    password: 
    { 
        type: String, 
        required: true 
    },
    
})  
const EmployeeSchema =  mongoose.model('Employee', employeeSchema);

module.exports = EmployeeSchema;

