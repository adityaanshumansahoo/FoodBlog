const express=require('express');
const app=express();
const PORT=8000;
const cors=require('cors')
const dotenv=require('dotenv');
dotenv.config();
//middleWare
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(express.static("publick"))
//imports
const recipesroute=require('./Router/food');
const {connectMongodb}=require('./Connection/mongoose');
const userRouts=require('./Router/user')

//connection
connectMongodb('mongodb://127.0.0.1:27017/Foodrecipes')
.then(()=>console.log('connected '))

app.use('/recipes',recipesroute)
app.use('/',userRouts)
app.listen(PORT,()=>console.log(`your Server is Started at ${PORT}`))