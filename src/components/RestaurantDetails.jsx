import React from 'react'
import { useParams } from 'react-router-dom'

function RestaurantDetails() {
    const { id } = useParams();
    console.log("Restaurant ID:", id);
    
    return (
      <div className='m-12'>
        <h1 className='text-2xl font-bold'>Restaurant Details</h1>
        <p>Restaurant ID: {id}</p>
      </div>
    )
}

export default RestaurantDetails