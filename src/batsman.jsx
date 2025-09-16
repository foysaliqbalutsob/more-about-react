import { useState } from "react"

export default function Batsman() {

    const [runs, setRuns] = useState(0);
    const [countSix, setSix] = useState(0);
    const [countFour, setFour] =useState(0);
    const [countDouble, setDouble] = useState(0)
    



    const handleSingles =() => {
        const updateRun = runs +1;
        setRuns(updateRun)

    }
    const handleSix = () =>{
        const updateRuns = runs +6;
        setRuns(updateRuns);
        const updateSix = countSix +1;
        setSix(updateSix)
    }
    const handleFour =() =>{
        const updateRuns = runs +4;
        setRuns(updateRuns);
        const updateFour = countFour +1;
        setFour(updateFour)
    }

    const handleThrees = () =>{
        const updateRuns= runs + 3
        setRuns(updateRuns)
    }
    const handleTwo = () =>{
        const updateRuns= runs + 2
        setRuns(updateRuns);
        const updateDouble = countDouble + 1;
        setDouble(updateDouble)
    }
    const batStyle ={
        margin:'20px',
        border: "solid ",
        padding: '20px',
        borderRadius:'20px',
        color: 'white',
        background:"blue"
    }
     const handleReset = () => {
    setRuns(0);
    setSix(0);
    setFour(0);
    setDouble(0);
  };


    return(
        <div>
        <h2 style={batStyle}>Player : Sakib Al Hassan</h2>
        <h1>Sixes:{countSix} </h1>
        <h1>Fours:{countFour} </h1>
        <h1>Doubles:{countDouble} </h1>
        <h1>Sixes:{countSix} </h1>
        <h1>Sixes:{countSix} </h1>
        <h1>Sixes:{countSix} </h1>
        <h2>Score: {runs} </h2>
        
        {runs >= 50 && runs < 100 && <h3>🎉 You scored a Fifty!</h3>}
      {runs >= 100 && <h3>🏆 You scored a Century!</h3>}
        <button onClick={handleSingles}>Single</button>
        <button onClick={handleTwo} >Two</button>
        <button onClick={handleThrees} >Three</button>
        <button onClick={handleFour} >Four</button>
        <button onClick={handleSix} >Six</button>
        <button onClick={handleReset} style={{ marginLeft: "10px", background: "red", color: "white" }}>Out</button>

        </div>
    )
}