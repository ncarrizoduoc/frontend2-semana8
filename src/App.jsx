import './App.css'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Inicio from './pages/Inicio'
import Entrenamientos from './pages/Entrenamientos'
import EntrenamientoDetalle from './pages/EntrenamientoDetalle'
import { Routes, Route } from 'react-router'


function App() {

  return (
    <>
      <header>
        <Navbar />
      </header>
      <main className="flex flex-1 flex-col">
        <Routes>
          <Route path='/' element={<Inicio />}/>
          <Route path='/entrenamientos' element={<Entrenamientos />}/>
          <Route path='/entrenamientos/:id' element={<EntrenamientoDetalle />}/>
        </Routes>
      </main>
      
      <Footer />
    </>
  )
}

export default App
