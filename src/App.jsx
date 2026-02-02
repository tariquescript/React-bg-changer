import { useState } from 'react'



function App() {
  const [color, setColor] = useState("olive")

  return (
    <div className='w-full h-screen duration-200' style={{backgroundColor:color}}>
       <div className='fixed bottom-10 inset-x-0 flex flex-wrap justify-center'>
          <div className='bg-amber-50 text-black flex flex-wrap justify-center py-2 px-4 rounded-full gap-9'>
            <button onClick={ () => {setColor("red") } } className='px-5 py-2 rounded-full cursor-pointer'  style={{backgroundColor:"red"}} >Red</button>
            <button onClick={ () => {setColor("blue") } } className='px-5 py-2 rounded-full cursor-pointer' style={{backgroundColor:"blue"}} >Blue</button>
            <button onClick={ () => {setColor("orange") } } className='px-5 py-2 rounded-full cursor-pointer' style={{backgroundColor:"orange"}} >Orange</button>
            <button onClick={ () => {setColor("purple") } } className='px-5 py-2 rounded-full cursor-pointer' style={{backgroundColor:"purple"}} >Purple</button>
            <button onClick={ () => {setColor("green") } } className='px-5 py-2 rounded-full cursor-pointer' style={{backgroundColor:"green"}} >Green</button>
            <button onClick={ () => {setColor("pink") } } className='px-5 py-2 rounded-full cursor-pointer' style={{backgroundColor:"pink"}} >Pink</button>
            <button onClick={ () => {setColor("yellow") } } className='px-5 py-2 rounded-full cursor-pointer' style={{backgroundColor:"yellow"}} >Yellow</button>
          </div>

      </div>
    </div>
     
     
  )
}

export default App
