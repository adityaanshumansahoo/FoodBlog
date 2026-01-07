const mongoose=require('mongoose');

const userSchema=new mongoose.Schema({
    Name:{
        type:String,
    },
    Email:{
        require:true,
        type:String,
        unique:true,
    },
    Password:{
        require:true,
        type:String,
    }
},{timestamps:true})

module.exports=mongoose.model('User',userSchema);