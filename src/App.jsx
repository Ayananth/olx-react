import { Route, Routes } from 'react-router-dom'
import Home from './Components/Pages/Home'
import MyAds from './Components/Pages/MyAds'
import Details from './Components/Details/Details'


const App = () => {
  return (
   <>
   <Routes>
    <Route  path='/' element={<Home/>}/>
    <Route  path='/details' element={<Details/>}/>
    <Route  path='/myads' element={<MyAds/>} />
   </Routes>
   </>
  )
}

export default App
