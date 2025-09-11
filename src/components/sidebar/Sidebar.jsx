import React from 'react'
import { BsFillArchiveFill, BsFillGearFill, BsFillGrid3X3GapFill, BsGrid1X2Fill, BsListCheck, BsMenuButtonWideFill, BsPeopleFill } from 'react-icons/bs'
import { Link } from 'react-router-dom'

const Sidebar = ({showSidebar}) => {
  return (
    <div className='bg-green-700/85 md:bg-green-700 h-[100vh] text-white fixed lg:relative shadow-2xl w-full'>
      <div className='w-[100%] flex justify-between p-3'>
        <h2 className='text-2xl'>Read</h2>
        <h2 className='text-2xl text-red-600 font-bold md:hidden cursor-pointer' onClick={showSidebar}>X</h2>
      </div>

      <div className='w-[100%] mt-5'>
        <ul className='w-[100%]'>
            <li className='list'><Link to='/' className='flex items-center w-[100%]' onClick={showSidebar}><BsGrid1X2Fill className='mr-2.5' /> Dashboard</Link></li>

            <li className='list'><Link to='/products' className='flex items-center  w-[100%]' onClick={showSidebar}><BsFillArchiveFill className='mr-2.5' /> Products</Link></li>

            <li className='list'><Link to='/categories' className='flex items-center  w-[100%]' onClick={showSidebar}><BsFillGrid3X3GapFill className='mr-2.5' /> Categories</Link></li>

            <li className='list'><Link to='/customers' className='flex items-center w-[100%]' onClick={showSidebar}><BsPeopleFill className='mr-2.5' /> Customers</Link></li>

            <li className='list'><Link to='/inventory' className='flex items-center w-[100%]' onClick={showSidebar}><BsListCheck className='mr-2.5' /> Inventory</Link></li>

            <li className='list'><Link to='/reports' className='flex items-center w-[100%]' onClick={showSidebar}><BsMenuButtonWideFill className='mr-2.5' /> Reports</Link></li>

            <li className='list'><Link to='/setting' className='flex items-center w-[100%]' onClick={showSidebar}><BsFillGearFill className='mr-2.5' /> Setting</Link></li>
        </ul>
        {/* <p>hdhjdjkjkd</p>
        <p>hdhjdjkjkd</p>
        <p>hdhjdjkjkd</p>
        <p>hdhjdjkjkd</p>
        <p>hdhjdjkjkd</p>
        <p>hdhjdjkjkd</p>
        <p>hdhjdjkjkd</p>
        <p>hdhjdjkjkd</p> */}
        
      </div>
    </div>
  )
}

export default Sidebar
