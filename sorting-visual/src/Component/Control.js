import React from 'react'
import './Visualizer.css'
const Control = ({generatearray, handleSorting, userinput, setUserInput}) => {
  return (
    <div className='control'>
      <div className='input'>
        <input type='text' value={userinput} onChange={(e) => setUserInput(e.target.value)} className='numeric-input'
         placeholder='Enter your array between 1-500'></input>
        <div className='info'>
          <i className='info-icon'>i</i>
          <span className='text'>Provide your array with comma seperated integer.</span>
        </div>
      </div>
        <button className='btn' onClick={generatearray}>Generate New Array</button>
        <select className='dropdown' onChange={handleSorting}>
          <option value=''>Select Sorting Method</option>
          <option value='bubbleSort'>Bubble Sort</option>
          <option value='insertionSort'>Insertion Sort</option>
        </select>
    </div>
  )
}

export default Control
