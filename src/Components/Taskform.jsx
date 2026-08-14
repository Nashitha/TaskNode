import React, { useState } from 'react' 

export default function Taskform({addTask}) {
  const[task, setTask] = useState('');
  const[priority, setPriority] = useState('medium');
  const[category, setCategory] = useState('general');
  const[time, setTime] = useState('morning');
  const handlesubmit = (e) => {
    e.preventDefault();
    addTask({text: task, priority, category, time, completed: false});
    //Reset
    setTask('');
    setPriority('medium');
    setCategory('general');
    setTime('morning')
  }
  return (
    <form  onSubmit={handlesubmit} className='task-form'>
      <div id='inp'>
        <input type="text" placeholder="Enter the task" onChange={(e) => setTask(e.target.value)} value={task}/>
        <button type="submit">Add Task</button>
        {/* <h2> {task} {priority} {category}</h2> */}
      </div>
      
      <div id='btns'>
        <select value={priority} onChange={(e) => setPriority(e.target.value)}>
          <option value="high">high</option>
          <option vale="medium">medium</option>
          <option value="low">low</option>
        </select>
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="general">General</option>
          <option vale="work">Work</option>
          <option value="personal">Personal</option>
        </select>
         <select value={time} onChange={(e) => setTime(e.target.value)}>
          <option value="morning">Morning</option>
          <option value="afternoon">Afternoon</option>
          <option value="evening">Evening</option>
        </select>
      </div>
    </form>
  )
}
