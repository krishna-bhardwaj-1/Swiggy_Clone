import React from 'react'

function Mindcard({ item }) {
  const imageUrl = `https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_288,h_360/${item.imageId}`
  
  return (
    <div className='cursor-pointer'>
      <div className='m-2 w-36'>
        <img 
          className='w-full h-auto rounded-lg' 
          src={imageUrl} 
          alt={item.action?.text || 'Food item'}
        />
      </div>
    </div>
  )
}

export default Mindcard