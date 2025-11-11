import React,{useState} from 'react'


const Tasks = ({tasks,deletebtn}) => {

  return (
   <>
      <div >
       {tasks.map((item,index)=>(
        <div key={index} className='listtask'>
          {item}
           <button className='delete' onClick={()=>deletebtn(index)}>Delete</button>
           {/* <button className='edit' onClick={()=>deletebtn(index)}>Edit</button> */}

        </div>
       ))}
     
      </div>
  
      </>
   
  )
}

export default Tasks
