import React from 'react'
import { NavLink } from 'react-router-dom'
import { assets } from '../assets/assets'

const Slidebar = () => {
  const linkClasses = "flex items-center gap-3 border border-gray-300 border-r-0 px-3 py-2 rounded-md hover:bg-gray-100 transition";

  return (
    <div className='w-[18%] min-h-screen border-r-2 px-4 py-6'>
      <div className='flex flex-col gap-4 text-[15px]'>
        <NavLink to="/add" className={linkClasses}>
          <img src={assets.add_icon} alt="Add Icon" />
          <p className='hidden md:block'>Add Items</p>
        </NavLink>

        <NavLink to="/list" className={linkClasses}>
          <img src={assets.add_icon} alt="List Icon" />
          <p className='hidden md:block'>List Items</p>
        </NavLink>

        <NavLink to="/orders" className={linkClasses}>
          <img src={assets.add_icon} alt="Orders Icon" />
          <p className='hidden md:block'>Orders</p>
        </NavLink>
      </div>
    </div>
  )
}

export default Slidebar
