import { useState } from 'react'

const Count = () => {

    const [count, setcount] = useState({count1:0, count2:10});

    // const increamentcount = () =>{
    //     return setcount(count + 1);
    // }

    // const decreamentcount = () =>{
    //     return setcount(count - 1);
    // }

    // const reset = () =>{
    //     return setcount(0);
    // }

    const increamentcount = (key) => {
        setcount(current => ({ ...current, [key]: current[key] + 1 }))
    }

    const decreamentcount = (key) => {
        setcount(current => ({ ...current, [key]: current[key] - 1 }))
    }

    const reset = (key) => {
        setcount(current => ({ ...current, [key]: key === 'count1' ? 0 : 10 }))
    }

    return (
        <div className='card'>
            <div className='counter'>
                {Object.entries(count).map(([key, value], index) => (
                    <div key={key}>
                        <p className='counter-label'>Counter {index + 1}</p>
                        <div className='count'>{value}</div>
                        <div className='counter-actions'>
                            <button className='button decrement' onClick={() => decreamentcount(key)}>
                                -
                            </button>
                            <button className='button reset' onClick={() => reset(key)}>
                                Reset
                            </button>
                            <button className='button increment' onClick={() => increamentcount(key)}>
                                +
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Count
