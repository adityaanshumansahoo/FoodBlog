import React from 'react'
import Home from './Pages/Home'
import Myrecipes from './Pages/Myrecipes';
import Favoriterecipes from './Pages/Favoriterecipes';
import {createBrowserRouter,RouterProvider} from "react-router-dom";
import MainNavigation from './assets/MainNavigation';
import axious from 'axios';
import AddfoodRecipes from './Pages/AddfoodRecipes';

const getallrecipi=async()=>{
  let allrecipe=[]
  await axious.get('http://localhost:8000/recipes')
  .then((res)=> allrecipe=res.data)

  return allrecipe
}

const router=createBrowserRouter([
  {path:'/',element:<MainNavigation></MainNavigation>,children:[
  {path:'/',element:<Home></Home>,loader:getallrecipi},
  {path:'/myrecipe',element:<Myrecipes/>},
  {path:'/favoriterecipe',element:<Favoriterecipes/>},
  {path:'/addfoodrecipes',element:<AddfoodRecipes/>},
  ]}
  
])
const App = () => {
  return (
    <div>
      <RouterProvider router={router}></RouterProvider>
    </div>
  )
}

export default App
