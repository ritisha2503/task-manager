import {Link} from "react-router-dom"

function Navbar() {
    return (
    <div className="bg-blue-950 text-white px-4 py-2 flex justify-between items-center">
        <h1 className="text-2xl font-bold">Task Manager</h1>
        <div className='flex gap-5 mx-4'>
            <Link to="/" className="hover:underline"><p>Home</p></Link>
            <Link to="/about" className="hover:underline"><p>About</p></Link>
        </div>
    </div>
    );
}

export default Navbar;
