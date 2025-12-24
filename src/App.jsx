import { useState } from "react";
import Navbar from "./components/Navbar.jsx";
import AddTask from "./components/AddTask.jsx";
import TaskList from "./components/TaskList.jsx";
import {Routes, Route} from 'react-router-dom';
import About from "./components/About.jsx";

function App() {
  const [tasks, setTasks] = useState([]);
  
  return (
    <div className='bg-gray-100 min-h-dvh'>
      <Navbar />

      <Routes>
        <Route path="/" element ={
          <div>
            <AddTask tasks={tasks} setTasks={setTasks} />
            <TaskList tasks={tasks} setTasks={setTasks} />
          </div>
        }/>
        <Route path="/about" element={<About/>}/>
      </Routes>
      
    </div>
  );
}

export default App;
