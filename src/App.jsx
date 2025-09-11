import './App.css'
import Header from './components/header/Header'
import Sidebar from './components/sidebar/Sidebar'

import Dashboard from './components/dashboard/Dashboard'
import { Route, Routes } from 'react-router-dom'
import Products from './components/product/Products'
import Categories from './components/categories/Categories'
import Customers from './components/customers/Customers'
import Inventory from './components/inventory/Inventory'
import Reports from './components/repots/Reports'
import Setting from './components/setting/Setting'
import { useState } from 'react'

function App() {

  const [openSidebar, setOpenSidebar] = useState(false)

  const showSidebar = () => {
    setOpenSidebar(!openSidebar)
  }

  return (
    <div className="flex bg-amber-50 w-[100%] h-[100vh]">  
      <div className={`w-full md:w-[18%] h-[100vh]  md:block ${openSidebar ? 'block' : 'hidden'} md:relative fixed `}>
        <Sidebar showSidebar={showSidebar} />
      </div>
      <div className=' w-full md:w-[82%] overflow-y-auto '>
        <div>
          <Header showSidebar={showSidebar} />
        </div>
        <Routes>
          <Route path='/' element={<Dashboard />} />
          <Route path='/products' element={<Products />} />
          <Route path='/categories' element={<Categories />} />
          <Route path='/customers' element={<Customers />} />
          <Route path='/inventory' element={<Inventory />} />
          <Route path='/reports' element={<Reports />} />
          <Route path='/setting' element={<Setting />} />
        </Routes>
      </div >
    </div>
  )
}

export default App
