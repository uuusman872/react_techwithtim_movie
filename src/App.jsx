import "./css/App.css"
import { NavBar } from './components/NavBar'
import { Favourite } from './pages/Favorites'
import { Home } from './pages/Home'
import { Routes, Route } from 'react-router-dom'
import { MovieProvider } from "./contexts/MovieContext"


function App({ movie }) {
  return (
    <MovieProvider>
      <NavBar />
      <main className='main-content'>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/favourites' element={<Favourite />} />
        </Routes>
      </main>
    </MovieProvider>
  )
}



export default App
