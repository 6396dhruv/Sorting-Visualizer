import React from 'react'
import './Visualizer.css'
const Visualizer = ({array}) => {
  return (
    <div className='container'>
      {array.map((item, index) =>(
          <div key={index} className='bar' style={{height: `${item}px`}}>{item}</div>
      ))}

    </div>
  )
}

export default Visualizer
