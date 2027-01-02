function Timer({ time }) {

    // Split up into hr, min, sec, ms
    const hours = Math.floor(time / 360000) % 24;
    const mins = Math.floor(time / 60000) % 60;
    const seconds = Math.floor(time / 1000) % 60
    const milliseconds = Math.floor(time % 1000);

    const format = (val) => String(val).padStart(2, '0');
    const formatMs = (val) => String(val).padEnd(3, '0');
    
    // Return actual timer shown on screen
    return (
        <div id="timer-count" className="timer">
            <p>Timer</p>
            <div id="timer-elements" className="timer">
                {format(hours)}:{format(mins)}:{format(seconds)}.{formatMs(milliseconds)}
            </div>
        </div>
    );
}

export default Timer;