import { ArrowRight } from 'lucide-react'
import React from 'react'

const Btn1 = () => {
  return (
    <div className='w-[100px] h-[25px]  rounded-[3px] 
     bg-customPurple text-white flex justify-center items-center gap-2 text-[11px]  font-medium '>
       <p> View All </p>
        <p><ArrowRight className='h-[14px]  text-white'  /></p>
         </div>
  )
}

export default Btn1