import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { clearCart } from '../utils/cartSlice';

const Cart = () => {

    const cartItems = useSelector((store) => store.cart.items);
    const dispatch = useDispatch()
    
    function clearCartt() {
        dispatch(clearCart())
    }

    return (
        <div className='min-h-screen'>
            <h1 className='text-center font-bold text-3xl m-4 p-4'>WELCOME TO MY CART</h1>
            
            {cartItems.length > 0 ? (
                <>
                    <div className='flex justify-center'>   
                        <button 
                            onClick={clearCartt} 
                            className='m-auto rounded p-2 px-4 border bg-red-500 text-white hover:bg-red-600'
                        >
                            CLEAR MY CART
                        </button>
                    </div>
                    
                    <div className='mt-6'>
                        {cartItems.map((foodItem, index) => {
                            return (
                                <div key={foodItem.card.info.id || index} className="flex w-3/4 mx-auto mb-10 border-b-4 p-4">
                                    <div className="flex flex-col w-3/4">
                                        <h1 className='font-bold text-xl'>{foodItem.card.info.name}</h1>
                                        <h1 className='text-lg text-green-600 font-semibold'>₹{foodItem.card.info.price / 100}</h1>
                                        <h1 className='text-gray-600'>{foodItem.card.info.category}</h1>
                                    </div>
                                    <img
                                        className="w-52 h-44 rounded-md border shadow-lg border-gray-100 object-cover"
                                        src={`https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_300,h_300,c_fit/${foodItem.card.info.imageId}`}
                                        alt={foodItem.card.info.name}
                                    />
                                </div>
                            );
                        })}
                    </div>
                </>
            ) : (
                <div className='flex flex-col items-center justify-center mt-20'>
                    <img 
                        src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/2xempty_cart_yfxml0" 
                        alt="Empty cart" 
                        className='w-64 h-64'
                    />
                    <h2 className='text-2xl font-semibold text-gray-600 mt-4'>Your cart is empty</h2>
                    <p className='text-gray-500 mt-2'>Add items to get started!</p>
                </div>
            )}
        </div>
    )
}

export default Cart