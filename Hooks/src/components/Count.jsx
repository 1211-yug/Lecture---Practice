import { useState } from 'react'

const Count = () => {

    const [count, setcount] = useState({ count1: 0, count2: 10 });

    // const increamentcount = () =>{
    //     return setcount(count + 1);
    // }

    // const decreamentcount = () =>{
    //     return setcount(count - 1);
    // }

    // const reset = () =>{
    //     return setcount(0);
    // }

    return (
        <div className='card'>
            <div className='counter'>

                <div className='count'>{count.count1}</div>
                <div className='counter-actions'>
                    <button className='button decrement' onClick={() => setcount({ ...count, count1: count.count1 - 1 })}>
                        -
                    </button>
                    <button className="button reset" onClick={() => setcount({ ...count, count1: 0 })}>
                        Reset
                    </button>
                    <button className='button increment' onClick={() => setcount({ ...count, count1: count.count1 + 1 })}>
                        +
                    </button>
                </div>
            </div>

            <div className='counter'>

                <div className='count'>{count.count2}</div>
                <div className='counter-actions'>
                    <button className='button decrement' onClick={() => setcount({ ...count, count2: count.count2 - 1 })}>
                        -
                    </button>
                    <button className="button reset" onClick={() => setcount({ ...count, count2: 10 })}>
                        Reset
                    </button>
                    <button className='button increment' onClick={() => setcount({ ...count, count2: count.count2 + 1 })}>
                        +
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Count
