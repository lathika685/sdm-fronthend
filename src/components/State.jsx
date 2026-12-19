import React from 'react'
import {useState,useEffect} from 'react'

export default function State() {
   // const [state,setState]=useState(initialvalue)
   const [text,setText]=useState("MERN")
   const [num,setNum]=useState(0)
   const add=()=>{
    setNum(num+1)
   }
   const sub=()=>{
    setNum(num-1)
   }
   const [isDark,setIsDark]=useState(false)
   //useEffect(function,[dependency array])
   useEffect(()=>{
console.log("hello this is useEffect")
   },[num,isDark])
   

  return (
    <div style={{backgroundColor:isDark?"black":"white"}}>
        <p>{text}</p>
        <button onClick={()=>setText("Rolls Royce")}>change text </button>
        <br/>
        <button onClick={add}>+</button>
        <p>{num}</p>
        <button onClick={sub }>-</button>
        <br/>
        <button onClick={()=>setIsDark(!isDark)}>toggle</button>

        </div>
  )
}









