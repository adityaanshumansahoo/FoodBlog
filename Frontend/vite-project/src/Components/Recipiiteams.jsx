import React from 'react'
import { useLoaderData } from 'react-router-dom'
import { CiStopwatch } from "react-icons/ci";
import { FaRegHeart } from "react-icons/fa";
const Recipiiteams = () => {
    const allrecipes=useLoaderData();
    console.log(allrecipes);
    
  return (
    <div>
      <div className='card-container'>
            {
                allrecipes?.map((item,index)=>{
                    return (
                        <div className='card' key={index}>
                            <img src={`http://localhost:8000/images/${item.coverimage}`} height='120px' width='100px' />
                            <div className='card-body'>
                                <div className='title'>
                                    {item.title}
                                </div>
                                <div className='icon'>
                                    <div>
                                        <CiStopwatch />
                                        {item.time}
                                    </div>
                                    <FaRegHeart />
                                </div>
                            </div>
                        </div>
                    )
                }) 
            }
      </div>
    </div>
  )
}

export default Recipiiteams
