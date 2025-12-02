import {useState} from "react"
function Brown(){

    const[count,setCount]=useState(30)

    function   handleIncrement (){
       setCount(prevIncrement =>prevIncrement + 1)
       return;
    }
    function handleDecrement(){ 
    setCount (prevDecrement =>prevDecrement - 1)
    return;
    }
    return( 

    <>
    <h1>count:{count}</h1> 
    <button className="text-black-300 border bg-gray-200" onClick={handleIncrement}>increment</button>    
    <button className="text-black-300 border bg-gray-200" onClick={handleDecrement}>decrement</button>
</>
    )
}
export default Brown;

