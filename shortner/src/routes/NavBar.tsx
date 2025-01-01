import { Link, useNavigate } from "react-router-dom";

export default function(){
    const navigate = useNavigate();
    return (
        <header className="bg-blue-500 text-white p-4">
        <nav className="container mx-auto flex justify-between items-center">
          <h1 className="text-xl font-bold cursor-pointer" onClick={()=>{
            navigate("/");
          }}>URL Shortener</h1>
          <ul className="flex space-x-4">
            <li>
              <Link to="/" className="hover:underline">Home</Link>
            </li>
            <li>
              <Link to="/about" className="hover:underline">About</Link>
            </li>
            <li>
              <Link to="/contact" className="hover:underline">Contact</Link>
            </li>
          </ul>
        </nav>
      </header>
    )
}