const mongoose = require('mongoose');


const mongoschema = mongoose.Schema({
    title:{
        type:String,
        required:true,
        trim:true
    },
    description:{
        type:String,
        required:true,
        trim:true
    }
},{
    timeStamp:true
});

module.exports = mongoose.model('Todo',mongoschema);