import React, { useEffect, useState } from 'react'

const UseEffectBasic = () => {

    const [value, setValue] = useState(0);

    useEffect(()=>{
        console.log("Hello UseEffect");
    },[value]);

    useEffect(()=>{
        console.log('Second effect')
    },[])

  return (
    <div>
        <button onClick={()=>setValue(value+1)}>Count</button>
        {console.log("Hello Render")}
    </div>
  )
}

export default UseEffectBasic