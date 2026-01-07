const mongoose=require('mongoose');

const FoodrecipesSchema=new mongoose.Schema({
    title:{
        type:String,
        required:true,
    },
    ingradients:{
        type:String,
        required:true,
    },
    instructions:{
        type:String,
        required:true,
    },
    time:{
        type:String,
        
    },
    coverimage:{
        type:String,
    },


},{timestamps:true})

module.exports=mongoose.model('Foodrecipes',FoodrecipesSchema);