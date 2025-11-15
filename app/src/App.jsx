import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './components/layout/Header'
import { Link } from 'react-router-dom'

function App() {
  
  return (
    <>
      
      <h1>ketan</h1>
      
      <Header/>


      <BrowserRouter>
     <Router>
        <Routes>
          <Link to="/"Home></Link>
        


        </Routes>
     </Router>
     </BrowserRouter>

    </>
  )
}

export default App
