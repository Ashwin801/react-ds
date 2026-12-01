import './App.css'
import Games from './pages/Games';
import Home from './pages/Home';
import Login from './pages/Login';
import MovieDetails from './pages/MovieDetails';
import Movies from './pages/Movies';
import Playlist from './pages/Playlist';
import Search from './pages/Search';
import Trending from './pages/Trending';
import TvShows from './pages/TvShows';
import { BrowserRouter,Routes,Route } from 'react-router-dom';
import Signup from './pages/Signup'


function App() {
  

  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Home/>}></Route>
      <Route path='/login' element={<Login/>}></Route>
      <Route path='/signup' element={<Signup/>}></Route>
      <Route path='/home' element={<Home/>}></Route>
      <Route path='/movies' element={<Movies/>}></Route>
      <Route path='/movies/:id' element={<MovieDetails/>}></Route>
      <Route path='/search' element={<Search/>}></Route>
      <Route path='/tvshows' element={<TvShows/>}></Route>
      <Route path='/trending' element={<Trending/>}></Route>
      <Route path='/playlist' element={<Playlist/>}></Route>
      <Route path='/games' element={<Games/>}></Route>
      
    </Routes>
    </BrowserRouter>

    </>
  )
}

export default App
