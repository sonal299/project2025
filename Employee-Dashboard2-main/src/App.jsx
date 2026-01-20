import { Route, Routes } from 'react-router-dom'
import './App.css'
import Form from './components/Form'
import NavBar from './components/NavBar'
import Employee from './components/Employee'


function App() {


  return (
    <>
    <NavBar/>
    <Routes>
      <Route path='/' element={<Employee/>}/>
      <Route path='Form' element={<Form/>}/>
    </Routes>
    </>
  )
}

export default App
