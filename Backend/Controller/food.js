 const Recipes=require('../Model/recipes')
 const multer  = require('multer')

 const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, './publick/images')
  },
  filename: function (req, file, cb) {
    const filename = Date.now() + '-' + file.fieldname
    cb(null,filename )
  }
})


const upload = multer({ storage: storage })

 async function getRecipes(req,res) {
   
   const Foods=await Recipes.find() 

    return res.json(Foods);
 }
 async function editRecipe(req,res) {

         const editFood= await Recipes.findByIdAndUpdate(req.params.id)

    return res.json({message:'your Foods'})
 }
 async function addRecipe(req,res) {
  console.log(req.user)

    const {title,ingradients,instructions,time}=req.body;
    
    if(!title|| !ingradients || !instructions || !time){
        return res.json({message:"all Fields are required"})
    }
    const newRacipes=await Recipes.create({
        title,ingradients,instructions,time,coverimage:req.file.filename
    })
    

    return res.json(newRacipes)

 }
 async function deleteRecipe(req,res) {
   
   const deleteFood=await Recipes.findByIdAndDelete(req.params.id)

    return res.json({message:'your Foods is delete '})
 }
 async function getRecipeFood(req,res) {
   
   const Food=await Recipes.findById(req.params.id)

   return res.json(Food);
 }

module.exports={
    getRecipes,
    addRecipe,
    editRecipe,
    deleteRecipe,
    getRecipeFood,
    upload,
}