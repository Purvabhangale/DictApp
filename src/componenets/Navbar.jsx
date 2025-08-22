import React, { useContext } from 'react'
import { Book, History, Bookmark, Moon } from 'lucide-react'
import { ThemeProvider } from "./context/ThemeContext.jsx";


const Navbar = () => {
  const { toggleTheme } = useContext(ThemeContext)

  return (
    <div style={{ padding: "20px", display: "flex", justifyContent: "space-between" }}>
      <div>
        <Book size={40} color='purple' />
        <span style={{ marginLeft: "10px", fontWeight: "bold" }}>SmartWord AI</span>
      </div>
      <div>
        <History size={35} style={{ cursor: "pointer", marginRight: "10px" }} />
        <Bookmark size={35} style={{ cursor: "pointer", marginRight: "10px" }} />
        <Moon size={35} onClick={toggleTheme} style={{ cursor: "pointer" }} />
      </div>
    </div>
  )
}

export default Navbar

