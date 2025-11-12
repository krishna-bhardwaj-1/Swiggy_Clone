import React, { useEffect, useState } from 'react'
import axios from 'axios';

function Apicalling() {
    const [allRestaurants, setAllRestaurants] = useState([])
    const [mindData, setMindData] = useState([])
    const [outletData, setOutletData] = useState([])

    useEffect(() => {
        const API = 'https://www.swiggy.com/dapi/restaurants/list/v5?lat=27.6048577&lng=77.5970353&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING'
        async function calling(){
            let resp = await axios.get(API)
            console.log("Full API Response:", resp.data);

            const restaurants = resp.data.data.cards[1].card.card.gridElements.infoWithStyle.restaurants;
            const mind = resp.data.data.cards[0].card.card.imageGridCards.info;
            const outlet = resp.data.data.cards[2].card.card.info;
            
            setAllRestaurants(restaurants);
            setMindData(mind);
            setOutletData(outlet);
            
            console.log("Outlet Data:", outlet);
        }
        calling();
    }, [])

    return { allRestaurants, mindData, outletData };
}

export default Apicalling