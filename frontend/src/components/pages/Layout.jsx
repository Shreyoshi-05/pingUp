import React from 'react'
import Sidebar from '../other/Sidebar'
import { Outlet } from 'react-router-dom'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import Loding from '../Loding'

const Layout = () => {
  const[sidebarOpen,setSideBarOpen] = useState(false);
  const[isLoding ,setIsloding] = useState(true);

  return (
    <div className='w-full flex h-screen'>
      <Sidebar sidebarOpen={sidebarOpen} setSideBarOpen={setSideBarOpen}/>
      <div className='flex-1 bg-slate-50'>
        <Outlet />
      </div>

      {
        sidebarOpen ?
        <X className='absolute top-3 right-3 p-2 z-100 bg-white rounded-md shadow w-10 h-8 text-gray-600 sm:hidden' onClick={()=>setSideBarOpen(false)}/> :
        <Menu className='absolute top-3 right-3 p-2 z-100 bg-white rounded-md shadow w-10 h-8 text-gray-600 sm:hidden' onClick={()=>setSideBarOpen(true)}/>
      }
    </div>
  )
}

export default Layout