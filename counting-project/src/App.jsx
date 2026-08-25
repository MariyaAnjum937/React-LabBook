import { useState } from 'react'
import './App.css'


function App(){
  let [counter, setCounter] = useState(0)
    const AddVal = ()=>{
      setCounter(counter+1)
    }
    const RemVal = ()=>{
      if(counter>0){
        setCounter(counter-1)
      }
      
    }
    return(
      <>
      <h1>Simple Counting Logic webPage</h1>
      <h2>Counter : {counter} </h2>
      <button onClick={AddVal}>ADD</button>
      <button onClick={RemVal}>Remove</button>
      </>
    )
    
}

export default App




