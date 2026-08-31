// import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './Home'
import About from './About'
import Contact from './Contact'
import Navbar from './Navbar'

export default function App() {
  return (
    <div>
      <h1>Welcome to React Routing</h1>
      <Navbar />
      <Routes>
          <Route path='/home' element={<Home />}></Route>
          <Route path='/about' element={<About />}></Route>
          <Route path='/contact' element={<Contact />}></Route>
      </Routes>
    </div>
  )
}
