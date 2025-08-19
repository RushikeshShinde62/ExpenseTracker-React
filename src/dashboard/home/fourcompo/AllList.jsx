import React from 'react'
import RecentActivity from '../recent/RecentActivity'
import PendingRefur from '../recent/PendingRefur'

const AllList = () => {
  return (
    <div>
           <RecentActivity/>
       <div className="-mt-3">
         <PendingRefur />
       </div>
    </div>
  )
}

export default AllList