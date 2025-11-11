import React,{useState} from 'react'

const Addlist = ({onAdd}) => {

  const [state,setState]=useState("");
  function handlechange(e){
    setState(e.target.value)
  }

  function addclick(){
     if(state.trim()==="") return;
     onAdd(state)
     setState("")
  }
          
          
        

  return (
   <div className='add'>
      <input type="text" placeholder='Type Task Here' className='inputbox' value={state} onChange={handlechange}/>
      <button className='btn' onClick={addclick}> Add</button>
    </div>
  )
}



export default Addlist
