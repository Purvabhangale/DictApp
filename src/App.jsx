import React from 'react'
import "./App.css"
import Navbar from './componenets/Navbar'
import DictionaryPage from './DictionaryPage'


const App = () => {
  return (
    <>
      <Navbar />
      <DictionaryPage/>
      <div className="footer">
        <p>© 2025 SmartWord AI <br /> All rights reserved.</p>
      </div>
    </>
  )
}

export default App








