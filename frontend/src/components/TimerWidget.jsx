import { useState, useEffect, useRef } from "react";


// Uses setInterval(function, delay, param1, ... , paramN) to change time variable
// Uses 'useRef' to store the value of the time variable without it clearing each render (every 10ms)
function Timer() {

    // Time stored in milliseconds since we want accurate times
    const [milliseconds, setMilliseconds] = useState(0);
    const [isRunning, setIsRunning] = useState(false);
    const startTimeRef = useRef(0);

    // Automatically switch ON or OFF the timer
    useEffect(() => {
        if (!isRunning) return;
        
        // Else: isRunning, set the interval and make sure it clears when isRunning is switched off
        const intervalId = setInterval(updateTimer, 10);
        return () => clearInterval(intervalId);

    }, [isRunning]);


    // Function called by setInterval every 10ms to update the timer object
    const updateTimer = () => {
        setMilliseconds(performance.now() - startTimeRef.current);
    }


    // Function to handle when timer starts
    const handleTimerStart = () => {
        setMilliseconds(0);
        startTimeRef.current = performance.now;
        setIsRunning(true);
    };
    

    // Function to handle when timer is stopped
    const handleTimerStop = () => {
        setIsRunning(false);
    }
    

    // Returned timer with everything
    return;
}


