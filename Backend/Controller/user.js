const User=require('../Model/user');
const bcrypt=require('bcrypt');
const jwt=require('jsonwebtoken');

async function userSingup(req,res) {
     
      const {Name,Email,Password}=req.body;
      if(!Email || !Password){
        return res.status(400).json({error:'All Field Reaqured'})
      }
      const user= await User.findOne({Email})
      if(user){
        return res.json({error:"User Alrady Exist "})
      }
      const haspass= await bcrypt.hash(Password,10)
      const newUser= await User.create({
        Name,Email,Password:haspass
      })
      let token =jwt.sign({Email,id:newUser._id},process.env.SEKRET_KET)
      return res.status(200).json({token,newUser})
}
 async function userlogin(req,res) {
   
  const {Email,Password}=req.body
  if(!Email|| !Password) {
    return res.status(404).json({error:"All Fields Are Require"})
  } 
    const user= await User.findOne({Email})
    if(user && await bcrypt.compare(Password,user.Password)){
      let token =jwt.sign({Email,id:user._id},process.env.SEKRET_KET)
      return res.status(200).json({token,user})
    }
    else{
      return res.status(401).json({error:"User Not Found"})
    }
 }
 async function getUser(req,res) {
     const user= await User.findById(req.params.id)
    if(!user){
      return res.status(404).json({error:"User not found"})
    }
    return res.json(user.Name,user.Email)
 
 }

 module.exports={userSingup,userlogin,getUser,};