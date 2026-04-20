import React from 'react';
import './Bottle.css';
const Bottle = ({bottle}) => {
    console.log(bottle);
    const {name,price,img}=bottle;
    return (
        <div>
            <img className='img' src={img} alt="" />
            <h3>Name:{name}</h3>
            <h4>Price:{price}</h4>
        </div>
    );
};

export default Bottle;