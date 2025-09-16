import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css';
import Counter from  './counter';
import Batsman from './batsman';

function App() {
  // const [count, setCount] = useState(0)

  function handleClick(){
    alert('click');
  }
const  handleClick3 = () =>{
     alert('clicked 3') 
  } 


const handleAdd5 = (num) => {
  const newNum = num + 5;
  alert(newNum)
};








  return (
    <>
      {/* <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div> */}
      {/* <h1>Vite + React</h1> */}
      {/* <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div> */}
      {/* <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p> */}





      <h1>Vite + React</h1>
      <button onClick={handleClick} >
        click me1
      </button>
      <button onClick={function handle(){alert('clicked2')}} >
        click me2
      </button>
      <button onClick={handleClick3} >
        click me3
      </button>
      <button onClick={()=>alert("its array function")} >
        click me 4
      </button>
      <button onClick={() =>handleAdd5(7)} >
        click add  5
      </button>
      <Counter></Counter>
      <Batsman></Batsman>









    </>
  )
}

export default App
