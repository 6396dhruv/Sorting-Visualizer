
export function Bubble(array){
    const animation= []
    const newwArr = [...array]

    for(let i=0; i<newwArr.length-1; i++)
    {
        for(let j=0; j<newwArr.length-1; j++)
        {
            if(newwArr[j] > newwArr[j+1])
            {
                animation.push([j, j+1, true])
                let temp = newwArr[j]
                newwArr[j] = newwArr[j+1]
                newwArr[j+1] = temp
            }else{
                animation.push([j, j+1, false]);
            }
        }
        

        

    }
    return animation
}
