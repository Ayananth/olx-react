import { Route, Routes } from 'react-router-dom'
import Home from './Components/Pages/Home'
import MyAds from './Components/Pages/MyAds'
import Details from './Components/Details/Details'
import PrivateRoute from './Components/Pages/PrivateRoute'


const App = () => {
  return (
   <>
   <Routes>
    <Route  path='/' element={<Home/>}/>
    <Route  path='/details' element={<Details/>}/>
    <Route  path='/myads' element={
            <PrivateRoute>
              <MyAds />
            </PrivateRoute>
      } />
   </Routes>
   </>
  )
}

export default App
