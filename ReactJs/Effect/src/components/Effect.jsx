import React from 'react'
import { useEffect, useState } from 'react'

const Effect = () => {
    const [count, setCount] = useState(0);

    useEffect(() => {
        alert("useEffect called...")
    } , [count])

  return (
    <div>
      <button onClick={() => setCount(count+1)}>Increment</button>
      <button>Decrement</button>
    </div>
  )
}

export default Effect
