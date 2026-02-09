import React from 'react'
import { useClerk, useUser,Protect } from '@clerk/clerk-react'
import {
  Eraser,
  FileText,
  Hash,
  House,
  Image,
  LogOut,
  Scissors,
  SquarePen,
  Users
} from 'lucide-react'
import { NavLink } from 'react-router-dom'

const navItems = [
  { to: '/ai', label: 'Dashboard', Icon: House },
  { to: '/ai/Writearticles', label: 'Write Articles', Icon: SquarePen },
  { to: '/ai/Blogtitles', label: 'Blog Titles', Icon: Hash },
  { to: '/ai/Generateimages', label: 'Generate Images', Icon: Image },
  { to: '/ai/Removebackground', label: 'Remove Background', Icon: Eraser },
  { to: '/ai/Removeobjects', label: 'Remove Objects', Icon: Scissors },
  { to: '/ai/Reviewresumes', label: 'Review Resumes', Icon: FileText },
  { to: '/ai/community', label: 'Community', Icon: Users }
]

function Sidebar({ sidebar, setSidebar }) {
  const { user } = useUser()
  const { signOut, openUserProfile } = useClerk()

  return (
    <div
      className={`w-60 bg-white border-r border-gray-200 flex flex-col justify-between items-center
      max-sm:absolute top-14 bottom-0 
      ${sidebar ? 'translate-x-0' : 'max-sm:-translate-x-full'}
      transition-all duration-300 ease-in-out`}
    >
      <div className='my-4 w-full'>
        {/* User Info */}
        <img
          src={user?.imageUrl}
          alt='User avatar'
          className='w-14 h-14 rounded-full mx-auto'
        />
        <h1 className='mt-1 text-center font-medium'>{user?.fullName}</h1>

        {/* Navigation */}
        <div className='mt-6 space-y-1'>
          {navItems.map(({ to, label, Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/ai'}
              onClick={() => setSidebar(false)}
              className={({ isActive }) =>
                `px-3.5 py-2.5 flex items-center gap-3 rounded-md transition-colors
                 ${isActive
                   ? 'bg-gradient-to-r from-[#3C81F6] to-[#39234E] text-white'
                   : 'text-gray-700 hover:bg-gray-100'}`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon className={`w-4 h-4 ${isActive ? 'text-white' : ''}`} />
                  <span>{label}</span>
                </>
              )}
            </NavLink>
          ))}
        </div>
      </div>

    {/*   Bottom Buttons 
      <div className='mb-4 space-y-2'>
        <button
          onClick={() => openUserProfile()}
          className='px-3 py-1 bg-gray-100 rounded-md text-sm'
        >
          Edit Profile
        </button>
        <button
          onClick={() => signOut()}
          className='px-3 py-1 bg-red-100 text-red-600 rounded-md text-sm'
        >
          Sign Out
        </button>
      </div>*/}

<div className='w-full border-t boder-gray-200 p-4 px-7 flex items-center justify-between'>
  <div onClick={openUserProfile} className='flex gap-2 items-center cursor-pointer'>
<img src={user.imageUrl} className='w-8 rounded-full' alt="" />

<div>
  <h1 className='text-sm font-medium'>{user.fullName}</h1>
  <p className='text-xs text-gray-500'>
 <Protect plan='premium' fallback='free'>Premium</Protect>Plan
  </p>
</div>

  </div>
<LogOut onClick={signOut}  className='w-4.5 text-gray-400 hover:text-gray-70 transition cursor-pointer'/>
</div>

    </div>
  )
}

export default Sidebar
