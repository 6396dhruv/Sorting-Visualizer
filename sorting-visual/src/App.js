import { useEffect, useState } from 'react';
import './App.css';
import Visualizer from './Component/Visualizer';
import Control from './Component/Control';
import { Bubble } from './Component/Algorithm/Bubble';
function App() {
  const [array, setArray] = useState([]); 
  const [userinput, setUserInput] = useState('')


  useEffect(() =>{
    const userData = userinput.split(',')
    const filterinput = userData.filter(item => !isNaN(item) && Number.isInteger(parseFloat(item)))
    .map(item  => Number(item) <=500 &&Number(item))
    setArray([...filterinput])
  }, [userinput])

  const generatearray = () =>{
    const newarray = Array.from({length: 10}, () =>
      Math.floor(Math.random()*500)
    )
    setArray(newarray);
  }


  const handleSorting = (e) =>{
    const sortingmethod = e.target.value;
    switch(sortingmethod){
      case 'bubbleSort':
        let animationArr = Bubble(array)
        bubbleanimation(animationArr)
        break
      case 'mergeSort':
        animationArr = Merge(array)
        mergeanimation(animationArr)
        break
        
      default:
        break  
    }
  }

  function bubbleanimation(animation){
    const barelement = document.getElementsByClassName('bar')
    for(let i=0; i<animation.length; i++)
    {
      let [baroneind, bartwoind, swap]= animation[i];
      let barone = barelement[baroneind]
      let bartwo = barelement[bartwoind]
      setTimeout(() =>{
        barone.style.backgroundColor = swap? 'red':'yellow';
        barone.style.color = swap? 'white':'black';
        bartwo.style.backgroundColor = swap ? 'red':'yellow';
        bartwo.style.color = swap? 'white': 'black';
        if(swap)
        {
          const swapheight = barone.style.height;
          barone.style.height = bartwo.style.height;
          bartwo.style.height = swapheight
          const content = barone.innerText;
          barone.innerText = bartwo.innerText
          bartwo.innerText = content
        }
        setTimeout(() =>{
          barone.style.backgroundColor = 'blue'
          bartwo.style.backgroundColor = 'blue'
        }, 150)
      }, i*150)
      
    } 
    setTimeout(() =>{
      for(let j=0; j<array.length; j++)
      {
        setTimeout(() =>{
          barelement[j].style.backgroundColor = 'green'
          barelement[j].style.color = 'white'
        }, j*150)
      }
    },animation.length*150)
  }


  return (
    <div className='App'>
    <Control 
    generatearray={generatearray} 
    handleSorting={handleSorting}
    userinput = {userinput}
    setUserInput = {setUserInput}
    />
    <Visualizer array={array} />
    </div>
  )
}

export default App;
