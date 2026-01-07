const express=require('express');
const route=express.Router();
const {userSingup,userlogin,getUser}=require('../Controller/user')

route.post('/singup',userSingup);
route.post('/login',userlogin);
route.get('/:id',getUser)

module.exports=route;