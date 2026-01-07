const express=require('express');
const route=express.Router();
const {getRecipes,addRecipe,editRecipe,deleteRecipe,getRecipeFood,upload}=require('../Controller/food')
const veryfyToken=require("../middleware/auth")

route.get('/',getRecipes)//Get all Recipes
route.post('/',upload.single('file'),veryfyToken,addRecipe)
route.get('/:id',getRecipeFood)
route.put('/:id',editRecipe)
route.delete('/:id',deleteRecipe)
module.exports=route;