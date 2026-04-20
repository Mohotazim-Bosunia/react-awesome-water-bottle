import React from 'react';
import './Bottle.css';
const Bottle = ({bottle, handleAddToCart}) => {
    //console.log(bottle);
    const {name,price,img,stock,ratings}=bottle;
    return (
        <div className='bottle-card'>
            <img className='img' src={img} alt="" />
            <h3>Name:{name}</h3>
            <h4>Price:${price}</h4>
            <div className='flex-container'>
                <p>Remaining:{stock}</p>
                <p> Ratings:{ratings}</p> 
            </div>
            <button onClick={()=>handleAddToCart(bottle)}>Add Cart</button>  
        </div>
    );
};

export default Bottle;