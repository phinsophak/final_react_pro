import React, { useEffect, useState } from 'react'

function Computers() {
    const [pc, setPc] = useState([])

    useEffect(()=>{
        const fetching = async () => {
            const response = await fetch('http://localhost:3000/computers')
            const data = await response.json()
            setPc(data)
        }
        fetching();
    },[])
    console.log(pc);
    
  return (
    <div>
        
    </div>
  )
}

export default Computers