import React, { use } from 'react';
import Bottle from '../Bottle/Bottle';
import'./Bottles.css';

const Bottles = ({promiseBottles}) => {
    const bottles=use(promiseBottles);
    // console.log(bottles);
    
    return (
        <div>
            <h1>Buy Awesome Water Bottle</h1>
           <div className='bottles-container'>
             {
                bottles.map(bottle=><Bottle
                     bottle={bottle}
                     
                     ></Bottle>)
            }
           </div>
        </div>
    );
};

export default Bottles;