import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { BrowserRouter, Outlet, Route, Routes } from 'react-router-dom'
import Heading from './components/Heading'
import Home from './pages/Home'
import Products from './pages/Products'
// import { products } from './store/card'

function WithNavbar(){
  return(
    <>
      <Heading/>
      <Outlet />
    </>
  )
}

function App() {
  const [count, setCount] = useState(0)
  // console.log(products)

  return (
    <>
      <BrowserRouter>
      <Routes>
        <Route element={<WithNavbar/>}>
          <Route path='/' element={<Home />} />
          <Route path='/products' element={<Products />} />
        </Route>
      </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
