import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [todo, setToDo] = useState([])
  const [todoTask , setToDoTask] = useState('')
   
  // Getting todos from local storage if present todo , when app is loaded.
  useEffect(()=>{
    const savedTodos = localStorage.getItem('todos')
    if(savedTodos){
      setToDo(JSON.parse(savedTodos))
    }
  },[])
  
  // Setting the todo task in the local storage...
  useEffect(()=>{
    localStorage.setItem('todos', JSON.stringify(todo))
  },[todo])

  function addTodo(){
    if(!todoTask.trim()){
      return alert('please Enter task')
    }
    setToDo([ ...todo ,
      {id : Date.now() , text : todoTask , completed : false}
    ])
    setToDoTask('')
  }

  function deleteTodo(id){
    setToDo(
      todo.filter((task)=>(
        task.id!==id
      ))
    )
  }

  function toggleTodo(id){
    setToDo(
      todo.map((task)=>(
        task.id===id ?
        {...task , completed : !task.completed} :
        task
      ))
    )
  }

console.log('task is',todo)
  return (
    <>
      <h2 className='app-title'>To-Do-App</h2>
      <div className='addBar'>
        <input type="text" 
               value={todoTask}
               placeholder='Todo Task Name....'
               onChange={(e)=>setToDoTask(e.target.value)}
        />
        <button onClick={addTodo}>Add ToDo</button>
      </div>

      <div className='to-do-container'>
          {todo.map((task)=>(
            <div key={task.id} className='task'>
              <p onClick={()=>toggleTodo(task.id)}
                style={{textDecoration : task.completed ? 'line-through' : 'none' ,cursor : 'pointer'}}
                >{task.text}</p>
                {task.completed ? <p>✅Completed</p> : <p>❎Uncompleted</p> }
              <button onClick={()=>deleteTodo(task.id)}>Delete</button>
            </div>
          ))}
      </div>
    </>
  )
}

export default App
