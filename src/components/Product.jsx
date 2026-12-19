import React from 'react';
import Card from './Card';
import Image from '../assets/image.png';
import { useNavigate } from 'react-router-dom';


export default function Product() {
  const nav=useNavigate();
  return (
    
 <> 
  <div style={{display:"flex",gap:"10px"}}>
     <button onClick={()=>nav("/sdm")}>About</button>
      <button onClick={()=>nav ("/")}>Home</button>
 <Card image={Image} name={"bottle"} price={"500"}/>
    <Card image={Image} name={"juice"} price={"200"}/>
    <Card image={Image} name={"fruits"} price={"600"}/>
    <Card image={Image} name={"flower"} price={"700"}/>

    </div>
    


    </>
  )
}
