import React, { useState } from 'react'
import UnderWeight from './assets/UnderWeight.png'
import Normal from './assets/Normal.png'
import OverWeight from './assets/OverWeight.png'
import logo from './assets/logo.png'
const Result = ({data})=> {
  const {imgs , value ,cato} = data;
 

  return(
    <>
    <div className='foot'>
      <div className='result'>
        <h2>ResultCard</h2>
      </div>
      <div>
        <img className='image' src={imgs}></img>
        <h3> BMI:{value}</h3>
        <h3>Category:{cato}</h3>
      </div>
    </div></>
  )
  
  
}





function App() {
   const[heights,setHeights] = useState('');
  const[weights,setWeights] = useState('');
  const[imgs,setImage] = useState(logo);
  const[value,setValue] = useState(0);
  const[cato,setCato] = useState("Normal");
  ;
 
  const search = ()  =>{
    const heightes = heights/100;
  const value = (weights/(heightes*heightes))
  setValue(value);

  let cat = '0';
  let img = logo;

  if(value < 18.4){
    cat = "UNDERWEIGHT"
    img =  UnderWeight;
  }
  else if(value>18.4 && value<25){
    cat = "NORMAL";
    img = Normal;
  }
  else if(value >24.9){
    cat = "OVERWEIGHT"
    img = OverWeight
  }
  else{
    cat = "invaild information"
    img = logo;
  }

  setImage(img);
  setCato(cat);}
 
  return (

    <div className='containter'>
      
      <div className = 'input-containter'>
        <h1>BMI Calculator</h1>
      </div>
      <div className='header'>
        <div className='inputform'>
          <div className='head'>
          <h2>InputForm</h2></div>
        
          <h3>Weight(kg)</h3>

          <input type='number' onChange = {(e)=> setWeights(e.target.value)}  value={weights}></input>
          <h3>Height(cm)</h3>
          <input onChange = {(e)=>setHeights(e.target.value)} value={heights}></input>
          <div className='btn'>
        <button id = 'btns' onClick={search}>Calculate BMI</button></div>
        </div>
        <Result
          data={{ imgs, value, cato }}
        />
        </div>
      

    </div>
  )
}

export default App