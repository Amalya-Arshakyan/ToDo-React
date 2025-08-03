import { useState } from "react"

export const TopInfo =()=>{
    const [date, setDate] = useState(new Date().toDateString());
    const [time, setTime]=useState(new Date().toLocaleTimeString());
    setInterval(() => {
        setTime(new Date().toLocaleTimeString())
    }, 1);
    return(
        <div className="timePart main">
            <h1>{date}</h1>
            <h1>To Do List</h1>
            <h1>{time}</h1>
        </div>
    )
}