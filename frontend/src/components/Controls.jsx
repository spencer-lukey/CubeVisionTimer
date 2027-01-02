function Controls({ isRunning, onStart, onStop, onReset }) {

    return (
        <div id="timer-controls" className="timer">
            {!isRunning ? <button onClick={onStart}>Start</button> : <button onClick={onStop}>Stop</button>}
        </div>
    );
}

export default Controls;