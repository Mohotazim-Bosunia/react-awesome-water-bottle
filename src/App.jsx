
import { Suspense } from 'react'
import './App.css'
import Bottles from './Components/Bottles/Bottles';

function App() {
      const fetchBottles= async()=>{
        const res=await fetch('bottle.json');
        return res.json();
      }

      const promiseBottles=fetchBottles();

  return (
    <>
      <Suspense fallback={<p>Loading for bottles info...</p>}>
       <Bottles promiseBottles={promiseBottles} ></Bottles>
      </Suspense>
     
    </>
  )
}

export default App
