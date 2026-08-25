import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'


function App() {

    let [counter, setCounter] = useState(1);

  function AddValue(){
    counter = counter + 1;
    setCounter(counter)
  
  } 
  function RemValue(){
    counter = counter - 1;
    setCounter(counter)
  
  } 
  return (
    <>
      <h1>Simple counting project</h1>
      <h3>Value : {counter}</h3>
      <button onClick={AddValue}>Add Value</button>
      <br/>
      <br/>
      <button onClick={RemValue}>Remove Value</button>
    </>
  )
}

export default App
