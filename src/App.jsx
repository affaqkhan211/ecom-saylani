import React from 'react'
import "./App.css"
import { Route, Routes } from 'react-router-dom'
import Ecommerce from './pages/Ecommerce'
import Details from './pages/Details'

const App = () => {
  return (
    <div>
      <Routes>
        <Route path = "/" element = {<Ecommerce/>}/>
        <Route path = "/:id" element = {<Details/>}/>
      </Routes>
    </div>
  )
}

export default App
