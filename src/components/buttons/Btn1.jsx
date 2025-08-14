import { ArrowRight } from 'lucide-react'
import React from 'react'

const Btn1 = () => {
  return (
    <div className='w-[100px] h-[25px] border-2 rounded-[3px] 
     border-[#662caa4d] flex justify-center items-center gap-2 text-[11px] text-[#4b5563] font-medium '>
       <p> View All </p>
        <p><ArrowRight className='h-[14px]  text-[#4b5563]'  /></p>
         </div>
  )
}

export default Btn1