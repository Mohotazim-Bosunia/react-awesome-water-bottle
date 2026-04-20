import React, { use, useState } from 'react';
import Bottle from '../Bottle/Bottle';
import'./Bottles.css';

const Bottles = ({promiseBottles}) => {
    const bottles=use(promiseBottles);
    // console.log(bottles);
    
    const [cart, setCart] = useState([]);

    const handleAddToCart=(bottle)=>{
        // console.log('clicked',bottle.name);
        const newCart=[...cart, bottle];
        setCart(newCart);
    }

    return (
        <div>
            <h1>Buy Awesome Water Bottle</h1>
            <h2>Cart Items: {cart.length}</h2>
           <div className='bottles-container'>
             {
                bottles.map(bottle=><Bottle
                     key={bottle.id}
                     bottle={bottle}
                     handleAddToCart={handleAddToCart}
                     ></Bottle>)
            }
           </div>
        </div>
    );
};

export default Bottles;