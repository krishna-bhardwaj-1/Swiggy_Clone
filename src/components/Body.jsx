import React, { useEffect, useState } from 'react'
import RestaurantCard from './RestaurantCard'
import Apicalling from './Apicalling'
import Search from './Search'
import MindCard from './Mindcard'

function Body() {
  const { allRestaurants, mindData,outletData} = Apicalling();
  const [allRestData, setAllRestData] = useState(allRestaurants);

  const [isClicked1, setIsClicked1] = useState(false)
  const [isClicked2, setIsClicked2] = useState(false)

  useEffect(() => {
    if (allRestaurants && allRestaurants.length) {
      setAllRestData(allRestaurants)
    }
  }, [allRestaurants])

  function handleTopRest(allRestaurants) {
    setAllRestData(allRestaurants.filter((rest) => rest.info.avgRating > 4.2))
    setIsClicked1(true)
    setIsClicked2(false)
  }

  function handleReset(allRestaurants) {
    setAllRestData(allRestaurants)
    setIsClicked1(false)
    setIsClicked2(true)
  }

  return (
    <div className='m-12'>
      <div>
        <h1 className='text-xl font-bold'>What's on your mind?</h1>
        <div className='flex overflow-x-auto scrollbar-hide gap-4 pb-4'>
          {mindData && mindData.map((item, index) => (
            <MindCard key={item.id || index} item={item} />
          ))}
        </div>
      </div>
      <h1 className='text-2xl font-bold mt-8'>Restaurants with online food delivery in Mathura</h1>
      <button onClick={() => handleTopRest(allRestaurants)} className={isClicked1 ? 'bg-amber-200 border rounded-3xl m-2 p-2 text-xl' : 'border rounded-3xl m-2 p-2 text-xl'}>Rating 4.2+</button>
      <button onClick={() => handleReset(allRestaurants)} className={isClicked2 ? 'bg-amber-200 border rounded-3xl m-2 p-2 text-xl' : 'border rounded-3xl m-2 p-2 text-xl'}>Reset</button>
      <div>
        <Search allRestaurants={allRestaurants} setAllRestData={setAllRestData} />
      </div>
      <div className='flex flex-wrap w-10/12 m-auto'>
        {
          allRestData.map((restaurant, index) => {
            return (
              <RestaurantCard key={restaurant.info.id || index} restaurant={restaurant}/>
            )
          })
        }
      </div>
    </div>
  )
}

export default Body