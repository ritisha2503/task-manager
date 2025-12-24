import Task from "./Tasks.jsx";

function TaskList({tasks, setTasks}){
    
    const handleCheck = (id_value) => {
        const newTasks = tasks.map(task => task.id == id_value ? {...task, done: !task.done}: task)
        setTasks(newTasks)
    }

    const handleDelete = (id_value) => {
        const newTasks = tasks.filter(task => task.id !== id_value)
        setTasks(newTasks)
    }

    return(
        <div className='flex flex-col-reverse items-center gap-2'>
            {tasks.map(task => <Task key={task.id} task={task} handleDelete={handleDelete} handleCheck={handleCheck} />)}
        </div>
    )
}

export default TaskList;