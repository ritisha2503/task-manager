import {useState} from 'react';

function AddTask({tasks, setTasks}) {

    const [msg, setMsg] = useState("");

    function handleAddTask(){
        const newTask = {
            id: Date.now(), //sec min hour day month year
            title: msg,
            done: false
        };

        const newTasks = [...tasks, newTask];

        setTasks(newTasks);
        setMsg("");
    }

    return (
    <div className="flex justify-center my-4 gap-3">
        <input
            value = {msg}
            onChange = {(e) => setMsg(e.target.value)}
            className="w-[60%] border-2 bg-white border-blue-800 focus:border-blue-900 px-2 py-1 rounded-lg outline-none" 
            type="text"
            placeholder="Add a new task"
        />
        <button onClick={handleAddTask} className="bg-blue-800 hover:bg-blue-900 text-white px-2 py-1 rounded-lg cursor-pointer active:scale-95">
            Add
        </button>
    </div>
    );
}

export default AddTask;
