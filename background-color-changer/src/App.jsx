import { useState } from 'react'

function App() {
  const [color, setColor] = useState("white")

  return(
    
    <div className="w-full h-screen duration-200"
    style = {{backgroundColor:color}}
    > 
      <h1 className="text-2xl font-bold text-black text-center pt-10">
        Click any button to change color
      </h1>
      <div className='fixed flex flex-wrap justify-center bottom-48 inset-x-0 px-2'>

        <div className='flex flex-wrap justify-center gap-3 shadow-xl bg-white px-3 py-2 rounded-full'>
          <button 
          onClick={()=> setColor("red")}
          className="bg-red-500 outline-none text-white px-4 py-2 rounded-full text-white shadow-lg">Red</button>

          <button 
          onClick={()=> setColor("green")}
          className="bg-green-500 outline-none text-white px-4 py-2 rounded-full  shadow-lg">Green</button>

          <button 
          onClick={()=> setColor("blue")}
          className="bg-blue-500 outline-none text-white px-4 py-2 rounded-full  shadow-lg">Blue</button>

          <button 
          onClick={()=> setColor("pink")}
          className="bg-pink-500 outline-none text-white px-4 py-2 rounded-full  shadow-lg">pink</button>

          <button 
          onClick={()=> setColor("yellow")}
          className="bg-yellow-500 outline-none text-white px-4 py-2 rounded-full  shadow-lg">yellow</button>

          <button 
          onClick={()=> setColor("orange")}
          className="bg-orange-500 outline-none text-white px-4 py-2 rounded-full  shadow-lg">orange</button>

          <button 
          onClick={()=> setColor("violet")}
          className="bg-violet-500 outline-none text-white px-4 py-2 rounded-full  shadow-lg">violet</button>

          <button 
          onClick={()=> setColor("purple")}
          className="bg-purple-500 outline-none text-white px-4 py-2 rounded-full shadow-lg">purple</button>
        </div>
      </div>
    </div>
  )
}

export default App
