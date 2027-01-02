import { useState, useEffect, useRef } from 'react'
import './App.css'
import TimerWidget from './components/TimerWidget.jsx'

// Constants for solve penalties
const PENALTY_PLUS_TWO = 1;
const PENALTY_DNF = -1;

// NOTE: Backend requires solves to have an end_idx, keep track of end index of ao5,12,100
//  -->  Indices for best solves will be saved and will request one, 5, 12, 100, all solves
function App() {

  const [solves, setSolves] = useState([]);

  const [count, setCount] = useState(0)
  const [bestTimeIndex, setBestTimeIndex] = useState(null);
  const [bestAo5Index, setBestAo5Index] = useState(null);
  const [bestAo12Index, setBestAo12Index] = useState(null);
  const [bestAo100Index, setBestAo100Index] = useState(null);


  // Function to add solve to list of solves and db
  const addSolve = (time) => {
    setSolves((prev) => [...prev, {"scramble": "D' F2 U", "time": time, "penalty": 0}]);
  }

  

  return <TimerWidget onTimerStopped={addSolve}/>;
}

export default App
