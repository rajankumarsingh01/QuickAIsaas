import { Protect } from '@clerk/clerk-react'
import { Gem, Sparkles } from 'lucide-react'
import React, { useEffect, useState } from 'react'

// Dummy data (until API integration)
const dummyCreationData = [
  { id: 1, title: "AI Blog Post" },
  { id: 2, title: "Generated Image" },
  { id: 3, title: "Resume Review" }
]

// Component for each creation
const CreationItem = ({ item }) => (
  <div className='p-3 bg-white border border-gray-200 rounded-lg hover:shadow-sm transition'>
    <p className='text-sm text-gray-700'>{item.title}</p>
  </div>
)

const Dashboard = () => {
  const [creations, setCreations] = useState([])

  const getDashboardData = async () => {
    // Later replace this with API call
    setCreations(dummyCreationData)
  }

  useEffect(() => {
    getDashboardData()
  }, [])

  return (
    <div className='h-full overflow-y-scroll p-6'>
      <div className='flex justify-start gap-4 flex-wrap'>
        {/* Total creations */}
        <div className='flex justify-between items-center w-72 p-4 px-6 bg-white rounded-xl border border-gray-200'>
          <div className='text-slate-600'>
            <p className='text-sm'>Total creations</p>
            <h2 className='text-xl font-semibold'>{creations.length}</h2>
          </div>
          <div className='w-10 h-10 rounded-lg bg-gradient-to-br from-[#3588F2] to-[#0BB0D7] text-white flex justify-center items-center'>
            <Sparkles className='w-5 text-white' />
          </div>
        </div>

        {/* Active Plan card */}
        <div className='flex justify-between items-center w-72 p-4 px-6 bg-white rounded-xl border border-gray-200'>
          <div className='text-slate-600'>
            <p className='text-sm'>Active Plan</p>
            <h2 className='text-xl font-semibold'>
              <Protect plan='premium' fallback='free'>Premium</Protect>
            </h2>
          </div>
          <div className='w-10 h-10 rounded-lg bg-gradient-to-br from-[#FF61C5] to-[#9E53EB] text-white flex justify-center items-center'>
            <Gem className='w-5 text-white' />
          </div>
        </div>
      </div>

      {/* Recent Creations */}
      <div className='space-y-3'>
        <p className='mt-6 mb-4 font-medium'>Recent Creations</p>
        {creations.map((item) => (
          <CreationItem key={item.id} item={item} />
        ))}
      </div>
    </div>
  )
}

export default Dashboard
