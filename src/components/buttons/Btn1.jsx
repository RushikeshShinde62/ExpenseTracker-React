import { ArrowRight } from 'lucide-react'
import React from 'react'
import { Link } from 'react-router'

const Btn1 = () => {
  return (
    <>
    <Link to="/app/bullets">
    <div className='w-[100px] h-[25px]  rounded-[3px] cursor-pointer
     bg-customPurple text-white flex justify-center items-center gap-2 text-[11px]  font-medium '>
       <p> View All </p>
        {/* <p><ArrowRight className='h-[14px]  text-white'  /></p> */}
    </div>
    </Link>
    </>
  )
}

export default Btn1