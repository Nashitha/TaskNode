import React from 'react'

export default function TaskList({tasks, updateTask, deleteTask}) {
  const toggleComplete = (index) => {
    const updatedTask = {...tasks[index], completed: !tasks[index].completed};
    updateTask(updatedTask, index);
  }
  return (
    <ul className='task-list'>
      {tasks.map((task, index) => (
        <li key={index} className={task.completed ? "completed" : ""}>
          <div>
            <span>{TaskList.text}
             <small>({task.priority} , {task.category}, {task.time})</small>
            </span>
          </div>
          <div>
            <button onClick={() => toggleComplete(index)}>
              {task.completed ? "Undo" : "Complete"}</button>
            <button  onClick={() => deleteTask(index)}>Delete</button>
          </div>
          </li>
      ))}
    </ul>
  )
}

