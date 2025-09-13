import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom"
import SecurityPage from "../pages/SecurityPage";
import NetworkPage from "../pages/NetworkPage";
import LandingPage from "../pages/LandingPage";


export default function Navbar() {
  return (

    <nav className="flex items-center justify-between px-8 py-4 bg-white shadow-sm">
      {/* Logo */}
      <Link to="/"><div className="text-xl font-bold text-gray-900">Osto.one</div></Link>

      {/* Nav Links */}
      <div className="hidden md:flex space-x-8 text-sm text-gray-700">
        <Link to="/network" className="hover:text-blue-600">Network</Link>
        <Link to="/security" className="hover:text-blue-600">Security</Link>
        <Link to="/about" className="hover:text-blue-600">About Us</Link>
      </div>

      {/* Buttons */}
      <div className="flex items-center space-x-4">
        <button className="text-sm text-gray-700 hover:text-blue-600">Log In</button>
        <button className="bg-blue-600 hover:bg-blue-700 text-white text-sm px-4 py-2 rounded">
          Get Started
        </button>
      </div>
    </nav>

  )
}
