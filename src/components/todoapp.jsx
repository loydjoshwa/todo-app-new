import React, { useState } from 'react'
import "./todoapp.css"
import Header from "./header.jsx"
import Addlist from "./addtask.jsx"
import Tasks from "./tasks.jsx"

const Todoapp = () => {

  const [tasks, setTasks]=useState([]);

  const addTask = (task)=>{
    setTasks([...tasks,task])
  }

  function deletebtn(index){
    setTasks(tasks.filter((_,i) => i!==index))
  }





  return (

    <div className='container'>

      < Header /> 
      <Addlist onAdd={addTask}/>
      <Tasks tasks={tasks} deletebtn={deletebtn}/>
    </div>
  )
}

export default Todoapp
