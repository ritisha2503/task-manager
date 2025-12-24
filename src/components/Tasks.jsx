function Task({task, handleDelete,handleCheck}) {
    return(
        <div onClick={() => handleCheck(task.id)} className='hover:scale-[101%] cursor-pointer bg-white w-[60%] flex justify-between px-4 py-2 rounded-lg border border-blue-800 items-center'>
            <div className='flex gap-2 items-center'>
                <input checked={task.done} className="accent-blue-800 cursor-pointer" type="checkbox" />
                <span className={`${task.done ? "line-through" : ""}`}>{task.title}</span>
            </div>
            <button onClick={(e) => {e.stopPropagation(); handleDelete(task.id)}} className="bg-red-400 hover:bg-red-500 active:scale-95 cursor-pointer px-2 py-1 rounded-lg text-white">
                Delete
            </button>
        </div>
    )
}

export default Task;